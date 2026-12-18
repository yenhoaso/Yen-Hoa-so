/* Yên Hòa số – lịch hỗ trợ CĐS cộng đồng, v2.3.1.
 * Đã cấu hình link lịch hỗ trợ của phường Yên Hòa.
 * Không lưu danh sách tên/số điện thoại vào GitHub.
 */
(() => {
'use strict';
const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTKKLWV_fNDd-2A4AWMgs-QAVjg_heFLUOepX_H-UrH2JCauE7ZJQzbcK3E_H4SMrOeQY1_h96N8IzZ/pub?gid=1011682710&single=true&output=csv";
const H = ['Mã lịch','Tổ dân phố','Địa điểm','Lịch trực','Bắt đầu','Kết thúc','Người phụ trách','Điện thoại','Trạng thái','Ngày bỏ qua','Ghi chú'];
const norm = x => String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().trim().replace(/\s+/g,' ');
const esc = x => String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const parseCSV = raw => {
  let rows=[], row=[], cell='', quote=false;
  raw=String(raw).replace(/^\uFEFF/,'');
  for(let i=0;i<raw.length;i++){
    const c=raw[i];
    if(quote){if(c==='"'&&raw[i+1]==='"'){cell+='"';i++;}else if(c==='"')quote=false;else cell+=c;}
    else if(c==='"'&&!cell)quote=true;
    else if(c===','){row.push(cell);cell='';}
    else if(c==='\r'||c==='\n'){if(c==='\r'&&raw[i+1]==='\n')i++;row.push(cell);rows.push(row);row=[];cell='';}
    else cell+=c;
  }
  if(quote)throw Error('CSV chưa đóng dấu nháy');
  if(row.length||cell){row.push(cell);rows.push(row);}
  let head=rows.shift()?.map(s=>s.trim())||[];
  if(!H.every(h=>head.includes(h)))throw Error('Thiếu cột lịch trực');
  return rows.filter(r=>r.some(c=>c.trim())).map(r=>Object.fromEntries(head.map((h,i)=>[h,(r[i]||'').trim()])));
};
const stamp = d => d.toISOString().slice(0,10);
const validDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s+'T00:00:00Z'))&&stamp(new Date(s+'T00:00:00Z'))===s;
const date = s => new Date(s+'T00:00:00Z');
const add = (s,n) => stamp(new Date(+date(s)+n*86400000));
const vn = new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function nowVN(d=new Date()){
  const p=Object.fromEntries(vn.formatToParts(d).map(x=>[x.type,x.value]));
  return {day:p.year+'-'+p.month+'-'+p.day, minute:+p.hour*60 + +p.minute};
}
const dateLabel = s => new Intl.DateTimeFormat('vi-VN',{timeZone:'UTC',weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'}).format(date(s));
const numList = (s,min,max) => {
  if(!/^\d{1,2}(?:\s*,\s*\d{1,2})*$/.test(s)) return null;
  const ns=s.split(',').map(Number);
  return ns.every(n=>n>=min&&n<=max)?ns:null;
};
function ruleOf(s){
  s=norm(s);
  if(validDate(s))return {kind:'date',value:s};
  let m=s.match(/^ngay (\d{1,2}(?:\s*,\s*\d{1,2})*) hang thang$/);
  if(m){const days=numList(m[1],1,31);return days?{kind:'month',days}:null;}
  if(s==='chu nhat 2 lan cuoi thang')return {kind:'last',days:[0]};
  m=s.match(/^(chu nhat|thu (?:[2-7]|cn)(?:\s*,\s*(?:[2-7]|cn))*) (hang tuan|tuan \d(?:\s*,\s*\d)*)$/);
  if(!m)return null;
  const days=m[1]==='chu nhat'?[0]:m[1].slice(4).split(',').map(v=>v.trim()==='cn'?0:Number(v)-1);
  const weeks=m[2]==='hang tuan'?null:numList(m[2].slice(5),1,5);
  return m[2]!=='hang tuan'&&!weeks?null:{kind:'week',days,weeks};
}
function timeOf(s){
  const m=String(s??'').trim().match(/^(\d{1,2})(?::|h)(\d{2})(?::00)?$/i);
  return m&&+m[1]<24&&+m[2]<60?+m[1]*60 + +m[2]:null;
}
const formatTime = m => String(Math.floor(m/60)).padStart(2,'0')+'h'+String(m%60).padStart(2,'0');
function normalizeRows(raw){
  const seen=new Set();
  return raw.map(r=>{
    let id=String(r[H[0]]||'').trim(),tdp=String(r[H[1]]||'').trim().replace(/\s*[–—-]\s*/g,'-');
    // 34-35 đôi khi bị Sheets tự đổi thành ngày: giữ cột dạng văn bản thuần túy.
    const groups=tdp==='34-35'?[34,35]:/^(?:[1-9]|[1-3][0-9]|4[01])$/.test(tdp)?[+tdp]:[];
    if(!id||seen.has(id)||!groups.length)throw Error('Mã lịch trùng/thiếu hoặc tổ dân phố không hợp lệ');
    seen.add(id);
    const state=norm(r[H[8]]);
    if(!['hoat dong','tam dung'].includes(state))throw Error('Trạng thái chưa hợp lệ ở '+id);
    const start=timeOf(r[H[4]]),end=timeOf(r[H[5]]),rule=ruleOf(r[H[3]]);
    const skipped=String(r[H[9]]||'').split(/[,;\s]+/).filter(Boolean);
    const phone=String(r[H[7]]||'').trim().replace(/[ .-]/g,'');
    return {id,tdp,groups,address:String(r[H[2]]||''),label:String(r[H[3]]||''),start,end,rule,skip:skipped,
      name:String(r[H[6]]||''),phone:/^0\d{9}$/.test(phone)?phone:'',state,note:String(r[H[10]]||''),
      valid:!!rule&&start!==null&&end!==null&&end>start&&skipped.every(validDate),};
  });
}
function occurs(r,s){
  if(r.state!=='hoat dong'||!r.valid||r.skip.includes(s)) return false;
  const d=date(s), day=d.getUTCDate(), week=Math.ceil(day/7), weekDay=d.getUTCDay(), max=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate(), u=r.rule;
  if(u.kind==='date')return s===u.value;
  if(u.kind==='month')return u.days.includes(day);
  if(u.kind==='last')return u.days.includes(weekDay)&&day+14>max;
  return u.days.includes(weekDay)&&(!u.weeks||u.weeks.includes(week));
}
function next(r,now){
  if(!r.valid||r.state!=='hoat dong')return '';
  if(r.rule.kind==='date')return r.rule.value>=now.day&&occurs(r,r.rule.value)&&(r.rule.value!==now.day||now.minute<r.end)?r.rule.value:'';
  for(let i=0;i<=370;i++){let s=add(now.day,i);if(occurs(r,s)&&(i!==0||now.minute<r.end))return s;}
  return '';
}
const getOccurrences=(r,start,end)=>{let result=[];for(let s=start;s<=end;s=add(s,1))if(occurs(r,s))result.push(s);return result;};
const matches=(r,q)=>{q=norm(q);let n=q.match(/^(?:to(?: dan pho)?\s*)?(\d{1,2})$/);return n?r.groups.includes(+n[1]):norm([r.tdp,'tổ dân phố '+r.tdp,r.address,r.name,r.phone,r.note].join(' ')).includes(q);};
const phoneLink = r=>r.phone?'<a class="yhsc-call" href="tel:'+r.phone+'">☎ Gọi '+r.phone+'</a>':'';
const mapLink = r=>r.address&&!/chua co dia diem/.test(norm(r.address))?'<a class="yhsc-map" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&amp;destination='+encodeURIComponent(r.address+', phường Yên Hòa, Hà Nội')+'">⌖ Chỉ đường</a>':'';
const css = `
#yh-schedule{--sc-teal:#0e6d76;--sc-dark:#15344b;--sc-line:#dce6ef;--sc-muted:#516677;color:var(--sc-dark);margin:8px 0 22px}
#yh-schedule *{box-sizing:border-box} #yh-schedule h2,#yh-schedule h3,#yh-schedule p{margin:0}
.yhsc-hero{border-radius:20px;padding:20px;background:linear-gradient(125deg,#075a75,#138778);color:white;box-shadow:0 7px 16px #075a751a}
.yhsc-hero h2{font-size:1.35rem;line-height:1.3;color:white;margin:0 0 8px!important}.yhsc-hero p{font-size:.9rem;color:#e1f6f4;line-height:1.5}
.yhsc-kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:17px}
.yhsc-kpi{background:#ffffff20;border:1px solid #ffffff40;border-radius:13px;padding:11px;display:flex;flex-direction:column;gap:3px}.yhsc-kpi strong{font-size:1.55rem;line-height:1;color:white}.yhsc-kpi span{font-size:.77rem;line-height:1.35}
.yhsc-controls{display:grid;gap:11px;margin:16px 0 10px}.yhsc-search{display:flex;gap:8px}.yhsc-search input{min-width:0;width:100%;background:white;border:1px solid var(--sc-line);border-radius:12px;padding:12px;font:inherit;font-size:1rem;color:var(--sc-dark)}.yhsc-search button{flex:none;border:1px solid var(--sc-line);border-radius:12px;background:white;color:var(--sc-teal);font:inherit;font-size:.88rem;padding:10px 12px;cursor:pointer}
.yhsc-tabs{display:flex;gap:7px;flex-wrap:wrap}.yhsc-tabs button{border:1px solid var(--sc-line);background:white;color:#35596b;border-radius:999px;padding:9px 13px;font:inherit;font-weight:650;font-size:.86rem;cursor:pointer}.yhsc-tabs button[aria-pressed=true]{color:white;background:var(--sc-teal);border-color:var(--sc-teal)}.yhsc-tabs button:focus-visible,.yhsc-search button:focus-visible,.yhsc-actions a:focus-visible{outline:3px solid #3498db;outline-offset:2px}
.yhsc-status{display:flex;justify-content:space-between;gap:8px;font-size:.78rem;line-height:1.5;color:var(--sc-muted);padding:3px 2px}.yhsc-list-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:14px 2px 8px}.yhsc-list-head strong{font-size:1.03rem}.yhsc-list-head span{font-size:.8rem;color:var(--sc-muted)}
.yhsc-cards{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));align-items:start}.yhsc-card{padding:14px;background:white;border-radius:16px;border:1px solid var(--sc-line);box-shadow:0 3px 10px #0b3f5510;min-width:0}
.yhsc-card header{display:flex;align-items:center;gap:9px;justify-content:space-between;margin-bottom:10px}.yhsc-group{font-size:1.08rem;font-weight:800;color:#0c6973}.yhsc-chip{font-size:.72rem;font-weight:700;color:#465b6c;background:#edf2f6;border-radius:999px;padding:5px 8px;line-height:1.25;text-align:center}.yhsc-chip.active{color:#155939;background:#ddf6e6}.yhsc-chip.today{color:#8a5202;background:#fff1d3}
.yhsc-card h3{font-size:1rem;line-height:1.4;margin-bottom:9px!important;overflow-wrap:anywhere}.yhsc-schedule{background:#f1f7fa;padding:11px;border-radius:10px;display:grid;gap:4px;margin-bottom:11px}.yhsc-schedule strong{font-size:.96rem;color:#124d65}.yhsc-schedule p{font-size:.82rem;line-height:1.45;color:#445f71}.yhsc-contact{font-size:.86rem;line-height:1.45;margin-bottom:11px!important;overflow-wrap:anywhere}.yhsc-contact span{color:var(--sc-muted);font-size:.78rem;display:block}.yhsc-note{font-size:.8rem;color:#536675;line-height:1.5;margin:8px 0!important}.yhsc-actions{display:flex;gap:8px;flex-wrap:wrap}.yhsc-actions a{padding:10px 12px;min-height:42px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;font-size:.85rem;font-weight:700;text-decoration:none;flex:1;white-space:nowrap}.yhsc-actions .yhsc-call{background:#0e6d76;color:white}.yhsc-actions .yhsc-map{background:#eff6f9;color:#205b76;border:1px solid #d6e5ed}.yhsc-empty{padding:20px 14px;color:var(--sc-muted);background:white;border:1px dashed var(--sc-line);border-radius:14px;text-align:center;grid-column:1/-1}.yhsc-foot{font-size:.78rem;line-height:1.5;color:var(--sc-muted);margin-top:12px!important}
`;
const demo=typeof window!=="undefined"&&Array.isArray(window.YH_SUPPORT_PREVIEW);
let raw=[],rows=[],last=0,loading=false,error='',query='',filter='all',initialized=false;
if(demo){raw=window.YH_SUPPORT_PREVIEW;rows=normalizeRows(raw);last=Date.now();}
const root=()=>document.getElementById('yh-schedule');
const visible=()=>!!document.querySelector('#yh-calendar:not([hidden]) #yh-schedule');
function validateURL(){
  if(!CSV_URL.trim())return '';
  const u=new URL(CSV_URL);
  if(u.protocol!=='https:'||u.hostname!=='docs.google.com'||!u.pathname.startsWith('/spreadsheets/')||!['csv'].includes(u.searchParams.get('output')||u.searchParams.get('format')))throw Error('URL phải là liên kết Google Sheets CSV công khai');
  return u.href;
}
async function refresh(force=false){
  if(demo||loading||(!force&&Date.now()-last<60000&&last))return;
  loading=true;error='';draw();
  try{
    const url=validateURL();
    if(!url)throw Error('Chưa kết nối nguồn lịch trực.');
    const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),12000);
    let res,body;try{res=await fetch(url,{cache:'no-store',credentials:'omit',signal:controller.signal});if(!res.ok)throw Error('Không tải được nguồn');body=await res.text();}finally{clearTimeout(timeout);}
    const data=parseCSV(body);const newRows=normalizeRows(data);
    // Không giữ bản lỗi hoặc bản cũ khi nguồn hợp lệ trả về danh sách rỗng.
    raw=data;rows=newRows;last=Date.now();
  }catch(e){error=CSV_URL?'Không thể lấy lịch mới. Vui lòng thử lại hoặc xác nhận với đầu mối trước khi đến.':'Chưa kết nối nguồn lịch trực.';}
  finally{loading=false;draw();}
}
function card(r,now,days){
  const scheduled=occurs(r,now.day);
  const active=scheduled&&now.minute>=r.start&&now.minute<r.end;
  const upcoming=next(r,now);
  let badge=active?'Trong giờ hỗ trợ':scheduled&&now.minute<r.start?'Hôm nay':r.state==='tam dung'?'Tạm dừng':r.rule?.kind==='date'&&r.rule.value<now.day?'Đã kết thúc':!r.valid?'Chưa có lịch xác nhận':scheduled?'Đã qua giờ hôm nay':'Theo lịch';
  const tags=active?'active':scheduled&&now.minute<r.start?'today':'';
  let timing=r.start!==null&&r.end!==null&&r.end>r.start?formatTime(r.start)+' – '+formatTime(r.end):'Chưa có giờ cố định';
  const short=days?.length?days.map(dateLabel).join('; '):upcoming?'Buổi tiếp theo: '+dateLabel(upcoming):'';
  return '<article class="yhsc-card"><header><span class="yhsc-group">Tổ dân phố '+esc(r.tdp)+'</span><span class="yhsc-chip '+tags+'">'+esc(badge)+'</span></header><h3>'+esc(r.address||'Chưa có địa điểm cố định')+'</h3><div class="yhsc-schedule"><strong>'+esc(timing)+'</strong><p>'+esc(r.label||'Liên hệ để được hỗ trợ')+'</p>'+(short?'<p>'+esc(short)+'</p>':'')+'</div><p class="yhsc-contact"><span>Người phụ trách</span><b>'+esc(r.name||'Chưa cập nhật')+'</b></p>'+(r.note?'<p class="yhsc-note">'+esc(r.note)+'</p>':'')+'<div class="yhsc-actions">'+phoneLink(r)+mapLink(r)+'</div></article>';
}
function draw(){
 const el=root();if(!el)return;
 const now=nowVN(),activeRows=rows.filter(r=>r.state==='hoat dong');
 const covered=new Set(activeRows.filter(r=>r.rule?.kind!=='date'||r.rule.value>=now.day).flatMap(r=>r.groups));
 const today=activeRows.filter(r=>occurs(r,now.day));
 el.querySelector('#yhsc-coverage').textContent=rows.length?covered.size+'/41':'—';
 el.querySelector('#yhsc-today').textContent=rows.length?today.length:'—';
 el.querySelector('#yhsc-status').textContent=demo?'Bản xem trước từ danh sách đăng ký':loading?'Đang tải lịch…':error?error+(last?' Đang hiển thị bản đã tải trong phiên này.':''):last?'Cập nhật: '+new Date(last).toLocaleTimeString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit'}):'Đang kết nối…';
 el.querySelector('#yhsc-refresh').disabled=loading;el.querySelector('#yhsc-refresh').hidden=demo;
 el.querySelectorAll('[data-yhsc-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.yhscFilter===filter)));
 let visible=rows.filter(r=>matches(r,query)).map(r=>({r,days:null}));
 if(filter!=='all'){
   let start=filter==='tomorrow'?add(now.day,1):now.day;
   let end=filter==='week'?add(now.day,6):start;
   visible=visible.map(({r})=>({r,days:getOccurrences(r,start,end)})).filter(x=>x.days.length);
   visible.sort((a,b)=>a.days[0].localeCompare(b.days[0])||a.r.start-b.r.start||a.r.groups[0]-b.r.groups[0]);
 }else visible.sort((a,b)=>a.r.groups[0]-b.r.groups[0]||a.r.id.localeCompare(b.r.id));
 el.querySelector('#yhsc-count').textContent=visible.length+' lịch';
 el.querySelector('#yhsc-cards').innerHTML=visible.length?visible.map(x=>card(x.r,now,x.days)).join(''):'<div class="yhsc-empty">'+esc(loading?'Đang tải danh sách…':error&&!rows.length?error:filter==='all'?'Không tìm thấy lịch phù hợp.':'Không có lịch theo bộ lọc này.')+'</div>';
}
function mount(panel){
 if(!panel||panel.hidden)return;
 if(panel.querySelector('#yh-schedule')){draw();refresh();return;}
 if(!document.getElementById('yhsc-style')){const st=document.createElement('style');st.id='yhsc-style';st.textContent=css;document.head.append(st);}
 const el=document.createElement('section');el.id='yh-schedule';el.setAttribute('aria-label','Lịch hỗ trợ chuyển đổi số cộng đồng');
 el.innerHTML='<div class="yhsc-hero"><div class="yhsc-kpis"><div class="yhsc-kpi"><strong id="yhsc-coverage">—</strong><span>Tổ có thông tin</span></div><div class="yhsc-kpi"><strong id="yhsc-today">—</strong><span>Ca trực hôm nay</span></div></div></div><div class="yhsc-controls"><div class="yhsc-search"><input type="search" aria-label="Tìm tổ dân phố, địa chỉ hoặc người phụ trách" placeholder="Tìm số tổ, địa chỉ, tên…" id="yhsc-q"><button type="button" id="yhsc-refresh" title="Tải lại lịch">↻ Cập nhật</button></div><div class="yhsc-tabs" role="group" aria-label="Lọc lịch theo ngày"><button type="button" data-yhsc-filter="all">Tất cả</button><button type="button" data-yhsc-filter="today">Hôm nay</button><button type="button" data-yhsc-filter="tomorrow">Ngày mai</button><button type="button" data-yhsc-filter="week">7 ngày tới</button></div></div><div class="yhsc-status" role="status" id="yhsc-status"></div><div class="yhsc-list-head"><strong>Danh sách lịch hỗ trợ</strong><span id="yhsc-count"></span></div><div class="yhsc-cards" id="yhsc-cards"></div><p class="yhsc-foot">Lịch định kỳ tính theo giờ Việt Nam. “Trong giờ hỗ trợ” là trạng thái theo lịch, không xác nhận người trực đang có mặt. Tuần 1–5 tính theo ngày 1–7, 8–14, 15–21, 22–28, 29–31 của tháng. Nên gọi trước khi đến.</p>';
 panel.replaceChildren(el);
 const input=el.querySelector('#yhsc-q');input.value=query;input.addEventListener('input',()=>{query=input.value;draw();});
 el.querySelector('#yhsc-refresh').onclick=()=>refresh(true);
 el.querySelectorAll('[data-yhsc-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.yhscFilter;draw();});
 draw();refresh();
}
function init(){
 if(initialized||window.YHCommunity)return;initialized=true;
 window.YHCommunity={mount};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&visible()){draw();refresh();}});
 window.addEventListener('online',()=>{if(visible())refresh(true);});
 setInterval(()=>{if(!document.hidden&&visible()){draw();if(Date.now()-last>300000)refresh();}},60000);
 mount(document.getElementById('yh-calendar'));
}
if(typeof module==='object'&&module.exports){module.exports={parseCSV,normalizeRows,ruleOf,occurs,next,nowVN,getOccurrences,matches,validDate};return;}
init();
})();

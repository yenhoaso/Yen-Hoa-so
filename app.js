'use strict';
const BASE=JSON.parse(JSON.stringify(window.YH));
const D=window.YH, $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={health:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',bvt:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>',parks:'<path d="M12 2 5 11h3l-5 6h18l-5-6h3L12 2ZM12 17v5M8 22h8"/>',schools:'<path d="M2 9l10-6 10 6-10 6zM6 12v6q6 4 12 0v-6M22 9v8"/>',home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',news:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h8M8 18h5"/>',dvc:'<path d="m3 9 9-6 9 6H3zm2 2v8m5-8v8m4-8v8m5-8v8M3 21h18"/>',support:'<path d="M4 13v-2a8 8 0 0 1 16 0v2M4 12h2v6H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2zm16 0h-2v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zM18 18c0 3-4 3-6 3"/>',learning:'<path d="M12 5c-3-2-7-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-2-1-6-1-9 1zm0 0v15M6 8h3m-3 4h3m6-4h3m-3 4h3"/>',business:'<path d="M3 10h18l-2-6H5zm1 0v10h16V10M8 20v-6h5v6M16 14h2"/>',policy:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h8"/>',heritage:'<path d="m2 9 10-6 10 6H2zm3 2v8m5-8v8m4-8v8m5-8v8M3 21h18"/>',shopping:'<path d="M4 8h16l1 13H3zM8 9V6a4 4 0 0 1 8 0v3"/>',contact:'<path d="M8 3H5a2 2 0 0 0-2 2c0 9 7 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a14 14 0 0 1-7-7l3-2z"/>',map:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>'};
const I=k=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]||icons.policy}</svg>`;
const sections=[['news','Tin tức','Thông tin địa phương','#166a99','#e5f3fb'],['dvc','Dịch vụ công','Cổng quốc gia','#0a7866','#e1f5ee'],['support','Điểm hỗ trợ số','Địa điểm và lịch trực','#a25b0c','#fff1d9'],['learning','Học liệu số','Kỹ năng số','#6850a2','#f0eafa'],['business','Hỗ trợ hộ kinh doanh – doanh nghiệp','Thông tin và hướng dẫn','#086b73','#e1f5f5'],['policy','Văn bản – Chính sách','Tra cứu văn bản','#345ca3','#e9effc'],['heritage','Di tích Lịch sử - Văn hóa','Khám phá di sản','#a24c38','#fcece6'],['shopping','Siêu thị - Trung tâm thương mại','Bản đồ mua sắm','#a04475','#faeaf2'],['schools','Trường học','Tra cứu theo cấp học','#086b73','#e1f5f5'],['bvt','Bưu chính - Viễn thông','Bưu cục, nhà mạng và thiết bị','#1d5790','#e9f3ff'],['parks','Công viên - Vườn hoa','Không gian xanh','#236b46','#e2f5e7'],['health','Cơ sở y tế','Trạm y tế, phòng khám','#b43050','#fff0f3'],['contact','Liên hệ','Đầu mối chính thức','#367849','#e8f4e9']];
sections.push(['local','Yên Hòa quanh bạn','Tìm theo phố, địa điểm, dịch vụ','#086b73','#e1f5ee']);const byId=k=>sections.find(x=>x[0]===k);const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const match=(s,q)=>norm(s).includes(norm(q.trim()));
function safeURL(v){try{const u=new URL(v);return u.protocol==='https:'?u.href:''}catch{return ''}}
function ext(url,label='Xem tại nguồn',cls='secondary'){const u=safeURL(url);return u?`<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`:''}
byId('business')[1]='Hỗ trợ kinh doanh số';byId('policy')[1]='Văn bản - Chính sách';const yhMenu=['news','dvc','local','support','business','learning','policy','contact'].map(byId);function tile(s){return `<a class="tile" href="${s[0]==='dvc'?esc(D.dvc):'#'+s[0]}" ${s[0]==='dvc'?'target="_blank" rel="noopener noreferrer"':''} style="--fg:${s[3]};--bg:${s[4]}"><span class="iconbox">${I(s[0]==='local'?'map':s[0])}</span><span class="label">${esc(s[1])}</span><span class="sub">${esc(s[2])}</span></a>`}
function searchBox(id,placeholder){return `<label class="search">${I('search')}<input id="${id}" type="search" placeholder="${esc(placeholder)}" aria-label="${esc(placeholder)}" autocomplete="off"></label>`}
function card(x){return `<article class="card">${x.tag||x.date?`<span class="meta">${esc([x.tag,x.date].filter(Boolean).join(' · '))}</span>`:''}<h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><div class="actions">${x.route?`<a class="secondary" href="#${esc(x.route)}">Mở học liệu</a>`:ext(x.url,x.date?'Đọc bài viết':'Truy cập')}${ext(x.file,'Tài liệu')}</div></article>`}
function newsCard(x,featured=false){
 const src=safeURL(x.image), url=safeURL(x.url);const summary=String(x.text||'').trim();const sapo=summary&&!/^Nguồn: Trang thông tin điện tử phường Yên Hòa\.?$/i.test(summary)?summary:'';
 const title=esc(x.title),image=src?`<div class="news-media"><img src="${esc(src)}" alt="" ${featured?'fetchpriority="high"':'loading="lazy"'} decoding="async" referrerpolicy="no-referrer"></div>`:'';
 return `<article class="card news-card ${featured?'news-feature':''} ${image?'has-image':''}">${image}<div class="news-body"><span class="meta">${featured?'<span class="news-kicker">MỚI NHẤT</span> · ':''}${esc(x.date||'Tin tức')}</span><h3>${url?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${title}</a>`:title}</h3>${sapo?`<p class="news-sapo">${esc(sapo)}</p>`:''}<p class="news-source">Nguồn: ${x.source&&x.source.includes('yenhoa.hanoi.gov.vn')?'Trang thông tin điện tử phường Yên Hòa':(url&&new URL(url).hostname==='yenhoa.hanoi.gov.vn'?'Trang thông tin điện tử phường Yên Hòa':'Xem bài viết gốc')}</p><div class="actions">${ext(x.url,'Đọc bài viết')}${ext(x.file,'Tài liệu')}</div></div></article>`;
}
function newsFeed(items,feature=true){return items.map((x,i)=>newsCard(x,feature&&i===0)).join('')||'<p class="empty">Không tìm thấy tin tức.</p>'}
function newsUpdated(){const at=D.news.map(x=>x.syncedAt||'').filter(Boolean).sort().pop();return at?`<p class="news-updated">Lấy tin từ website: ${esc(new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',dateStyle:'short',timeStyle:'short',hour12:false}).format(new Date(at)))}</p>`:''}
// A broken source image never blocks the title or link.
document.addEventListener('error',e=>{const img=e.target;if(img&&img.matches&&img.matches('.news-media img')){img.closest('.news-card')?.classList.remove('has-image');img.closest('.news-media')?.remove()}},true);
function head(k,desc){if(['health','bvt','parks','schools','shopping','heritage'].includes(k))return '<div class="yhReturnBar"><a href="#local">← Yên Hòa quanh bạn</a><a href="#home">⌂ Trang chủ</a></div><div class="pagehead"><h1>'+esc(byId(k)[1])+'</h1>'+(desc?'<p>'+esc(desc)+'</p>':'')+'</div>';if(k==='business')return '<div class="pagehead"><a class="back" href="#home">← Trang chủ</a><h1>Hỗ trợ hộ kinh doanh, doanh nghiệp nhỏ và vừa</h1></div>';return `<div class="pagehead"><a class="back" href="#home">← Trang chủ</a><h1>${esc(byId(k)?.[1]||'Bản đồ địa phương')}</h1><p>${esc(desc)}</p></div>`}
function filterList(data,q){return data.filter(x=>match(Object.values(x).filter(v=>typeof v==='string').join(' '),q))}
function yhClinicList(v,data){
v.innerHTML=mapsPage('health');
const q=v.querySelector('#listSearch');q.placeholder='Tên cơ sở, chuyên khoa hoặc địa chỉ…';q.setAttribute('aria-label',q.placeholder);
const bar=document.createElement('div');bar.className='yhGrades';bar.setAttribute('role','group');bar.setAttribute('aria-label','Loại cơ sở');
let level='';
function update(){chosen=0;const words=norm(q.value.trim()).split(/\s+/);drawMap('health',data.filter(r=>(!level||String(['Trạm y tế','Phòng khám đa khoa','Răng Hàm Mặt','Xét nghiệm'].indexOf(r.description)===-1?4:['Trạm y tế','Phòng khám đa khoa','Răng Hàm Mặt','Xét nghiệm'].indexOf(r.description))===level)&&words.every(w=>norm([r.name,r.description,r.address,r.description==='Răng Hàm Mặt'?'nha khoa rhm':''].join(' ')).includes(w))));}
['Tất cả','Trạm y tế','Đa khoa','Nha khoa','Xét nghiệm','Khác'].forEach((t,n)=>{let b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',String(!n));b.onclick=()=>{level=n?String(n-1):'';for(const c of bar.children)c.setAttribute('aria-pressed',String(c===b));update()};bar.append(b)});
v.querySelector('#mapArea').before(bar);q.oninput=update;update()}
function yhSchoolList(v,data){
v.innerHTML=mapsPage('schools');
const q=v.querySelector('#listSearch');q.placeholder='Tên trường, tên cũ hoặc tên phố…';q.setAttribute('aria-label',q.placeholder);
const bar=document.createElement('div');bar.className='yhGrades';bar.setAttribute('role','group');bar.setAttribute('aria-label','Cấp học');
let level='';
function update(){chosen=0;const words=norm(q.value.trim()).split(/\s+/);drawMap('schools',data.filter(r=>r.level.includes(level)&&words.every(w=>norm([r.name,r.description,r.address,r.alias].join(' ')).includes(w))));}
['Tất cả','Mầm non','Tiểu học','THCS','THPT'].forEach((t,n)=>{let b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',String(!n));b.onclick=()=>{level=n?String(n-1):'';for(const c of bar.children)c.setAttribute('aria-pressed',String(c===b));update()};bar.append(b)});
v.querySelector('#mapArea').before(bar);q.oninput=update;update()}
function home(){return `<section class="hero"><span class="eyebrow">Tiện ích số địa phương</span><h1>Chạm để kết nối<br>Yên Hòa mỗi ngày</h1><p>Thông tin, dịch vụ công và những tiện ích thiết thực dành cho người dân, hộ kinh doanh và doanh nghiệp.</p><svg class="skyline" viewBox="0 0 240 140" fill="none" stroke="white" stroke-width="2" aria-hidden="true"><path d="M0 139V90h25V60h25v79M50 139V30h35v109M85 139V75h30v64m0 0V48h40v91m0 0v-31h25V20h35v119M215 139V68h25M56 42h22m-22 12h22m-22 12h22m-22 12h22m106-42h23m-23 14h23m-23 14h23m-23 14h23"/></svg></section>${searchBox('homeSearch','Tìm tiện ích, thông tin…')}<div id="homeResults"></div><div class="section-head"><h2>Tiện ích nổi bật</h2><span class="small">8 chuyên mục</span></div><div class="tiles" id="tiles">${yhMenu.map(tile).join('')}</div><div class="section-head"><h2>Tin tức mới nhất</h2><a href="#news">Xem thêm →</a></div>${newsUpdated()}<div class="news-feed">${newsFeed(D.news.slice(0,3))}</div><div class="card"><h3>Trang thông tin điện tử phường</h3><p>Theo dõi thông báo và thông tin mới nhất từ nguồn chính thức.</p>${ext(D.portal,'Mở trang thông tin','primary')}</div>`}
const mapSearch=x=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.query||x.name+', '+x.address)}${x.placeId?'&query_place_id='+encodeURIComponent(x.placeId):''}`;
const mapDir=x=>`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(x.query||x.name+', '+x.address)}${x.placeId?'&destination_place_id='+encodeURIComponent(x.placeId):''}`;
const mapEmbed=x=>`https://maps.google.com/maps?q=${encodeURIComponent(x.query||x.name+', '+x.address)}&z=16&output=embed`;
let chosen=0;

// Giới hạn danh mục điểm dịch vụ công. Lịch các tổ và dữ liệu địa phương khác độc lập.
function currentServicePoint(data){
  const id='ChIJ63jRYQCrNTEReHfGrHob3po',name='Điểm Hỗ trợ dịch vụ công số Yên Hòa';
  const point=(data.support||[]).find(x=>{
    const text=norm([x.name,x.address,x.query].join(' ')).replace(/\s+/g,' ');
    return !text.includes('hoang dao thuy') && (x.placeId===id||norm(x.name||'').trim()===norm(name)||text.includes('231 nguyen ngoc vu'));
  });
  const address=point?.address?.trim()||'231 Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội';
  return {name,address,placeId:norm(address).includes('231 nguyen ngoc vu')?id:point?.placeId||'',query:address,source:point?.source||'https://ttpvhcc.hanoi.gov.vn/danh-ba-dvc'};
}
function selectServicePoint(data){
  data.support=[currentServicePoint(data)];
  if(data.maps)data.maps.support='';
  return data;
}
selectServicePoint(BASE);
selectServicePoint(D);
const supportStyle=`
#yh-help{max-width:760px;margin:0 auto;padding-bottom:22px;color:#173d50}
#yh-help .pagehead{display:flex;gap:12px;align-items:center;margin:12px 0 16px}
#yh-help .back{display:inline-flex;justify-content:center;align-items:center;width:42px;height:42px;border:1px solid #dce7ed;background:#fff;border-radius:14px;flex:none}
#yh-help h1,#yh-help h2,#yh-help p{margin:0}
#yh-help h1{font-size:clamp(23px,4vw,29px);line-height:1.3;letter-spacing:-.035em}
#yh-help .yh-panel{--tint:#e8f2ff;--accent:#155b9c;--line:#dce9f6;background:#fff;border:1px solid var(--line);box-shadow:0 4px 18px rgba(21,68,90,.05);border-radius:21px;padding:clamp(16px,3vw,24px)}
#yh-help .yh-group{--tint:#def6ed;--accent:#086b5e;--line:#d4e9e4;margin-top:16px}
#yh-help .yh-intro{display:flex;align-items:center;gap:13px}
#yh-help .yh-icon{width:48px;height:48px;flex:none;display:grid;place-items:center;background:var(--tint);color:var(--accent);border-radius:15px}
#yh-help .yh-icon svg{width:27px;height:27px}
#yh-help h2{font-size:clamp(18px,3.2vw,22px);line-height:1.28;color:#12374a;letter-spacing:-.022em;font-weight:760;text-wrap:balance}
#yh-help .yh-about{font-size:15px;line-height:1.48;color:#486373;margin:12px 0 14px}
#yh-help .yh-address{display:flex;align-items:flex-start;gap:9px;line-height:1.5;font-size:15px;border-top:1px solid var(--line);padding-top:13px;margin-bottom:16px}
#yh-help .yh-address svg{margin-top:2px;color:var(--accent)}
#yh-help .yh-address b{color:#163b50;font-weight:720}
#yh-help .yh-tools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#yh-help .yh-action{display:flex;align-items:center;justify-content:center;gap:7px;min-height:47px;text-align:center;font:inherit;font-size:15px;font-weight:700;line-height:1.35;padding:10px 6px;border-radius:13px;background:var(--accent);color:white;border:0;cursor:pointer;text-decoration:none}
#yh-help .yh-light{background:var(--tint);color:var(--accent)}
#yh-help .yh-action:hover{filter:brightness(.96)}
#yh-help .yh-action:focus-visible,#yh-help .back:focus-visible{outline:3px solid #dd9007;outline-offset:3px}
#yh-help .yh-action svg,#yh-help .yh-address svg,#yh-help .back svg{width:20px;height:20px;flex:none}
#yh-help .yh-open{width:100%;gap:10px;scroll-margin-top:90px}
#yh-help .yh-open[aria-expanded=true] .yh-arrow{transform:rotate(180deg)}
#yh-help #yh-calendar[hidden]{display:none}
#yh-help #yh-calendar:not([hidden]){margin-top:16px}
#yh-help .yhsc-hero{background:none;box-shadow:none;color:#153f4c;padding:0}
#yh-help .yhsc-kpis{margin-top:0}
#yh-help .yhsc-kpi{background:#e3f4f0;border:1px solid #cfe9e1}
#yh-help .yhsc-kpi strong{color:#08705e}
#yh-help .yhsc-kpi span{font-size:14px}
#yh-help .yhsc-list-head,#yh-help .yhsc-card header{flex-wrap:wrap}
#yh-help .yhsc-tabs button{min-height:42px}
#yh-help .yhsc-card .yhsc-actions a{min-height:44px;font-size:14px}
#yh-help .yhsc-cards{grid-template-columns:repeat(auto-fit,minmax(min(100%,315px),1fr))}
#yh-help .yhsc-status{font-size:13px}
#yh-help .yhsc-card .yhsc-schedule p,#yh-help .yhsc-card .yhsc-contact{font-size:15px}
#yh-help .yhsc-card .yhsc-contact b{font-size:16px}
#yh-help .yhsc-card .yhsc-schedule strong{font-size:17px}
#yh-help .yhsc-card .yhsc-schedule{overflow-wrap:anywhere}
@media(max-width:365px){
 #yh-help .yh-panel{padding:14px}
 #yh-help .yh-intro{gap:10px}
 #yh-help .yh-icon{width:40px;height:40px;border-radius:12px}
 #yh-help .yh-tools{gap:7px}
 #yh-help .yh-tools a{font-size:14px;gap:5px}
 #yh-help .yh-tools a svg{width:17px;height:17px}
 #yh-help .yh-about{font-size:14px}
}
@media(max-width:305px){#yh-help .yh-tools{grid-template-columns:1fr}}
`;
function supportIcon(icon,cls=''){
  const shapes={
    back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
    office:'<path d="M3 9h18L12 3 3 9Zm2 2v6m5-6v6m4-6v6m5-6v6M3 19h18M2 22h20"/>',
    people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1m0-15a3.6 3.6 0 0 1 0 7m2 2a5.5 5.5 0 0 1 4 5v1"/>',
    pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
    map:'<path d="m2.5 5 6-2.5 7 2.5 6-2.5V19l-6 2.5-7-2.5-6 2.5ZM8.5 2.5V19m7-14v16.5"/>',
    go:'<path d="M3 11 21 3l-8 18-2.5-7.5Z"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5"/>',
    down:'<path d="m6 9 6 6 6-6"/>'};
  return '<svg class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[icon]+'</svg>';
}

let loadingYHCommunity=false;
function showYHCommunity(panel){
  if (window.YHCommunity) {window.YHCommunity.mount(panel);return}
  panel.innerHTML='<p class="card" role="status">Đang mở lịch hỗ trợ…</p>';
  if(loadingYHCommunity)return;
  loadingYHCommunity=true;
  const script=document.createElement('script');
  script.src='./support-schedule.js';
  function finish(){
    loadingYHCommunity=false;
    const current=document.getElementById('yh-calendar');
    if(!current||current.hidden)return;
    if(!window.YHCommunity){
      current.innerHTML='<p class="card" role="alert">Chưa tải được lịch hỗ trợ. Kiểm tra kết nối mạng, sau đó thu gọn và mở lại lịch.</p>';
    }else if(!current.querySelector('#yh-schedule'))window.YHCommunity.mount(current);
  }
  script.onload=finish;script.onerror=finish;
  document.head.append(script);
}


function supportPage(view){
  const point=currentServicePoint(D);
  if(!document.getElementById('yh-help-style')){
    const rules=document.createElement('style');rules.id='yh-help-style';rules.textContent=supportStyle;document.head.append(rules);
  }
  const wasOpen=!!view.querySelector('#yh-toggle[aria-expanded="true"]');
  const y=window.scrollY;
  view.innerHTML=`<div id="yh-help">
    <div class="pagehead"><a class="back" href="#home" aria-label="Về trang chủ">${supportIcon('back')}</a><h1>Điểm hỗ trợ số</h1></div>
    <section class="yh-panel" aria-labelledby="yh-office">
      <div class="yh-intro"><span class="yh-icon">${supportIcon('office')}</span><h2 id="yh-office">${esc(point.name)}</h2></div>
      <p class="yh-about">Hướng dẫn thực hiện thủ tục hành chính và sử dụng dịch vụ công trực tuyến.</p>
      <p class="yh-address">${supportIcon('pin')}<span>${esc(point.address).replace(/^231 Nguyễn Ngọc Vũ/,'<b>231 Nguyễn Ngọc Vũ</b>')}</span></p>
      <div class="yh-tools">
        <a class="yh-action yh-light" href="${esc(mapSearch(point))}" target="_blank" rel="noopener noreferrer">${supportIcon('map')}Xem bản đồ</a>
        <a class="yh-action" href="${esc(mapDir(point))}" target="_blank" rel="noopener noreferrer">${supportIcon('go')}Chỉ đường</a>
      </div>
    </section>
    <section class="yh-panel yh-group" aria-labelledby="yh-community">
      <div class="yh-intro"><span class="yh-icon">${supportIcon('people')}</span><h2 id="yh-community">Điểm Hỗ trợ kỹ năng số Tổ chuyển đổi số cộng đồng</h2></div>
      <p class="yh-about">Tìm giờ trực, địa điểm và số điện thoại người phụ trách tại 41 tổ dân phố.</p>
      <button class="yh-action yh-open" id="yh-toggle" type="button" aria-controls="yh-calendar" aria-expanded="false">${supportIcon('calendar')}<span>Tra cứu lịch hỗ trợ</span>${supportIcon('down','yh-arrow')}</button>
    </section>
    <section id="yh-calendar" aria-label="Lịch hỗ trợ tại tổ dân phố" hidden></section>
  </div>`;
  const btn=view.querySelector('#yh-toggle'),panel=view.querySelector('#yh-calendar');
  function toggle(open,scroll){
    panel.hidden=!open;
    btn.setAttribute('aria-expanded',String(open));
    btn.querySelector('span').textContent=open?'Thu gọn lịch hỗ trợ':'Tra cứu lịch hỗ trợ';
    if(open){
      showYHCommunity(panel);
      if(scroll)btn.scrollIntoView({block:'start',behavior:'auto'});
    }else if(scroll)window.scrollTo(0,0);
  }
  btn.onclick=()=>toggle(panel.hidden,true);
  if(wasOpen){toggle(true,false);window.scrollTo(0,y);}
  else window.scrollTo(0,0);
}


function mapsPage(k){const descriptions={health:'Danh bạ tham khảo từ danh sách bàn giao năm 2025 và tài liệu Sở Y tế. Vui lòng kiểm tra địa chỉ và lịch khám trước khi đến.',bvt:'Tìm theo tên hoặc địa chỉ. Hãy hỏi trước về dịch vụ cần làm, đặc biệt khi cấp lại SIM.',parks:'Tìm công viên và vườn hoa theo tên hoặc địa chỉ. Danh sách đang được bổ sung.',schools:'Tra cứu theo tên trường, tên cũ hoặc địa chỉ.',heritage:'Khám phá các di tích và không gian văn hóa trên địa bàn.',shopping:'Tra cứu địa điểm mua sắm, trung tâm thương mại và siêu thị.'};return head(k,descriptions[k])+(k==='heritage'?"<details class=\"yh-history\"><summary>Lịch sử &amp; Văn hóa phường Yên Hòa</summary><style>details.yh-history{margin:0 0 14px;border:1px solid #d6e6e6;border-radius:13px;background:white;color:#193e48;font:16px/1.6 system-ui}details.yh-history summary{cursor:pointer;padding:12px 13px;font-weight:650;font-size:15px;color:#086b63}details.yh-history p{margin:0;padding:0 15px 10px;color:#244451}details.yh-history a{display:block;padding:5px 15px 14px;font-weight:600;color:#07675f;text-decoration:underline}</style><p>Phường Yên Hòa là vùng đất có lịch sử hình thành lâu đời, gắn liền với quá trình phát triển của Thăng Long – Hà Nội. Trước đây, Yên Hòa vốn là khu vực làng xóm ven đô, nổi tiếng với truyền thống cần cù lao động, tinh thần đoàn kết và hiếu học.</p><p>Trải qua nhiều giai đoạn lịch sử, phường vẫn gìn giữ được những giá trị văn hóa truyền thống thông qua các di tích, đình, chùa và lễ hội dân gian mang đậm bản sắc địa phương. Ngày nay, giữa nhịp sống đô thị hiện đại, Yên Hòa vẫn là nơi giao thoa hài hòa giữa quá khứ và hiện tại, thể hiện rõ nét văn hóa Hà Nội thanh lịch, nghĩa tình.</p><a href=\"https://ditichyenhoa.hanoi.gov.vn/\" target=\"_blank\" rel=\"noopener noreferrer\">Tìm hiểu thêm về di tích Yên Hòa ↗</a></details>":'')+searchBox('listSearch','Tìm địa điểm…')+`<div id="mapArea"></div><div class="section-head"><h2>Danh sách địa điểm</h2><span class="small" id="count"></span></div><div id="list" class="location-grid"></div>`}
function drawMap(k,rows){if(!rows.length){const my=safeURL(D.maps[k]);$('#mapArea').innerHTML=my&&/^https:\/\/www\.google\.com\/maps\/d\/embed\?/.test(my)?`<div class="card"><iframe class="mapframe" title="Bản đồ tổng hợp" src="${esc(my)}" loading="lazy"></iframe>${ext(my,'Mở bản đồ')}</div>`:'';$('#list').innerHTML='<p class="empty">Không tìm thấy địa điểm.</p>';$('#count').textContent='0 địa điểm';return}if(chosen>=rows.length)chosen=0;const x=rows[chosen];let my=safeURL(D.maps[k]);if(my&&!/^https:\/\/www\.google\.com\/maps\/d\/embed\?/.test(my))my='';$('#mapArea').innerHTML=`<section class="card"><span class="meta">${my?'BẢN ĐỒ TỔNG HỢP':'ĐỊA ĐIỂM ĐANG CHỌN'}</span><h3>${esc(my?byId(k)[1]:x.name)}</h3><iframe class="mapframe" title="${esc(my?'Bản đồ tổng hợp':x.name)}" src="${esc(my||mapEmbed(x))}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><p class="small">${my?'Bản đồ do quản trị viên cập nhật.':'Chọn một địa điểm bên dưới để xem ghim vị trí. Bản đồ tìm kiếm theo tên và địa chỉ; đối chiếu thực tế trước khi đi.'}</p>${my?ext(my,'Mở bản đồ tổng hợp','primary'):ext(mapSearch(x),'Mở Google Maps','primary')} ${ext(mapDir(x),'Chỉ đường')}</section>`;$('#count').textContent=rows.length+' địa điểm';$('#list').innerHTML=rows.map((r,i)=>`<article class="card ${i===chosen?'selected':''}"><h3>${esc(r.name)}</h3><p>${esc(r.address)}</p><p class="small">${esc(r.description)}</p><div class="actions"><button type="button" class="secondary" data-pick="${i}" aria-pressed="${i===chosen}">Xem trên bản đồ</button>${ext(mapDir(r),'Chỉ đường')}${ext(r.source,'Nguồn')}</div></article>`).join('');$('#list').querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{chosen=Number(b.dataset.pick);drawMap(k,rows);$('#mapArea').scrollIntoView({block:'start',behavior:'smooth'})})}
function learning(){return head('learning','')+"<section id=\"yhstudy\"><style>\n#yhstudy{font:16px/1.5 system-ui;color:#14384a;margin:15px auto 28px}#yhstudy *{box-sizing:border-box}#yhstudy .top{background:linear-gradient(120deg,#095b72,#087b70);color:white;padding:20px;border-radius:20px}#yhstudy .top strong{font-size:23px;display:block;color:white}#yhstudy .tabs,#yhstudy .res{display:flex;gap:7px;margin:13px 0;flex-wrap:wrap}#yhstudy button,#yhstudy .res a{background:#e2efef;color:#155668;flex:1;border:0;border-radius:13px;cursor:pointer;padding:13px 6px;text-align:center;font:650 15px/1.4 system-ui}#yhstudy button[aria-pressed=true]{background:#066d63;color:white}#yhstudy small{display:block;font-size:13px;font-weight:400;margin-top:4px}#yhstudy [hidden]{display:none!important}#yhstudy input{width:100%;background:white;border:1px solid #b3cfcf;border-radius:13px;padding:14px;font:16px system-ui;margin:6px 0;color:#14384a}#yhstudy details{background:white;border:1px solid #dae8eb;border-radius:15px;margin:9px 0}#yhstudy summary{padding:15px;cursor:pointer;font-weight:650;color:#08675f}#yhstudy a{text-decoration:none}#yhstudy .lesson{display:block;padding:13px 14px;border-top:1px solid #e0eeee;color:#193849;font-weight:600}#yhstudy .lesson small{color:#087068}#yhstudy .lesson:hover{background:#edfaf8}#yhstudy p{font-size:14px;color:#4f6572;margin:10px 0}#yhstudy .res a{font-size:14px;flex-basis:27%}#yhstudy .tabs button{min-width:125px}#yhstudy footer{font-size:13px;color:#506575;padding:10px 0}</style>\n<div class=\"top\">HÀ NỘI　 /　 HỌC LIỆU SỐ<strong>Bạn muốn học gì?</strong>Chọn đối tượng rồi mở một chuyên đề.</div><div class=\"tabs\"><button type=\"button\" value=\"0\" aria-pressed=\"true\" onclick=\"const r=this.closest('section');r.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===this));r.querySelectorAll('article').forEach(a=>a.hidden=a.dataset.id!==this.value);const t=r.querySelector('input');t.value='';t.dispatchEvent(new Event('input'))\">Công dân<small>7 nhóm · 26 chuyên đề</small></button><button type=\"button\" value=\"1\" aria-pressed=\"false\" onclick=\"const r=this.closest('section');r.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===this));r.querySelectorAll('article').forEach(a=>a.hidden=a.dataset.id!==this.value);const t=r.querySelector('input');t.value='';t.dispatchEvent(new Event('input'))\">Cán bộ, công chức<small>8 nhóm · 20 chuyên đề</small></button></div><input type=\"search\" placeholder=\"Tìm bài, ví dụ AI, chữ ký số…\" aria-label=\"Tìm chuyên đề\" oninput=\"const r=this.closest('section'),f=x=>x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replaceAll('đ','d'),q=f(this.value.trim()).split(/\\s+/);let n=0;for(let d of r.querySelectorAll('article:not([hidden]) details')){let m=0;for(let a of d.querySelectorAll('.lesson')){a.hidden=!q.every(k=>f(a.textContent+' '+d.querySelector('summary').textContent+' '+a.dataset.tags).includes(k));if(!a.hidden)m++}d.hidden=!m;d.open=!!this.value.trim()&&m>0;n+=m}r.querySelector('output').textContent=n?'':'Không tìm thấy. Thử từ ngắn hơn hoặc đổi nhóm người học.'\"><output aria-live=\"polite\"></output><article data-id=\"0\" ><p>Công dân thành phố Hà Nội · Phiên bản 1.0</p><details><summary>1. Kiến thức số</summary><a class=\"lesson\" data-tags=\"Ai Dịch OTP QR Thanh VNeID ai công dịch iHanoi khẩu lừa mật thanh toán vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-1.1.pdf\">1.1 · Kiến thức về chuyển đổi số<small>Mở PDF ↗　31 trang　·　267 KB</small></a><a class=\"lesson\" data-tags=\"AI Dịch OTP VNeID ai công dịch iHanoi khẩu lừa mật thanh toán vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-1.2.pdf\">1.2 · Kiến thức về công nghệ số<small>Mở PDF ↗　30 trang　·　262 KB</small></a><a class=\"lesson\" data-tags=\"AI Dịch OTP VNeID công dịch iHanoi khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-1.3.pdf\">1.3 · Kiến thức về trí tuệ nhân tạo (AI)<small>Mở PDF ↗　29 trang　·　266 KB</small></a></details><details><summary>2. Sử dụng thiết bị số và phần mềm</summary><a class=\"lesson\" data-tags=\"Dịch Mật OTP ai công dịch khẩu lừa mật thanh toán vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-2.1.pdf\">2.1 · Sử dụng thiết bị số<small>Mở PDF ↗　28 trang　·　261 KB</small></a><a class=\"lesson\" data-tags=\"Dịch OTP QR Thanh VNeID ai công dịch iHanoi khẩu lừa mật thanh toán vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-2.2.pdf\">2.2 · Sử dụng các phần mềm, ứng dụng phổ biến<small>Mở PDF ↗　30 trang　·　262 KB</small></a></details><details><summary>3. Khai thác thông tin và dữ liệu số</summary><a class=\"lesson\" data-tags=\"AI Dịch Mật OTP QR ai công iHanoi khẩu lừa mật thanh toán vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-3.1.pdf\">3.1 · Duyệt/tìm kiếm/lọc dữ liệu, thông tin và nội dung số<small>Mở PDF ↗　29 trang　·　263 KB</small></a><a class=\"lesson\" data-tags=\"AI Dịch OTP ai công iHanoi khẩu lừa mật vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-3.2.pdf\">3.2 · Đánh giá dữ liệu, thông tin và nội dung số<small>Mở PDF ↗　29 trang　·　262 KB</small></a><a class=\"lesson\" data-tags=\"Dịch OTP VNeID ai công iHanoi khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-3.3.pdf\">3.3 · Quản lý dữ liệu, thông tin, nội dung số<small>Mở PDF ↗　31 trang　·　264 KB</small></a></details><details><summary>4. Giao tiếp và cộng tác trên môi trường số</summary><a class=\"lesson\" data-tags=\"Dịch OTP ai công iHanoi khẩu mật thanh toán vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-4.1.pdf\">4.1 · Tương tác thông qua công nghệ số<small>Mở PDF ↗　29 trang　·　260 KB</small></a><a class=\"lesson\" data-tags=\"Ai Dịch OTP QR ai công khẩu lừa mật vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-4.2.pdf\">4.2 · Chia sẻ dữ liệu, thông tin và nội dung số thông qua công nghệ số<small>Mở PDF ↗　29 trang　·　260 KB</small></a><a class=\"lesson\" data-tags=\"Chữ Dịch Mật OTP Thanh VNeID ai chữ công dịch khẩu ký mật số thanh toán vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-4.3.pdf\">4.3 · Thực thi quyền, nghĩa vụ của công dân trên không gian số<small>Mở PDF ↗　30 trang　·　264 KB</small></a><a class=\"lesson\" data-tags=\"AI Ai Chữ Dịch OTP ai chữ công khẩu ký mật số vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-4.4.pdf\">4.4 · Cộng tác thông qua công nghệ số<small>Mở PDF ↗　30 trang　·　262 KB</small></a><a class=\"lesson\" data-tags=\"Ai Dịch OTP ai công khẩu lừa mật vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-4.5.pdf\">4.5 · Thực hiện quy tắc ứng xử trên không gian mạng<small>Mở PDF ↗　29 trang　·　261 KB</small></a><a class=\"lesson\" data-tags=\"Dịch OTP QR VNeID VneID ai chữ công dịch khẩu ký lừa mật số vneid vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-4.6.pdf\">4.6 · Quản lý danh tính số<small>Mở PDF ↗　30 trang　·　262 KB</small></a></details><details><summary>5. Sáng tạo nội dung số</summary><a class=\"lesson\" data-tags=\"AI Dịch OTP ai công dịch khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-5.1.pdf\">5.1 · Tạo nội dung số<small>Mở PDF ↗　30 trang　·　267 KB</small></a><a class=\"lesson\" data-tags=\"AI Dịch OTP ai công khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-5.2.pdf\">5.2 · Tích hợp và sáng tạo nội dung số<small>Mở PDF ↗　29 trang　·　265 KB</small></a><a class=\"lesson\" data-tags=\"Dịch OTP ai công khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-5.3.pdf\">5.3 · Tuân thủ quy định về bản quyền, giấy phép<small>Mở PDF ↗　29 trang　·　262 KB</small></a><a class=\"lesson\" data-tags=\"AI Dịch OTP QR ai công dịch khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-5.4.pdf\">5.4 · Lập trình<small>Mở PDF ↗　30 trang　·　265 KB</small></a></details><details><summary>6. Bảo vệ an toàn</summary><a class=\"lesson\" data-tags=\"Dịch Lừa Mật OTP QR VNeID ai công dịch khẩu lừa mật vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-6.1.pdf\">6.1 · Bảo vệ thiết bị<small>Mở PDF ↗　30 trang　·　265 KB</small></a><a class=\"lesson\" data-tags=\"Ai Dịch OTP VNeID ai công khẩu lừa mật thanh toán vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-6.2.pdf\">6.2 · Bảo vệ dữ liệu cá nhân và quyền riêng tư<small>Mở PDF ↗　30 trang　·　265 KB</small></a><a class=\"lesson\" data-tags=\"AI Ai Dịch Lừa OTP ai công dịch khẩu lừa mật vụ đảo\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-6.3.pdf\">6.3 · Bảo vệ sức khỏe thể chất và tinh thần<small>Mở PDF ↗　28 trang　·　263 KB</small></a><a class=\"lesson\" data-tags=\"Dịch OTP QR công khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-6.4.pdf\">6.4 · Bảo vệ môi trường<small>Mở PDF ↗　30 trang　·　265 KB</small></a></details><details><summary>7. Giải quyết vấn đề bằng công nghệ số</summary><a class=\"lesson\" data-tags=\"AI Ai Dịch Mật OTP QR VNeID ai công dịch khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-7.1.pdf\">7.1 · Giải quyết vấn đề kỹ thuật<small>Mở PDF ↗　29 trang　·　267 KB</small></a><a class=\"lesson\" data-tags=\"AI Ai Dịch OTP VNeID ai công dịch iHanoi khẩu mật thanh toán vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-7.2.pdf\">7.2 · Xác định nhu cầu, lựa chọn giải pháp công nghệ<small>Mở PDF ↗　32 trang　·　269 KB</small></a><a class=\"lesson\" data-tags=\"AI Ai Dịch OTP ai công dịch khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-7.3.pdf\">7.3 · Sáng tạo nhờ công nghệ số<small>Mở PDF ↗　30 trang　·　270 KB</small></a><a class=\"lesson\" data-tags=\"AI Ai Dịch OTP VNeID ai công khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-dan-7.4.pdf\">7.4 · Xác định khoảng cách về năng lực số<small>Mở PDF ↗　34 trang　·　276 KB</small></a></details><p><strong>Tài liệu cùng bộ</strong> · Mở thư mục và tìm theo mã chuyên đề.</p><div class=\"res\"><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://drive.google.com/drive/folders/1zQ0vAjab74bYDqCNLeV4t1rU5PCVyU_W\">Video ↗</a><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://drive.google.com/drive/folders/1taX5Sm1AGkJcQInGfO7CIipzqdzOIDVy\">Trình chiếu ↗</a><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://drive.google.com/drive/folders/14DCFMHoO6d58173VKuEErtRSdPhUM7qE\">Câu hỏi ↗</a></div><p>Nguồn: Sở Khoa học và Công nghệ Hà Nội · QĐ 2833/QĐ-SKHCN ngày 25/12/2026. Các bản PDF trích từ giáo trình kèm theo. Thư mục ngoài có thể yêu cầu quyền truy cập.</p></article><article data-id=\"1\" hidden><p>Đảng viên, cán bộ, công chức, viên chức và người lao động trong hệ thống chính trị thành phố Hà Nội · Phiên bản 2.0</p><details><summary>1. Nhận thức số và tư duy chuyển đổi số</summary><a class=\"lesson\" data-tags=\"AI Ai ai công dịch iHanoi vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-1.1.pdf\">1.1 · Nhận thức về chuyển đổi số, đổi mới sáng tạo<small>Mở PDF ↗　40 trang　·　331 KB</small></a><a class=\"lesson\" data-tags=\"AI Ai VNeID ai công dịch khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-1.2.pdf\">1.2 · Nhận thức về công nghệ số, dữ liệu số, AI<small>Mở PDF ↗　34 trang　·　286 KB</small></a></details><details><summary>2. Khai thác dữ liệu và thông tin</summary><a class=\"lesson\" data-tags=\"AI Dịch OTP ai công dịch vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-2.1.pdf\">2.1 · Tìm kiếm, lọc, khai thác thông tin<small>Mở PDF ↗　32 trang　·　276 KB</small></a><a class=\"lesson\" data-tags=\"AI Ai OTP QR ai\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-2.2.pdf\">2.2 · Kiểm chứng, xác thực dữ liệu, thông tin<small>Mở PDF ↗　34 trang　·　285 KB</small></a><a class=\"lesson\" data-tags=\"AI Ai ai\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-2.3.pdf\">2.3 · Quản lý, lưu trữ, phân tích dữ liệu công việc<small>Mở PDF ↗　38 trang　·　319 KB</small></a></details><details><summary>3. Giao tiếp, hợp tác và thực thi công vụ trên môi trường số</summary><a class=\"lesson\" data-tags=\"AI Ai ai khẩu mật\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-3.1.pdf\">3.1 · Giao tiếp và phối hợp trên môi trường số<small>Mở PDF ↗　29 trang　·　259 KB</small></a><a class=\"lesson\" data-tags=\"AI CHỮ Chữ Dịch KÝ SỐ VNeID ai chữ công khẩu ký mật số vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-3.2.pdf\">3.2 · Danh tính số, chữ ký số, tài khoản công vụ<small>Mở PDF ↗　27 trang　·　253 KB</small></a><a class=\"lesson\" data-tags=\"AI Dịch ai chữ công dịch iHanoi khẩu ký mật số vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-3.3.pdf\">3.3 · Quy tắc ứng xử số, phục vụ người dân, doanh nghiệp<small>Mở PDF ↗　32 trang　·　276 KB</small></a></details><details><summary>4. Sáng tạo nội dung số và tự động hóa công việc</summary><a class=\"lesson\" data-tags=\"AI ai công dịch vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-4.1.pdf\">4.1 · Soạn thảo, tái tạo, tích hợp nội dung số<small>Mở PDF ↗　34 trang　·　285 KB</small></a><a class=\"lesson\" data-tags=\"AI Ai Excel ai\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-4.2.pdf\">4.2 · Tự động hóa tác vụ và tối ưu hóa quy trình<small>Mở PDF ↗　31 trang　·　279 KB</small></a></details><details><summary>5. An toàn thông tin, bảo mật dữ liệu và sử dụng AI có trách nhiệm</summary><a class=\"lesson\" data-tags=\"AI Mật OTP ai chữ khẩu ký mật số\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-5.1.pdf\">5.1 · Bảo vệ thiết bị, tài khoản, hệ thống<small>Mở PDF ↗　27 trang　·　250 KB</small></a><a class=\"lesson\" data-tags=\"AI Ai ai khẩu mật\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-5.2.pdf\">5.2 · Bảo vệ dữ liệu cá nhân, dữ liệu nội bộ, bí mật nhà nước<small>Mở PDF ↗　31 trang　·　264 KB</small></a><a class=\"lesson\" data-tags=\"AI ai công dịch vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-5.3.pdf\">5.3 · Sử dụng AI có trách nhiệm<small>Mở PDF ↗　32 trang　·　274 KB</small></a></details><details><summary>6. Giải quyết vấn đề và cải tiến quy trình bằng công nghệ số</summary><a class=\"lesson\" data-tags=\"AI Ai ai công dịch khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-6.1.pdf\">6.1 · Xác định nhu cầu, lựa chọn giải pháp công nghệ<small>Mở PDF ↗　29 trang　·　257 KB</small></a><a class=\"lesson\" data-tags=\"Ai Dịch ai chữ công ký số vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-6.2.pdf\">6.2 · Cải tiến, tái cấu trúc quy trình số<small>Mở PDF ↗　29 trang　·　259 KB</small></a></details><details><summary>7. Khai thác hệ thống thông tin và nền tảng số dùng chung của Thành phố</summary><a class=\"lesson\" data-tags=\"ai iHanoi\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-7.1.pdf\">7.1 · Sử dụng hệ thống thông tin, nền tảng dùng chung<small>Mở PDF ↗　26 trang　·　247 KB</small></a><a class=\"lesson\" data-tags=\"AI Ai ai iHanoi\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-7.2.pdf\">7.2 · Khai thác dashboard, báo cáo, dữ liệu điều hành<small>Mở PDF ↗　26 trang　·　249 KB</small></a><a class=\"lesson\" data-tags=\"Ai ai công dịch khẩu mật vụ\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-7.3.pdf\">7.3 · Tuân thủ liên thông, chia sẻ dữ liệu<small>Mở PDF ↗　27 trang　·　254 KB</small></a></details><details><summary>8. Lãnh đạo số và quản trị thay đổi</summary><a class=\"lesson\" data-tags=\"AI Ai ai chữ ký số\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-8.1.pdf\">8.1 · Lãnh đạo chuyển đổi số và quản trị thay đổi<small>Mở PDF ↗　30 trang　·　268 KB</small></a><a class=\"lesson\" data-tags=\"Ai ai chữ iHanoi khẩu ký mật số\" target=\"_blank\" rel=\"noopener\" href=\"hoc-lieu/cong-vu-8.2.pdf\">8.2 · Ra quyết định dựa trên dữ liệu và chịu trách nhiệm kết quả<small>Mở PDF ↗　31 trang　·　272 KB</small></a></details><p><strong>Tài liệu cùng bộ</strong> · Mở thư mục và tìm theo mã chuyên đề.</p><div class=\"res\"><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://drive.google.com/drive/folders/1OK8LmK6TaS8SM_MICejZljuB2IIB2Be6\">Video ↗</a><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://drive.google.com/drive/folders/1dHK1ysJgjHagqsrWR2Ej0n0C3EhtTEgX\">Trình chiếu ↗</a><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://drive.google.com/drive/folders/1WbSWIVv46Rn-ap3Hk9Mkl6u1MfpNWaZU\">Câu hỏi ↗</a></div><p>Nguồn: Sở Khoa học và Công nghệ Hà Nội · QĐ 2597/QĐ-SKHCN ngày 02/12/2026. Các bản PDF trích từ giáo trình kèm theo. Thư mục ngoài có thể yêu cầu quyền truy cập.</p></article></section>"+'<div id="yhExam"></div><details class="card"><summary style="cursor:pointer;font-weight:700">Hướng dẫn thực hành</summary>'+searchBox('listSearch','Tìm hướng dẫn…')+'<div id="list"></div></details>'}
function guide(g){return head('learning','Học liệu tham khảo')+`<article class="card guide"><span class="pill">${esc(g.tag)}</span><h2 style="margin:12px 0">${esc(g.title)}</h2><p>${esc(g.text)}</p>${g.steps.length?`<ol>${g.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}<div class="actions">${ext(g.url,'Truy cập nguồn chính thức')}${g.file?ext(g.file,'Tải tài liệu'):''}<a class="secondary" href="#learning">← Tất cả học liệu</a></div></article>`}
function contact(){let c=D.contact;return head('contact','Thông tin liên hệ được công khai trên Trang thông tin điện tử phường.')+`<article class="card"><h2>${esc(c.name)}</h2><p>${esc(c.address)}</p><div class="actions"><a class="primary" href="tel:${esc(c.phone)}">${I('contact')} ${esc(c.displayPhone)}</a><a class="secondary" href="mailto:${esc(c.email)}">Gửi email</a></div><p>${esc(c.email)}</p>${ext(D.portal,'Trang thông tin điện tử')}${ext(c.source,'Nguồn')}</article><article class="card"><h3>Vị trí trụ sở</h3><iframe title="Trụ sở UBND phường Yên Hòa" class="mapframe" loading="lazy" src="${esc(mapEmbed(c))}"></iframe><div class="actions">${ext(mapDir(c),'Chỉ đường','primary')}</div></article>`}
function navigation(k){$('#bottom').innerHTML=[['home','Trang chủ','home'],['news','Tin tức','news'],['maps','Bản đồ','map'],['contact','Liên hệ','contact']].map(([id,label,icon])=>`<a href="#${id}" ${id===k||(id==='maps'&&['support','heritage','shopping','schools','health','parks','bvt'].includes(k))?'aria-current="page"':''}>${I(icon)}<span>${label}</span></a>`).join('')}
const yhLocations={"schools": [{"name": "Trường Mầm non Yên Hòa – Điểm trường chính", "description": "Trước sắp xếp: Trường Mầm non Yên Hòa", "address": "Số 106 phố Hạ Yên Quyết", "query": "Số 106 phố Hạ Yên Quyết, phường Yên Hòa, Hà Nội", "level": "0", "alias": "MN"}, {"name": "Trường Mầm non Yên Hòa – Phân hiệu 1", "description": "Trước sắp xếp: Trường Mầm non Sơn Ca", "address": "Số 9, ngõ 48 đường Nguyễn Chánh", "query": "Số 9, ngõ 48 đường Nguyễn Chánh, phường Yên Hòa, Hà Nội", "level": "0", "alias": "MN"}, {"name": "Trường Mầm non Yên Hòa – Phân hiệu 2", "description": "Trước sắp xếp: Trường Mầm non Nam Trung Yên", "address": "Số 24 phố Đinh Núp", "query": "Số 24 phố Đinh Núp, phường Yên Hòa, Hà Nội", "level": "0", "alias": "MN"}, {"name": "Trường Mầm non Bình Minh – Điểm trường chính", "description": "Trước sắp xếp: Trường Mầm non Bình Minh", "address": "Số 3 phố Nguyễn Xuân Nham", "query": "Số 3 phố Nguyễn Xuân Nham, phường Yên Hòa, Hà Nội", "level": "0", "alias": "MN"}, {"name": "Trường Mầm non Bình Minh – Phân hiệu", "description": "Trước sắp xếp: Trường Mầm non Tuổi Thơ", "address": "Số 16 phố Đinh Núp", "query": "Số 16 phố Đinh Núp, phường Yên Hòa, Hà Nội", "level": "0", "alias": "MN"}, {"name": "Trường Mầm non Trung Hòa – Điểm trường chính", "description": "Trước sắp xếp: Trường Mầm non Hoa Sen", "address": "Số 3 phố Nguyễn Xuân Linh", "query": "Số 3 phố Nguyễn Xuân Linh, phường Yên Hòa, Hà Nội", "level": "0", "alias": "MN"}, {"name": "Trường Mầm non Trung Hòa – Phân hiệu", "description": "Trước sắp xếp: Trường Mầm non Trung Hòa", "address": "Số 5 ngõ 37 phố Nguyễn Thị Định", "query": "Số 5 ngõ 37 phố Nguyễn Thị Định, phường Yên Hòa, Hà Nội", "level": "0", "alias": "MN"}, {"name": "Trường Mầm non Lý Thái Tổ – Cơ sở 1", "description": "", "address": "38, ngõ 23 Đỗ Quang", "query": "38, ngõ 23 Đỗ Quang, phường Yên Hòa, Hà Nội", "level": "0", "alias": "MN"}, {"name": "Trường Mầm non Lý Thái Tổ – Cơ sở 2", "description": "", "address": "2 Nguyễn Thị Thập", "query": "2 Nguyễn Thị Thập, phường Yên Hòa, Hà Nội", "level": "0", "alias": "MN"}, {"name": "Trường Tiểu học Yên Hòa – Điểm trường chính", "description": "Trước sắp xếp: Trường Tiểu học Nam Trung Yên", "address": "Số 1 phố Nguyễn Quốc Trị", "query": "Số 1 phố Nguyễn Quốc Trị, phường Yên Hòa, Hà Nội", "level": "1", "alias": "TH"}, {"name": "Trường Tiểu học Yên Hòa – Phân hiệu", "description": "Trước sắp xếp: Trường Tiểu học Yên Hòa", "address": "Số 108 phố Hạ Yên Quyết", "query": "Số 108 phố Hạ Yên Quyết, phường Yên Hòa, Hà Nội", "level": "1", "alias": "TH"}, {"name": "Trường Tiểu học Trung Hòa – Điểm trường chính", "description": "Trước sắp xếp: Trường Tiểu học Trung Yên", "address": "Số 96 đường Nguyễn Chánh", "query": "Số 96 đường Nguyễn Chánh, phường Yên Hòa, Hà Nội", "level": "1", "alias": "TH"}, {"name": "Trường Tiểu học Trung Hòa – Phân hiệu", "description": "Trước sắp xếp: Trường Tiểu học Trung Hòa", "address": "Số 1 ngõ 22 phố Trung Kính", "query": "Số 1 ngõ 22 phố Trung Kính, phường Yên Hòa, Hà Nội", "level": "1", "alias": "TH"}, {"name": "Trường Tiểu học Nguyễn Viết Xuân", "description": "", "address": "2/15, ngõ 193 Trung Kính", "query": "2/15, ngõ 193 Trung Kính, phường Yên Hòa, Hà Nội", "level": "1", "alias": "TH"}, {"name": "Trường Tiểu học Nguyễn Siêu", "description": "", "address": "38 Nguyễn Xuân Nham", "query": "38 Nguyễn Xuân Nham, phường Yên Hòa, Hà Nội", "level": "1", "alias": "TH"}, {"name": "Trường Tiểu học Lý Thái Tổ", "description": "", "address": "56 Nguyễn Thị Định", "query": "56 Nguyễn Thị Định, phường Yên Hòa, Hà Nội", "level": "1", "alias": "TH"}, {"name": "Trường THCS Yên Hòa – Điểm trường chính", "description": "Trước sắp xếp: Trường THCS Yên Hòa", "address": "Số 226 phố Trung Kính", "query": "Số 226 phố Trung Kính, phường Yên Hòa, Hà Nội", "level": "2", "alias": "trung học cơ sở"}, {"name": "Trường THCS Yên Hòa – Phân hiệu", "description": "Trước sắp xếp: Trường THCS Nguyễn Như Uyên", "address": "Số 1 phố Nguyễn Xuân Nham", "query": "Số 1 phố Nguyễn Xuân Nham, phường Yên Hòa, Hà Nội", "level": "2", "alias": "trung học cơ sở"}, {"name": "Trường THCS Trung Hòa – Điểm trường chính", "description": "Trước sắp xếp: Trường THCS Trung Hòa", "address": "Số 3 ngõ 22 phố Trung Kính", "query": "Số 3 ngõ 22 phố Trung Kính, phường Yên Hòa, Hà Nội", "level": "2", "alias": "trung học cơ sở"}, {"name": "Trường THCS Trung Hòa – Phân hiệu", "description": "Trước sắp xếp: Trường THCS Nam Trung Yên", "address": "Số 11 phố Nguyễn Quốc Trị", "query": "Số 11 phố Nguyễn Quốc Trị, phường Yên Hòa, Hà Nội", "level": "2", "alias": "trung học cơ sở"}, {"name": "Trường THCS Trần Duy Hưng", "description": "", "address": "5 Nguyễn Xuân Linh", "query": "5 Nguyễn Xuân Linh, phường Yên Hòa, Hà Nội", "level": "2", "alias": "trung học cơ sở"}, {"name": "Trường THCS Cầu Giấy", "description": "", "address": "9 Nguyễn Xuân Nham", "query": "9 Nguyễn Xuân Nham, phường Yên Hòa, Hà Nội", "level": "2", "alias": "trung học cơ sở"}, {"name": "Trường THCS và THPT Nguyễn Siêu", "description": "", "address": "35 Mạc Thái Tổ", "query": "35 Mạc Thái Tổ, phường Yên Hòa, Hà Nội", "level": "23", "alias": "trung học cơ sở trung học phổ thông"}, {"name": "Trường THPT Yên Hòa", "description": "", "address": "Ngõ 251 Nguyễn Khang", "query": "Ngõ 251 Nguyễn Khang, phường Yên Hòa, Hà Nội", "level": "3", "alias": "trung học phổ thông"}, {"name": "Trường THPT chuyên Hà Nội – Amsterdam", "description": "", "address": "1 Hoàng Minh Giám", "query": "1 Hoàng Minh Giám, phường Yên Hòa, Hà Nội", "level": "3", "alias": "trung học phổ thông"}, {"name": "Trường THPT Lương Văn Can", "description": "", "address": "Lô NT1, Khu đô thị Nam Trung Yên", "query": "Lô NT1, Khu đô thị Nam Trung Yên, phường Yên Hòa, Hà Nội", "level": "3", "alias": "trung học phổ thông"}, {"name": "Trường THPT Lý Thái Tổ", "description": "", "address": "165 Hoàng Ngân", "query": "165 Hoàng Ngân, phường Yên Hòa, Hà Nội", "level": "3", "alias": "trung học phổ thông"}], "health": [{"name": "Trạm Y tế phường Yên Hòa", "address": "Số 77, ngõ 189 Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội", "description": "Trạm y tế", "source": "https://datafiles.hanoi.gov.vn/gov-hni/6778/FileDieuKienHoatDong/2026/1/13/13-1-2026%20%20Ti%C3%AAm%20ch%E1%BB%A7ng%20.pdf#page=25", "query": "Số 77, ngõ 189 Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám đa khoa Đại học Phenikaa Hoàng Ngân", "address": "Tầng 1, 2, 3, số 167 phố Hoàng Ngân, phường Yên Hòa, Hà Nội", "description": "Phòng khám đa khoa", "source": "https://datafiles.hanoi.gov.vn/gov-hni/6778/FileDangKyHanhNghe/2026/1/28/2521%20Ph%C3%B2ng%20kh%C3%A1m%20%C4%91a%20khoa%20%C4%91%E1%BA%A1i%20h%E1%BB%8Dc%20Phenikaa%20Ho%C3%A0ng%20Ng%C3%A2n-%20Chi%20nh%C3%A1nh%20c%C3%B4ng%20ty%20c%E1%BB%95%20ph%E1%BA%A7n%20y%20h%E1%BB%8Dc%20V%C4%A9nh%20Thi%E1%BB%87n.pdf#page=1", "query": "số 167 phố Hoàng Ngân, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám đa khoa quốc tế Thu Cúc", "address": "Số 216 đường Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Phòng khám đa khoa", "source": "https://datafiles.hanoi.gov.vn/gov-hni/6778/FileDangKyHanhNghe/2026/3/16/3057%20PK%20Thu%20C%C3%BAc.pdf#page=1", "query": "Số 216 đường Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"name": "Dr. Trường – Nha khoa Á Châu", "address": "Số 237 đường Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 237 đường Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Thành Thu", "address": "Tầng 1, số 142 phố Trung Kính, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "số 142 phố Trung Kính, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Imed Premium", "address": "Tầng 3, tòa nhà 125 phố Hoàng Ngân, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "tòa nhà 125 phố Hoàng Ngân, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Răng Hàm Mặt – 195 Hoa Bằng", "address": "Số 195, phố Hoa Bằng, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 195, phố Hoa Bằng, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Như Hải", "address": "Số 135, phố Trung Kính, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 135, phố Trung Kính, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Trung Kính", "address": "Số 121, phố Trung Kính, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 121, phố Trung Kính, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa ASEAN", "address": "Số 15A đường Nguyễn Khang, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 15A đường Nguyễn Khang, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Minh Thu", "address": "Số 92, phố Hoàng Ngân, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 92, phố Hoàng Ngân, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Oze", "address": "Số 150A đường Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 150A đường Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Việt Pháp – Trần Duy Hưng", "address": "Số 24 Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 24 Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Unidental Việt Nam", "address": "Số 215A Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 215A Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Việt", "address": "Tầng 1, lô số A12, khu giãn dân phường Yên Hòa, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "lô số A12, khu giãn dân phường Yên Hòa, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Như Hoa", "address": "Tầng 2, số 24 đường Trung Hòa, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "số 24 đường Trung Hòa, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Châu Á Thái Bình Dương", "address": "Tầng 1 số 106, đường Nguyễn Khang, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "số 106, đường Nguyễn Khang, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Bảo Minh", "address": "Số 163, phố Trung Kính, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 163, phố Trung Kính, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Aquacare Việt Nam", "address": "Số 173C Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 173C Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Lavita", "address": "Lô T1-10, tầng 1, tòa 34T, khu đô thị Trung Hòa – Nhân Chính, đường Hoàng Đạo Thúy, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Lô T1-10, tầng 1, tòa 34T, khu đô thị Trung Hòa – Nhân Chính, đường Hoàng Đạo Thúy, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa My Smile", "address": "Số 14, ngõ 171 đường Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 14, ngõ 171 đường Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Răng Hàm Mặt – 25A1 Trần Duy Hưng", "address": "Tầng 1, 2, số 25A1, đường Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "số 25A1, đường Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Việt Ý", "address": "Số 3H1, ngõ 20 Trần Kim Xuyến, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 3H1, ngõ 20 Trần Kim Xuyến, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Sản phụ khoa Chuyên Nghiệp", "address": "Số 43, đường Nguyễn Khang, phường Yên Hòa, Hà Nội", "description": "Sản phụ khoa", "query": "Số 43, đường Nguyễn Khang, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Da liễu – Trần Duy Hưng", "address": "Số 65, đường Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Da liễu", "query": "Số 65, đường Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"name": "Phòng xét nghiệm Sàng lọc TS", "address": "Tầng 3, số 43 đường Nguyễn Khang, phường Yên Hòa, Hà Nội", "description": "Xét nghiệm", "query": "số 43 đường Nguyễn Khang, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Mắt Minh Anh", "address": "Tầng 1, tòa nhà 113, số 299 phố Trung Kính, phường Yên Hòa, Hà Nội", "description": "Mắt", "query": "tòa nhà 113, số 299 phố Trung Kính, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Phụ sản 37 Trần Kim Xuyến", "address": "Số 38, ngõ 37, phố Trần Kim Xuyến, phường Yên Hòa, Hà Nội", "description": "Sản phụ khoa", "query": "Số 38, ngõ 37, phố Trần Kim Xuyến, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Đông y Trần Gia", "address": "Số 12M1 đường Nguyễn Khang, phường Yên Hòa, Hà Nội", "description": "Y học cổ truyền", "query": "Số 12M1 đường Nguyễn Khang, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Miso", "address": "Số 291 đường Nguyễn Khang, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 291 đường Nguyễn Khang, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Mắt Bảo Châu", "address": "Ô 106, tầng 1, tòa CT4 Vimeco, đường Nguyễn Chánh, phường Yên Hòa, Hà Nội", "description": "Mắt", "query": "Ô 106, tầng 1, tòa CT4 Vimeco, đường Nguyễn Chánh, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Nội tổng hợp Galant", "address": "Tầng 2, số 15, ngõ 143 Trung Kính, phường Yên Hòa, Hà Nội", "description": "Nội khoa", "query": "số 15, ngõ 143 Trung Kính, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Suri", "address": "Số 176 phố Hoàng Ngân, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 176 phố Hoàng Ngân, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Răng Hàm Mặt – Parkway TDH", "address": "Tầng 1-4 số 204 đường Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "số 204 đường Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"name": "Phòng xét nghiệm công nghệ cao Health Care VN", "address": "Tầng 3–4, số 38-M2, khu đô thị Yên Hòa, phường Yên Hòa, Hà Nội", "description": "Xét nghiệm", "query": "số 38-M2, khu đô thị Yên Hòa, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Gia Đình", "address": "Căn 11-B, khu nhà ở thấp tầng tại ô đất A10, KĐT Nam Trung Yên, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Căn 11-B, khu nhà ở thấp tầng tại ô đất A10, KĐT Nam Trung Yên, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Răng Hàm Mặt – 95 Trung Hòa", "address": "Tầng 1, 2, 3 số 95 phố Trung Hòa, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "số 95 phố Trung Hòa, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Wesmile", "address": "Số 41, phố Đỗ Quang, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 41, phố Đỗ Quang, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Việt Pháp – Vũ Phạm Hàm", "address": "Số 74 phố Vũ Phạm Hàm, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 74 phố Vũ Phạm Hàm, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Răng Hàm Mặt Nguyễn Hữu Duy", "address": "Số 45, ngõ 59, phố Nguyễn Bá Khoản, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 45, ngõ 59, phố Nguyễn Bá Khoản, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Nội tim mạch Thái Việt", "address": "Tầng 4, số 233 phố Yên Hòa, phường Yên Hòa, Hà Nội", "description": "Nội khoa", "query": "số 233 phố Yên Hòa, phường Yên Hòa, Hà Nội"}, {"name": "Phòng X-quang Răng Hàm Mặt", "address": "Tầng 1, số 1, ngõ 88 phố Trung Kính, phường Yên Hòa, Hà Nội", "description": "X-quang răng", "query": "số 1, ngõ 88 phố Trung Kính, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Răng Hàm Mặt Đại học Phenikaa", "address": "Tầng 4, số 167 phố Hoàng Ngân, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "số 167 phố Hoàng Ngân, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Quốc tế Bảo Ngọc", "address": "Số 9, ngõ 110 Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 9, ngõ 110 Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Sen Smile", "address": "299 đường Nguyễn Khang, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "299 đường Nguyễn Khang, phường Yên Hòa, Hà Nội"}, {"name": "Nha khoa Valis", "address": "Số 86 đường Nguyễn Chánh, phường Yên Hòa, Hà Nội", "description": "Răng Hàm Mặt", "query": "Số 86 đường Nguyễn Chánh, phường Yên Hòa, Hà Nội"}, {"name": "Phòng khám Phẫu thuật thẩm mỹ Neva", "address": "Tầng 1, 2, 3, Số 87 đường Nguyễn Khang, phường Yên Hòa, Hà Nội", "description": "Phẫu thuật thẩm mỹ", "query": "Số 87 đường Nguyễn Khang, phường Yên Hòa, Hà Nội"}], "bvt": [{"category": "Bưu chính", "name": "247Express – Bưu cục Trung Kính", "address": "24 ngõ 224 Trung Kính, phường Yên Hòa, Hà Nội", "description": "Điểm gửi hàng 247Express.", "source": "https://247express.vn/tim-buu-cuc", "query": "24 ngõ 224 Trung Kính, phường Yên Hòa, Hà Nội"}, {"category": "Bưu chính", "name": "GHTK – Bưu cục Vũ Ngọc Phan", "address": "91 Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội", "description": "Giao Hàng Tiết Kiệm. Tên bưu cục theo danh sách GHTK.", "source": "https://ghtk.vn/?postOffice=1", "query": "91 Nguyễn Ngọc Vũ, phường Yên Hòa, Hà Nội"}, {"category": "Bưu chính", "name": "Vietnam Post – Bưu cục Trung Hòa", "address": "50 Lưu Quang Vũ, phường Yên Hòa, Hà Nội", "description": "Địa chỉ theo danh sách của Hà Nội.", "source": "https://sovhtt.hanoi.gov.vn/wp-content/uploads/2025/04/cv-102-tb-ttpvhcctb-quy-trinh-dai-ly-dvc.pdf#page=11", "query": "50 Lưu Quang Vũ, phường Yên Hòa, Hà Nội"}, {"category": "Bưu chính", "name": "Viettel Post – Bưu cục Trung Hòa", "address": "Số 19, lô 13B Trung Yên 3, phường Yên Hòa, Hà Nội", "description": "Bưu cục Viettel Post, nhận bưu kiện UPS theo ủy quyền.", "source": "https://www.ups.com/vn/vi/locations", "query": "Số 19, lô 13B Trung Yên 3, phường Yên Hòa, Hà Nội"}, {"category": "Bưu chính", "name": "Viettel Post – Bưu cục Trung Yên", "address": "133 Trung Kính, phường Yên Hòa, Hà Nội", "description": "Bưu cục Viettel Post", "source": "https://viettelstore.vn/tin-tuc/buu-cuc-viettel-post-ha-noi", "query": "133 Trung Kính, phường Yên Hòa, Hà Nội"}, {"category": "Bưu chính", "name": "Viettel Post – Bưu cục Trần Duy Hưng", "address": "109 Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Bưu cục Viettel Post, nhận bưu kiện UPS theo ủy quyền.", "source": "https://www.ups.com/vn/vi/locations", "query": "109 Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"category": "Bưu chính", "name": "Viettel Post – Bưu cục Yên Hòa", "address": "395 Nguyễn Khang, phường Yên Hòa, Hà Nội", "description": "Bưu cục Viettel Post", "source": "https://viettelstore.vn/tin-tuc/buu-cuc-viettel-post-ha-noi", "query": "395 Nguyễn Khang, phường Yên Hòa, Hà Nội"}, {"category": "Bán lẻ thiết bị", "name": "CellphoneS", "address": "48 Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Xác nhận dịch vụ SIM trước khi đến.", "source": "https://cellphones.com.vn/dia-chi-cua-hang/ha-noi", "query": "48 Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"category": "Bán lẻ thiết bị", "name": "FPT Shop", "address": "61 Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Xác nhận dịch vụ SIM trước khi đến.", "source": "https://fptshop.com.vn/cua-hang/ha-noi/phuong-yen-hoa", "query": "61 Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"category": "Bán lẻ thiết bị", "name": "FPT Shop", "address": "22 Nguyễn Khang, phường Yên Hòa, Hà Nội", "description": "Xác nhận dịch vụ SIM trước khi đến.", "source": "https://fptshop.com.vn/cua-hang/ha-noi/phuong-yen-hoa", "query": "22 Nguyễn Khang, phường Yên Hòa, Hà Nội"}, {"category": "Bán lẻ thiết bị", "name": "FPT Shop", "address": "Tòa nhà Housing, 299 Trung Kính, phường Yên Hòa, Hà Nội", "description": "Xác nhận dịch vụ SIM trước khi đến.", "source": "https://fptshop.com.vn/cua-hang/ha-noi/phuong-yen-hoa", "query": "Tòa nhà Housing, 299 Trung Kính, phường Yên Hòa, Hà Nội"}, {"category": "Bán lẻ thiết bị", "name": "HACOM", "address": "87 Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Showroom máy tính và thiết bị công nghệ", "source": "https://hacom.vn/showroom", "query": "87 Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"category": "Bán lẻ thiết bị", "name": "Hoàng Hà Mobile", "address": "109 Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Xác nhận dịch vụ SIM trước khi đến.", "source": "https://hoanghamobile.com/109-tran-duy-hung-cau-giay-ha-noi", "query": "109 Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"category": "Bán lẻ thiết bị", "name": "Điện máy XANH", "address": "83 Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Siêu thị điện máy", "source": "https://www.dienmayxanh.com/dien-may-so-83-duong-tran-duy-hung-phuong-yen-hoa-thanh-pho-ha-noi-viet-nam-id-10776", "query": "83 Trần Duy Hưng, phường Yên Hòa, Hà Nội"}, {"category": "Viễn thông", "name": "MobiFone", "address": "70 Trung Hòa, phường Yên Hòa, Hà Nội", "description": "Điểm giao dịch nhà mạng.", "source": "https://www.mobifone.vn/ho-tro-khach-hang/vi-tri-cua-hang", "query": "70 Trung Hòa, phường Yên Hòa, Hà Nội"}, {"category": "Viễn thông", "name": "VNPT – Điểm giao dịch Trung Kính", "address": "138 Trung Kính, phường Yên Hòa, Hà Nội", "description": "Điểm giao dịch nhà mạng.", "source": "https://hanoi.vnpt.com.vn/hoat-dong/tin-tuc/202604/48-cua-hang-giao-dich-vnpt-ha-noi-mo-cua-xuyen-le-304-15-phuc-vu-lien-tuc-khong-nghi-trua-60c0ad8/", "query": "138 Trung Kính, phường Yên Hòa, Hà Nội"}, {"category": "Viễn thông", "name": "Viettel Store", "address": "130 Trần Duy Hưng, phường Yên Hòa, Hà Nội", "description": "Bán SIM và thiết bị. Hỏi trước nếu cần cấp lại SIM.", "source": "https://viettelstore.vn/tin-tuc/uu-dai-mua-kem-phao-hoa-danh-cho-khach-hang-mua-sam-sim-so-dep-tai-viettel-store", "query": "130 Trần Duy Hưng, phường Yên Hòa, Hà Nội"}], "parks": [{"name": "Công viên Yên Hòa", "address": "Ngõ 46 phố Trần Kim Xuyến, phường Yên Hòa, Hà Nội", "description": "Khu vui chơi trẻ em và tập thể dục, gần phố Hạ Yên Quyết.", "source": "https://www.greensm.com/vn-vi/news/cong-vien-yen-hoa-ha-noi"}, {"name": "Vườn hoa Trung Yên", "address": "Khu đô thị Trung Yên, phường Yên Hòa, Hà Nội", "description": "Vị trí tìm theo tên và khu đô thị. Vui lòng kiểm tra ghim trước khi đi.", "source": "https://dauthau.asia/devprojects/Cai-tao-via-he-xung-quanh-truong-THCS-Trung-Hoa-TH-Trung-Hoa-MN-Trang-Do-vuon-hoa-Trung-Yen-he-pho-Tham-Tam-doan-tu-pho-Trung-Kinh-den-pho-Xuan-Quynh-he-pho-Hoc-Phi-tu-duong-Trung-Yen-8-den-pho-Xuan-Quynh-va-via-he-quanh-cac-o-dat-1C-1D-1E-1G-3A-3B-Khu-do-2742139.html"}]};
function render(){if(!document.getElementById('yhLayout')){
const st=document.createElement('style');st.id='yhLayout';st.textContent='@media(min-width:621px){#view .yhLocal .tile:last-child:nth-child(odd){grid-column:1/-1}}@media(min-width:621px){#view .yhLocal{grid-template-columns:repeat(2,minmax(0,1fr))!important}}#view #tiles{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:1fr;gap:10px}#view #tiles .tile{min-width:0;height:auto;justify-content:flex-start;padding:16px 8px}#view #tiles .label{line-height:1.35;text-wrap:balance}#view #tiles .sub{line-height:1.35;text-wrap:balance}@media(min-width:860px){#view #tiles{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:14px}#view #tiles .tile{padding:20px 10px}}.yhReturnBar,.yhGrades{display:flex;align-items:center;flex-wrap:wrap;gap:7px;margin:14px 0}.yhReturnBar{justify-content:space-between}.yhReturnBar a,.yhGrades button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;border:1px solid #cce3e1;background:white;color:#08655f;font:650 14px system-ui;padding:0 11px;border-radius:13px;text-decoration:none;cursor:pointer}.yhReturnBar a:first-child{background:#dbf3ed;border-color:transparent}.yhGrades button[aria-pressed=true]{background:#08675e;color:white}.yhGrades button{border-radius:24px}.yhReturnBar+.pagehead{margin-top:6px}#mapArea{scroll-margin-top:90px}@media(max-width:620px){#view .yhLocal{grid-template-columns:1fr!important}#view .yhLocal .tile{display:grid;grid-template-columns:54px 1fr;text-align:left;min-height:0;gap:4px 12px;padding:15px}#view .yhLocal .iconbox{grid-row:1/3}#view .yhLocal .label,#view .yhLocal .sub{text-align:left;margin:0}}';document.head.append(st)}let k=location.hash.slice(1)||'home';const g=k.startsWith('guide/')?D.learning.find(x=>x.id===k.slice(6)):null;if(!byId(k)&&!['home','maps','shops'].includes(k)&&!k.startsWith('shop/')&&!g)k='home';chosen=0;const v=$('#view');navigation(k);if(g){v.innerHTML=guide(g)}else if(k==='home'){v.innerHTML=home();$('#homeSearch').oninput=e=>{let rows=(e.target.value.trim()?sections:yhMenu).filter(s=>match(s.slice(1,3).join(' '),e.target.value));const q=e.target.value.trim();$('#tiles').innerHTML=rows.length?rows.map(tile).join(''):'<p class="empty">Không tìm thấy tiện ích phù hợp.</p>';const hits=q?YHSync.groups.filter(key=>!['policy','business'].includes(key)).flatMap(key=>filterList(D[key],q).map(x=>({key,x}))).slice(0,15):[];$('#homeResults').innerHTML=q?`<div class="card"><h3>Kết quả nội dung</h3>${hits.map(({key,x})=>`<p><a href="#${key==='learning'?'guide/'+esc(x.id):key}">${esc(x.title||x.name)}</a> <span class="small">· ${esc(byId(key)[1])}</span></p>`).join('')||'<p>Không tìm thấy nội dung.</p>'}</div>`:''}}else if(['local','policy','shops'].includes(k)||k.startsWith('shop/')){yhPublic(v,k)}else if(k==='maps'){v.innerHTML=head('maps','Chọn loại địa điểm bạn muốn tìm.')+`<div class="tiles">${['support','heritage','shopping','schools','health','parks','bvt'].map(x=>tile(byId(x))).join('')}</div>`}else if(k==='bvt'){const yhBVT=yhLocations.bvt;v.innerHTML=mapsPage(k);const q=$('#listSearch'),bar=document.createElement('div');bar.className='yhGrades';q.placeholder='Nhà cung cấp, tên phố hoặc số nhà…';let selected='Tất cả';q.oninput=()=>{chosen=0;for(const b of bar.children)b.setAttribute('aria-pressed',String(selected===b.textContent));drawMap(k,yhBVT.filter(x=>(selected==='Tất cả'||selected===x.category)&&norm(q.value.trim()).split(/\s+/).every(t=>norm([x.name,x.category,x.address].join(' ')).includes(t))))};for(const t of ['Tất cả','Bưu chính','Viễn thông','Bán lẻ thiết bị']){let b=document.createElement('button');b.textContent=t;b.onclick=()=>{selected=t;q.oninput()};bar.append(b)}$('#mapArea').before(bar);q.oninput()}else if(k==='parks'){const yhParks=yhLocations.parks;v.innerHTML=mapsPage(k);const q=$('#listSearch');q.placeholder='Tên công viên, vườn hoa hoặc tên phố…';q.setAttribute('aria-label',q.placeholder);q.oninput=()=>{chosen=0;drawMap(k,filterList(yhParks,q.value.trim()))};q.oninput()}else if(k==='health'){yhClinicList(v,yhLocations.health)}else if(k==='schools'){yhSchoolList(v,yhLocations.schools)}else if(k==='support'){supportPage(v);return}else if(['heritage','shopping'].includes(k)){v.innerHTML=mapsPage(k);drawMap(k,D[k]);$('#listSearch').oninput=e=>{chosen=0;drawMap(k,filterList(D[k],e.target.value))}}else if(k==='contact'){v.innerHTML=contact()}else if(k==='learning'){v.innerHTML=learning();v.querySelector('#yhExam').insertAdjacentHTML('afterbegin','<a href="./luyen-tap.html?v=2" style="display:block;background:#07695f;color:white;padding:16px 20px;border-radius:16px;margin:14px 0;text-decoration:none"><strong>Thi thử đánh giá năng lực số →</strong><br><span style="font-size:14px">Chọn từ 10 đến 60 câu · Xem kết quả và giải thích</span></a>');const draw=q=>{$('#list').innerHTML=filterList(D.learning,q).map(x=>`<a style="display:block;padding:14px 2px;border-bottom:1px solid #daeae8;color:#006a60" href="#guide/${esc(x.id)}">${esc(x.title)} →</a>`).join('')||'<p class="empty">Không tìm thấy học liệu.</p>'};draw('');$('#listSearch').oninput=e=>draw(e.target.value)}else if(k==='dvc'){v.innerHTML=head(k,'Truy cập hệ thống dịch vụ công quốc gia.')+ext(D.dvc,'Mở Cổng Dịch vụ công Quốc gia','primary')}else{const desc={news:'Tối đa 10 tin mới nhất từ Trang thông tin điện tử phường Yên Hòa.',business:'Thông tin và đường dẫn hỗ trợ hộ kinh doanh, doanh nghiệp.',policy:'Tra cứu thông tin và văn bản từ các nguồn chính thức.'};v.innerHTML=head(k,desc[k])+(k==='news'?newsUpdated():'')/*YH_FILES_START*/+(k==='business'?"<section id=\"yhkd\"><style>\n#yhkd{color:#153946;font:16px/1.45 system-ui;margin:18px auto 28px}#yhkd h2{font-size:22px;color:white;background:linear-gradient(100deg,#09596e,#087d71);padding:20px 16px;border-radius:18px;margin:0}\n#yhkd h3{font-size:16px;color:#075f56;margin:21px 0 9px}\n#yhkd a,#yhkd summary{font:650 16px/1.4 system-ui;color:#163c49;display:flex;align-items:center;gap:12px;padding:14px 12px;background:white;border:1px solid #dce9e9;border-radius:16px;cursor:pointer;text-decoration:none;margin-bottom:8px}\n#yhkd a:after,#yhkd summary:after{content:'↗';margin-left:auto;color:#087267;font-size:20px}\n#yhkd summary:after{content:'＋'}#yhkd details[open] summary:after{content:'−'}\n#yhkd a:hover,#yhkd summary:hover{background:#eaf8f4}\n#yhkd i{background:#e3f5ef;padding:8px;border-radius:12px;color:#066e65;display:flex}\n#yhkd small{display:block;font:400 13px/1.4 system-ui;color:#526977;margin-top:3px}\n#yhkd p{margin:10px 14px 18px}#yhkd summary::-webkit-details-marker{display:none}\n#yhkd button{cursor:pointer;border:none;font:600 16px/1.4 system-ui;color:#075e59;background:#e3f5ef;padding:13px;border-radius:14px;text-align:left;margin:0}\n#yhkd .wide{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px}\n#yhkd dialog{box-sizing:border-box;position:fixed;inset:0;width:min(540px,100%);max-width:100%;max-height:95dvh;margin:auto;border:0;border-radius:22px;background:#f2f7f8;padding:16px;color:#163c49;overflow:auto;overscroll-behavior:contain}\n#yhkd dialog::backdrop{background:#0a303bc4}\n#yhkd dialog h2{font-size:20px;margin:12px 0}\n#yhkd .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}\n#yhkd .grid a{display:block;margin:0;padding:13px;font-size:15px}\n#yhkd .grid a:after{display:none}#yhkd .grid span{display:block;font-size:23px;margin-bottom:5px}\n#yhkd input{box-sizing:border-box;width:100%;padding:12px;border:1px solid #a9c6c8;border-radius:12px;font:16px system-ui;margin:6px 0 14px}\n#yhkd ol{padding-left:30px}#yhkd li{margin-bottom:9px;padding-right:10px}\n#yhkd .info{font-size:14px;color:#496572;margin:10px 0}\n#yhkd details{margin-bottom:10px}#yhkd summary{list-style:none}\n#yhkd .files{background:#e6f6f1;border-color:#bee1d6}\n@media(max-width:550px){#yhkd dialog{height:100dvh;max-height:100dvh;border-radius:0}}\n#yhkd .quick{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0 14px}#yhkd .quick>button{display:flex;align-items:center;flex-direction:column;gap:9px;text-align:center;background:#e1f4ef;padding:15px 3px;font-size:14px}#yhkd .quick>button:nth-of-type(2){background:#e5edfd;color:#245493}#yhkd .quick>button:nth-of-type(3){background:#fff0d9;color:#854814}#yhkd .quick svg{width:29px;height:29px}#yhkd textarea{width:100%;box-sizing:border-box;border:1px solid #afcbcd;border-radius:12px;padding:12px;font:16px system-ui;margin:8px 0}#yhkd canvas{width:100%;margin-top:12px;border-radius:12px}#yhkd output{display:block;padding:12px 0;color:#965009}#yhkd button.save{background:#056e62;color:white}#yhkd .actions27{display:flex;flex-wrap:wrap;gap:8px}#yhkd button:hover{filter:brightness(.95)}#yhkd .quick dialog{text-align:left}</style><h2>Hôm nay bạn cần hỗ trợ gì?</h2><h3>Đăng ký và thuế</h3><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://dichvucong.gov.vn/tim-kiem-thu-tuc-hanh-chinh?formalityId=019d2bfb-d76d-737f-81b9-69258b07240b&amp;province=019bad30-cd82-76ed-b1cc-14070f806e01&amp;ministry=&amp;ward=019bad30-cd82-76ed-b1cc-4feb3f687c30&amp;searchType=PROVINCE&amp;commune=WARD&amp;provinceCode=01&amp;wardCode=00175\"><i><svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 10l2-7h14l2 7H3zm2 0v11h14V10m-9 11v-7h4v7\"/></svg></i><span>Đăng ký thành lập hộ kinh doanh<small>UBND phường Yên Hòa · Cổng Dịch vụ công Quốc gia</small></span></a><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://dangkykinhdoanh.gov.vn/vn/Pages/Huongdandangkydoanhnghiep.aspx\"><i><svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 21V3h12v18M16 9h4v12H2M8 7h4M8 11h4M8 15h4\"/></svg></i><span>Chuyển hộ kinh doanh thành doanh nghiệp<small>Tra hồ sơ theo loại hình doanh nghiệp</small></span></a><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://dichvucong.gdt.gov.vn/\"><i><svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 9l9-6 9 6H3zm3 3v6m6-6v6m6-6v6M3 21h18\"/></svg></i><span>Kê khai và nộp thuế<small>Dịch vụ công Thuế</small></span></a><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://hoadondientu.gdt.gov.vn/\"><i><svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3h14v18l-4-2-3 2-3-2-4 2zM9 8h6m-6 5h4\"/></svg></i><span>Tra cứu hóa đơn điện tử<small>Cổng hóa đơn điện tử của Cục Thuế</small></span></a><h3>Kinh doanh trên môi trường số</h3><div class=\"quick\"><button type=\"button\" onclick=\"this.nextElementSibling.showModal()\"><svg viewBox=\"0 0 24 24\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM13 13h4v4h4v4m-8 0v-4m8-4v1\"/></svg>Tạo mã QR</button><dialog aria-label=\"Tạo mã QR\" data-mode=\"qr\" oninput=\"this.querySelector('canvas').hidden=true;this.querySelector('output').textContent=''\"><button onclick=\"this.closest('dialog').close()\">← Quay lại</button><h2>Tạo mã QR</h2><p class=\"info\">Dán liên kết thực đơn, gian hàng hoặc vị trí Google Maps. Kiểm tra quyền xem trước khi in.</p><label>Tên cơ sở<input autocomplete=\"off\" name=\"name\" maxlength=\"480\" placeholder=\"Nhập tên cửa hàng\"></label><label>Liên kết công khai<input autocomplete=\"off\" name=\"url\" maxlength=\"480\" placeholder=\"https://…\"></label><div class=\"actions27\"><button onclick=\"window.yhMake(this)\">Xem trước</button><button class=\"save\" onclick=\"window.yhMake(this,true)\">Lưu ảnh PNG</button></div><output role=\"status\"></output><canvas hidden></canvas><p class=\"info\">Thông tin chỉ được xử lý trên thiết bị. Ảnh không tự đăng lên ứng dụng.</p></dialog><button type=\"button\" onclick=\"this.nextElementSibling.showModal()\"><svg viewBox=\"0 0 24 24\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M2 5h20v14H2zM5 15q3-5 6 0m-1-5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 10h5m-5 4h4\"/></svg>Danh thiếp</button><dialog aria-label=\"Danh thiếp\" data-mode=\"card\" oninput=\"this.querySelector('canvas').hidden=true;this.querySelector('output').textContent=''\"><button onclick=\"this.closest('dialog').close()\">← Quay lại</button><h2>Danh thiếp</h2><p class=\"info\">Chỉ nhập thông tin bạn muốn chia sẻ với khách hàng.</p><label>Tên cơ sở<input autocomplete=\"off\" name=\"name\" maxlength=\"480\" placeholder=\"Nhập tên cửa hàng\"></label><label>Sản phẩm, dịch vụ<input autocomplete=\"off\" name=\"service\" maxlength=\"480\" placeholder=\"Ví dụ: May đo\"></label><label>Điện thoại kinh doanh<input autocomplete=\"off\" name=\"phone\" maxlength=\"480\" placeholder=\"Số liên hệ công khai\"></label><label>Địa chỉ<input autocomplete=\"off\" name=\"address\" maxlength=\"480\" placeholder=\"Tên phố, phường\"></label><label>Giờ mở cửa<input autocomplete=\"off\" name=\"hours\" maxlength=\"480\" placeholder=\"Ví dụ: 8h – 20h\"></label><div class=\"actions27\"><button onclick=\"window.yhMake(this)\">Xem trước</button><button class=\"save\" onclick=\"window.yhMake(this,true)\">Lưu ảnh PNG</button></div><output role=\"status\"></output><canvas hidden></canvas><p class=\"info\">Thông tin chỉ được xử lý trên thiết bị. Ảnh không tự đăng lên ứng dụng.</p></dialog><button type=\"button\" onclick=\"this.nextElementSibling.showModal()\"><svg viewBox=\"0 0 24 24\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"M5 3h14v18H5zM8 8h8M8 12h8M8 16h5\"/></svg>Bảng giá</button><dialog aria-label=\"Bảng giá\" data-mode=\"price\" oninput=\"this.querySelector('canvas').hidden=true;this.querySelector('output').textContent=''\"><button onclick=\"this.closest('dialog').close()\">← Quay lại</button><h2>Bảng giá</h2><p class=\"info\">Dùng dấu | để ngăn tên và giá. Có thể nhập tối đa 12 dòng.</p><label>Tên cơ sở<input autocomplete=\"off\" name=\"name\" maxlength=\"480\" placeholder=\"Nhập tên cửa hàng\"></label><label>Mỗi dòng một món hoặc dịch vụ<textarea name=\"prices\" rows=\"5\" placeholder=\"Cà phê | 25.000 đ&#10;Trà sen | 30.000 đ\"></textarea></label><div class=\"actions27\"><button onclick=\"window.yhMake(this)\">Xem trước</button><button class=\"save\" onclick=\"window.yhMake(this,true)\">Lưu ảnh PNG</button></div><output role=\"status\"></output><canvas hidden></canvas><p class=\"info\">Thông tin chỉ được xử lý trên thiết bị. Ảnh không tự đăng lên ứng dụng.</p></dialog></div><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://support.google.com/business/answer/2911778?hl=vi\"><i><svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22S4 15 4 10a8 8 0 1 1 16 0c0 5-8 12-8 12ZM15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0\"/></svg></i><span>Đưa cửa hàng lên Google Maps<small>Thêm địa điểm hoặc nhận quyền quản lý</small></span></a><details><summary>Hướng dẫn mở gian hàng trực tuyến trên sàn thương mại điện tử</summary>\n<ol><li><strong>Chọn sàn.</strong> Mở trang dành cho nhà bán hàng bên dưới. Chọn đăng ký và xác thực số điện thoại hoặc email của bạn.</li>\n<li><strong>Chọn loại người bán.</strong> Chọn cá nhân, hộ kinh doanh hoặc doanh nghiệp theo lựa chọn của sàn và tư cách thực tế. Đọc điều kiện, phí và quy định về mặt hàng.</li>\n<li><strong>Xác minh thông tin.</strong> Chuẩn bị giấy tờ theo yêu cầu trên sàn. Chỉ tải lên trang chính thức của sàn. Không gửi giấy tờ hay mã OTP qua tin nhắn cho người hỗ trợ.</li>\n<li><strong>Thiết lập gian hàng.</strong> Điền tên, địa chỉ lấy và trả hàng, tài khoản nhận tiền. Gửi xét duyệt theo hướng dẫn.</li>\n<li><strong>Đăng sản phẩm đầu tiên.</strong> Chọn ngành hàng, thêm ảnh thật, nguồn gốc, giá, tồn kho và thông tin vận chuyển. Kiểm tra giấy tờ riêng của ngành hàng trước khi đăng.</li>\n<li><strong>Kiểm tra gian hàng.</strong> Khi được duyệt, xem thử như người mua và kiểm tra giá, phí giao hàng, chính sách đổi trả.</li></ol>\n<p class=\"info\">Hai sàn tham khảo. Thứ tự thao tác có thể khác nhau.</p>\n<a href=\"https://sellercenter.lazada.vn/\" target=\"_blank\" rel=\"noopener noreferrer\">Lazada • Trung tâm bán hàng</a>\n<a href=\"https://seller-vn.tiktok.com/account/register?channel=global_portal\" target=\"_blank\" rel=\"noopener noreferrer\">TikTok Shop • Đăng ký bán hàng</a></details>\n<h3>An toàn thực phẩm</h3><a href='./an-toan-thuc-pham.html'><span>Sổ tay An toàn thực phẩm<small>Ký cam kết, xin cấp giấy và tự công bố sản phẩm</small></span></a><h3>Chương trình hỗ trợ</h3><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.hotrodoanhnghiep.hanoi.gov.vn/\"><i><svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 9l10-6 10 6-10 6zM6 12v6q6 4 12 0v-6M22 9v8\"/></svg></i><span>Tìm lớp tập huấn và chính sách hỗ trợ<small>Cổng hỗ trợ doanh nghiệp Hà Nội</small></span></a><h3>Gian hàng số</h3><a href='#shops'><span>Gian hàng số Yên Hòa<small>Giới thiệu sản phẩm, dịch vụ và chia sẻ mã QR</small></span></a></section>" : '')/*YH_FILES_END*/+searchBox('listSearch','Tìm nội dung…')+`<div id="list" class="${k==='news'?'news-feed':''}"></div>`+ (k==='news'?`<div class="card">${ext(D.portal,'Xem tin mới nhất','primary')}</div>`:'');const draw=q=>{const rows=filterList(D[k],q).filter(x=>k!=='business'||!['Đăng ký kinh doanh và thủ tục hành chính','Thông tin hỗ trợ hộ kinh doanh và doanh nghiệp','Nâng cao kỹ năng kinh doanh số'].includes(x.title.trim()));if(k==='business'&&!q){v.querySelector('#listSearch').closest('label').hidden=!rows.length;if(!rows.length){$('#list').innerHTML='';return}}$('#list').innerHTML=k==='news'?newsFeed(rows,!q.trim()):rows.map(card).join('')||'<p class="empty">Không tìm thấy nội dung.</p>'};draw('');$('#listSearch').oninput=e=>draw(e.target.value)}window.scrollTo(0,0)}
window.addEventListener('hashchange',render);render();let installPrompt;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});$('#install').onclick=async()=>{if(installPrompt){const p=installPrompt;installPrompt=null;await p.prompt()}else if($('#installDialog').showModal){$('#installDialog').showModal()}else{alert('Mở menu trình duyệt → Thêm vào màn hình chính.')}};window.addEventListener('appinstalled',()=>{$('#install').hidden=true});if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)$('#install').hidden=true;function network(){$('#offline').hidden=navigator.onLine}window.addEventListener('online',network);window.addEventListener('offline',network);network();if('serviceWorker'in navigator&&['https:','http:'].includes(location.protocol))navigator.serviceWorker.register('./sw.js').catch(console.warn);

// Cập nhật nguồn công khai và dùng bản tải thành công gần nhất nếu mất mạng.
let busy=false;const cfg=window.YH_CONFIG||{};const status=$('#syncStatus');
const stamp=at=>{const d=new Date(at);return Number.isNaN(+d)?'':d.toLocaleString('vi-VN')};
function apply(data){Object.assign(D,selectServicePoint(data));render()}
async function refreshContent(){if(busy)return;if(!cfg.csvUrl){status.textContent='Dữ liệu khởi tạo · Chưa kết nối Google Sheets';return}busy=true;$('#refreshData').disabled=true;status.textContent='Đang đồng bộ nội dung…';try{const csv=await YHSync.fetchCSV(cfg.csvUrl);const next=selectServicePoint(YHSync.decode(csv,BASE));const at=YHSync.writeCache(cfg.csvUrl,csv);if(JSON.stringify(next)!==JSON.stringify(D))apply(next);status.textContent='Đã tải dữ liệu · '+stamp(at)}catch(e){const saved=YHSync.readCache(cfg.csvUrl,BASE);if(saved){selectServicePoint(saved.data);if(JSON.stringify(saved.data)!==JSON.stringify(D))apply(saved.data);status.textContent='Dùng bản đã lưu · '+stamp(saved.at)}else{apply(BASE);status.textContent='Chưa tải được nguồn · Dùng dữ liệu khởi tạo'}console.warn('Đồng bộ:',e.message)}finally{busy=false;$('#refreshData').disabled=false}}
$('#refreshData').onclick=refreshContent;const saved=cfg.csvUrl&&YHSync.readCache(cfg.csvUrl,BASE);if(saved)apply(saved.data);refreshContent();window.addEventListener('online',refreshContent);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshContent()});setInterval(()=>{if(!document.hidden&&navigator.onLine)refreshContent()},300000);

// Yên Hòa số • Hiển thị số lượt mở, dùng chung cho các thiết bị.
;(() => {
 'use strict';
 const endpoint='https://script.google.com/macros/s/AKfycby8rFNYHxT_Kr7KGlJS6O0xLYrfYWkarfIGZNOPYNqhtPRXkNzeL5J8dC8uNkdxej84KQ/exec';
 const baseline=3000;
 const footer=document.querySelector('footer.foot')||document.querySelector('footer');
 if(!footer||document.getElementById('yh-visits'))return;
 const panel=document.createElement('div');panel.id='yh-visits';
 panel.innerHTML='<div class="yh-counter-line"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.2"/></svg><span>Tổng lượt truy cập</span><strong aria-live="polite">—</strong></div>';
 const style=document.createElement('style');
 style.textContent='#yh-visits{margin:12px auto 0;font:14px/1.5 system-ui,sans-serif;color:#244e5b;text-align:center;max-width:410px;overflow-wrap:anywhere}#yh-visits .yh-counter-line{display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;line-height:1.35;font-weight:600}#yh-visits svg{color:#09796e}#yh-visits strong{color:#07685e;font-size:21px;letter-spacing:.015em;font-weight:780;font-variant-numeric:tabular-nums}#yh-visits small{display:block;color:#4c6671;font-size:12px;line-height:1.5;margin-top:4px}';
 document.head.append(style);footer.append(panel);
 const value=panel.querySelector('strong');
 const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
 
 const key='yh-session-v1:'+endpoint,cacheKey='yh-total-v1:'+endpoint;
 let stamp=0,latest=null,busy=false,lastRead=0;
 const valid=n=>Number.isSafeInteger(n)&&n>=0&&Number.isSafeInteger(n+baseline);
 try{
  stamp=Number(sessionStorage.getItem(key))||0;
  const old=localStorage.getItem(cacheKey);
  if(old!==null&&valid(Number(old)))latest=Number(old);
 }catch{}
 function show(n,status=''){
  value.textContent=n===null?'—':fmt(baseline+n);
  
 }
 show(latest,'Đang cập nhật');
 async function request(increment){
  const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),16000);
  try{
   const opt={method:increment?'POST':'GET',credentials:'omit',cache:'no-store',redirect:'follow',referrerPolicy:'no-referrer',signal:ac.signal};
   if(increment){opt.headers={'Content-Type':'text/plain;charset=UTF-8'};opt.body='yenhoa-open-v1';opt.keepalive=true;}
   const r=await fetch(endpoint,opt);
   if(!r.ok)throw Error('network');
   const data=await r.json();
   if(data.app!=='yenhoa-counter-v1'||data.ok!==true||!valid(data.visits))throw Error('data');
   return data.visits;
  } finally{clearTimeout(timer);}
 }
 async function update(){
  if(document.hidden||busy)return;
  if(navigator.onLine===false){show(latest,latest===null?'Ngoại tuyến':'Bản đã lưu');return;}
  const now=Date.now();
  let increment=!stamp||now-stamp>=1800000||stamp>now;
  stamp=now;
  try{sessionStorage.setItem(key,String(stamp));}catch{}
  if(!increment&&lastRead&&now-lastRead<60000)return;
  busy=true;
  try{
   let n;
   try{n=await request(increment);}
   catch(err){
    // Không gửi lại thao tác tăng khi mất phản hồi vì máy chủ có thể đã ghi thành công.
    if(!increment)throw err;
    n=await request(false);
   }
   latest=n;lastRead=Date.now();
   try{localStorage.setItem(cacheKey,String(n));}catch{}
   show(n);
  }catch{show(latest,latest===null?'Chưa tải được số lượt':'Bản đã lưu');}
  finally{busy=false;}
 }
 const active=()=>{if(document.hidden)return;const now=Date.now();if(!stamp||now-stamp>=1800000||now<stamp){update();return;}
 if(now-stamp>1000){stamp=now;try{sessionStorage.setItem(key,String(stamp));}catch{}}};
 document.addEventListener('visibilitychange',update);
 document.addEventListener('click',active,true);
 document.addEventListener('keydown',active,true);
 window.addEventListener('hashchange',active);
 window.addEventListener('online',update);
 window.addEventListener('pageshow',e=>{if(e.persisted)update()});
 update();
})();
/*YH27_LOCAL*/
;(()=>{if(window.yhMake)return;
const factories={'./QR8bitByte':function(module,require){
var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;

},'./QRBitBuffer':function(module,require){
function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;

},'./QRErrorCorrectLevel':function(module,require){
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


},'./QRMaskPattern':function(module,require){
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

},'./QRMath':function(module,require){
var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;

},'./QRMode':function(module,require){
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

},'./QRPolynomial':function(module,require){
var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;

},'./QRRSBlock':function(module,require){
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;

},'./QRUtil':function(module,require){
var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;

},'./index':function(module,require){
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;

}};
const cache={};
function require(k){if(!cache[k]){const m={exports:{}};cache[k]=m;factories[k](m,require)}return cache[k].exports}
const QR=require('./index');
window.yhMake=(el,save=false)=>{
const root=el.closest('dialog'),get=k=>root.querySelector('[name="'+k+'"]').value.trim(),mode=root.dataset.mode,canvas=root.querySelector('canvas'),note=root.querySelector('output'),ctx=canvas.getContext('2d');
note.textContent='';canvas.hidden=true;
try{
let name=get('name'),lines=[],qr;
if(!name)throw Error('Nhập tên cơ sở trước khi tạo ảnh.');
if(mode==='qr'){
let link=get('url');if(!/^https:\/\//i.test(link))throw Error('Dán liên kết bắt đầu bằng https://');
let url=new URL(link);if(url.username||url.password||url.href.length>450||/[^\x21-\x7e]/.test(url.href))throw Error('Hãy dùng đường dẫn công khai ngắn hơn, tối đa 450 ký tự.');
qr=new QR(-1,0);qr.addData(url.href);qr.make();lines=[url.hostname];
}else if(mode==='card'){
lines=['service','phone','address','hours'].map(get).filter(Boolean);if(!lines.length)throw Error('Hãy nhập thêm thông tin liên hệ hoặc dịch vụ.');
}else{
lines=get('prices').split(/\n/).map(x=>x.trim()).filter(Boolean);
if(!lines.length||lines.length>12||lines.some(x=>x.split('|').length!==2||x.split('|').some(y=>!y.trim())))throw Error('Nhập từ 1 đến 12 dòng theo mẫu Cà phê | 25.000 đ');
}
canvas.width=1080;canvas.height=qr?1210:Math.max(620,350+lines.length*88);
const w=1080,h=canvas.height;
ctx.fillStyle='#f3faf7';ctx.fillRect(0,0,w,h);ctx.fillStyle='#075965';ctx.fillRect(0,0,w,230);
function line(txt,x,y,max,size,color,align='left'){ctx.font='bold '+size+'px Arial';while(ctx.measureText(txt).width>max&&size>28)ctx.font='bold '+(--size)+'px Arial';if(ctx.measureText(txt).width>max)throw Error('Dòng quá dài. Hãy viết ngắn hơn để ảnh dễ đọc.');ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(txt,x,y)}
line({qr:'QUÉT MÃ ĐỂ XEM',card:'THÔNG TIN LIÊN HỆ',price:'BẢNG GIÁ'}[mode],60,78,950,32,'#abe9cd');line(name,60,171,960,64,'white');
if(qr){
let n=qr.getModuleCount(),unit=Math.floor(840/(n+8)),start=Math.floor((1080-unit*n)/2);
ctx.fillStyle='white';ctx.fillRect(120,262,840,840);ctx.fillStyle='#071e27';
for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(qr.isDark(i,j))ctx.fillRect(start+j*unit,start+142+i*unit,unit,unit);
line(lines[0],540,1160,940,36,'#065a59','center');
}else lines.forEach((l,i)=>{let [a,b]=l.split('|'),y=326+i*88;line(mode==='price'?a.trim():l,60,y,mode==='price'?615:960,43,'#163b48');if(mode==='price')line(b.trim(),1020,y,315,42,'#087662','right');ctx.fillStyle='#d2e4e0';ctx.fillRect(60,y+30,960,2)});
canvas.hidden=false;note.textContent=qr?'Hãy dùng điện thoại khác quét thử trước khi in.':'Kiểm tra lại nội dung trước khi chia sẻ.';
if(save){let a=document.createElement('a');a.href=canvas.toDataURL();a.download={qr:'Ma_QR',price:'Bang_gia',card:'Danh_thiep'}[mode]+'.png';a.click()}
}catch(e){note.textContent=e instanceof TypeError?'Vui lòng kiểm tra lại đường dẫn.':e.message}
}
})();

/* QRCode bundled from qrcode-terminal.

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

==============================================================
This product also include the following software:
==============================================================

 QRCode for JavaScript

 Copyright (c) 2009 Kazuhiko Arase

 URL: http://www.d-project.com/

 Licensed under the MIT license:
   http://www.opensource.org/licenses/mit-license.php

 The word "QR Code" is registered trademark of 
 DENSO WAVE INCORPORATED
   http://www.denso-wave.com/qrcode/faqpatent-e.html

Located in ./vendor/QRCode
- project has been modified to work in Node and some refactoring was done for code cleanup

*/
/* Copyright (c) 2009 Kazuhiko Arase
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. */
/*YH27_LOCAL*/
;(()=>{const host=document.createElement('div');host.id='yhWeather';
host.style.cssText='position:absolute;inset:30% 0 24%;z-index:3;pointer-events:none;color:white';
const root=host.attachShadow({mode:'open'});root.innerHTML="<style>*{box-sizing:border-box}body{margin:0;background:#dceae9;color:#173a45;font:15px Arial,sans-serif}button{font:inherit;color:inherit;cursor:pointer;border:0;background:none}main{display:flex;gap:26px;justify-content:center;padding:25px}article{width:392px;height:820px;overflow:auto;scrollbar-width:none;background:#f2f8f7;border-radius:28px;box-shadow:0 14px 44px #103a4826;position:relative}header,aside,nav,.bar,.wx,.line{display:flex;align-items:center;justify-content:space-between}header{background:linear-gradient(110deg,#13586c,#087e75);color:white;padding:16px;font-size:19px;font-weight:bold;gap:10px}small{display:block;font-size:10px;letter-spacing:1px;margin-bottom:3px}header b{border:1px solid #fff6;border-radius:11px;padding:10px;font-size:14px}header span{margin-left:auto;font-size:12px;font-weight:400}section{padding:14px}.hero{height:195px;background-size:cover;background-position:center;border-radius:21px;color:white;padding:16px;display:flex;flex-direction:column;justify-content:space-between;text-shadow:0 1px 5px #00191c}.bar{align-items:flex-start;font-size:12px}.time{font-size:40px;letter-spacing:-2px;margin-bottom:2px}.bar button{background:#092f4099;border:1px solid #ffffff60;border-radius:16px;padding:8px 11px;backdrop-filter:blur(6px);font-size:13px}.bar strong{display:flex;align-items:center;font-size:21px;gap:5px;margin-bottom:4px}aside{font-size:13px;font-weight:bold}aside button{font-size:24px;padding:4px 8px}h2{font-size:17px;margin:18px 0 11px}.tiles,.metrics{display:grid;grid-template-columns:1fr 1fr;gap:9px}.tiles div{background:white;border-radius:16px;box-shadow:0 2px 8px #13383709;border:1px solid #e2eeeb;text-align:center;display:grid;place-items:center;align-content:center;gap:7px;font-size:13px;font-weight:bold;height:86px}i{display:grid;place-items:center;border-radius:12px;width:38px;height:38px;background:color-mix(in srgb,currentColor 10%,white)}nav{background:white;padding:11px 20px;font-size:12px;border-top:1px solid #dce8e7}nav div{display:grid;justify-items:center;gap:5px}nav div:first-child{color:teal;font-weight:bold}#detail{background:linear-gradient(155deg,#104561,#126d84 38%,#148c91 85%);color:white;padding:16px}.wx button{padding:10px 0}.tag{font-size:11px;background:#ffffff20;border-radius:20px;padding:7px 10px}.now{text-align:center;padding:10px 0 18px}.now strong{font-size:56px;font-weight:400;letter-spacing:-3px;display:flex;justify-content:center;align-items:center;gap:10px;margin:6px}.now b{font-size:20px}.panel,.metrics div{background:#05294042;border:1px solid #ffffff25;border-radius:18px;padding:14px}.hours{display:flex;overflow:auto;gap:6px;scrollbar-width:thin;padding-bottom:6px}.hours span{text-align:center;font-size:12px;min-width:55px;padding:9px 0}.hours span:first-child{background:#ffffff23;border-radius:13px}.hours svg{display:block;margin:9px auto}.hours b{font-size:16px}.metrics{margin:12px 0}.metrics div{font-size:13px;color:#def8ff;position:relative}.metrics b{display:block;font-size:20px;color:white;margin-top:6px}.metrics em{position:absolute;right:12px;bottom:16px;font-style:normal;font-size:20px;color:#ffdb80}.line{padding:9px 0;border-bottom:1px solid #ffffff20;font-size:14px}.line span{width:78px}.line i{height:6px;width:28%;background:linear-gradient(90deg,#71e0e8,#ffda72)}p{font-size:12px;line-height:1.6;text-align:center}.panel>strong{display:block;margin-bottom:8px}article:focus{outline:3px solid #39b6aa} @media(max-width:830px){main{padding:0}article{width:100%;max-width:480px;height:100dvh;border-radius:0}#detail,body.show #home{display:none}body.show #detail{display:block}}@media(max-width:360px){.metrics em{display:none}.tiles div{font-size:12px}}footer{text-align:center}footer a{color:white}#reload{background:#ffffff22;padding:12px;border-radius:20px;margin-top:12px}.panel small{margin-top:6px}.now strong{letter-spacing:0}\n:host{font:15px Arial,sans-serif;color:white}\n.bar{align-items:center;justify-content:space-between;display:flex;gap:4px;padding:0 10px;height:100%;background:linear-gradient(90deg,#001e3066,transparent 62%);text-shadow:0 1px 4px #002534;pointer-events:none}\n.time{font-size:clamp(26px,7vw,40px);letter-spacing:-1px}\n.bar button{pointer-events:auto;background:#062b40be;padding:7px 10px}\n.bar strong{font-size:19px}.bar #date{text-transform:capitalize;font-size:12px}\ndialog{width:min(100%,480px);border:0;padding:0;border-radius:22px;background:#104561;max-height:92dvh;overscroll-behavior:contain}\ndialog::backdrop{background:#02232db5}#detail{width:100%;display:block;max-width:none;height:auto;overflow:visible;border-radius:0}\n.wx{position:sticky;top:0;background:#104561;z-index:5;margin:-16px -16px 0;padding:10px 14px}\n@media(max-width:365px){.bar #date{font-size:10px}.bar button{font-size:11px}.bar strong{font-size:16px}.bar{padding:0 6px}}\ndialog{position:fixed;inset:0;margin:0;width:100%;height:100vh;height:100dvh;max-width:none;max-height:none;border-radius:0;overflow:auto;touch-action:auto}dialog::backdrop{background:#104561}#detail{min-height:100%;box-shadow:none;padding:16px max(16px,env(safe-area-inset-right)) calc(20px + env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))}.wx{padding-top:calc(10px + env(safe-area-inset-top));flex-wrap:wrap}#bodyWx,footer{max-width:760px;margin:auto}.hours{touch-action:auto}#back{min-height:44px}</style><div class=bar><div><div class=time></div><span id=date></span></div><button id=openWx>Thời tiết ›</button></div><dialog aria-label=\"Thời tiết Yên Hòa\"><article id=detail><div class=wx><button id=back>← Quay lại</button><span class=tag></span></div><div id=bodyWx></div><footer><button id=reload>↻ Cập nhật</button><p>Dữ liệu mô hình khu vực · Giờ Việt Nam<br>Thời tiết từ <a href=\"https://open-meteo.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Open-Meteo</a> · US AQI từ CAMS qua Open-Meteo<br><a href=\"https://nchmf.gov.vn/\" target=\"_blank\" rel=\"noopener noreferrer\">Bản tin và cảnh báo khí tượng chính thức</a></p></footer></article></dialog>";root.querySelector('dialog').style.pointerEvents='auto';
;const $=s=>root.querySelector(s),tz='Asia/Ho_Chi_Minh',local=()=>new Date(Date.now()+25200000).toISOString(),base='latitude=21.02&longitude=105.80&timezone=Asia%2FHo_Chi_Minh&';
const weather='https://api.open-meteo.com/v1/forecast?'+base+'forecast_days=5&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,is_day,wind_speed_10m,wind_direction_10m,surface_pressure&hourly=temperature_2m,weather_code,is_day,precipitation_probability,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset';
const air='https://air-quality-api.open-meteo.com/v1/air-quality?'+base+'current=us_aqi';
let data,aq,busy=false,last=0,failed=false;
const num=v=>Number.isFinite(v)?Math.round(v):'—',stamp=t=>t.slice(11,16)+' · '+t.slice(8,10)+'/'+t.slice(5,7),age=t=>Date.now()-Date.parse(t+':00+07:00');
function sky(c,d=1){
if(c==null)return ['—','Chưa có dữ liệu'];
return c===0?[d?'☀️':'🌙','Trời quang']:c<=2?[d?'🌤️':'☁️','Có mây']:c===3?['☁️','Nhiều mây']:c<=48?['🌫️','Sương mù']:c<=57?['🌦️','Mưa phùn']:c<=67?['🌧️','Mưa']:c<=77||c===85||c===86?['❄️','Tuyết']:c<=82?['🌦️','Mưa rào']:['⛈️','Mưa dông']}
let shown;function draw(){shown=local().slice(0,16);
let now=local();$('.time').textContent=now.slice(11,16);
$('#date').textContent=new Date().toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long',timeZone:tz});
let c=data?.current,stale=c&&(failed||age(c.time)>1800000);
if(!c||!(Math.abs(age(c.time))<3600000)||data.daily.time[0]!==now.slice(0,10)){
$('#openWx').textContent='Thời tiết ›';$('.tag').textContent=busy?'Đang cập nhật…':'Chưa có dữ liệu mới';$('#bodyWx').innerHTML='<p>'+(busy?'Đang tải dự báo…':'Chưa lấy được dữ liệu mới. Hãy kiểm tra kết nối và thử lại.')+'</p>';return}
let h=data.hourly,d=data.daily,k=h.time.indexOf(now.slice(0,13)+':00'),[ic,label]=sky(c.weather_code,c.is_day),temp=num(c.temperature_2m);
$('.tag').textContent=(stale?'Dữ liệu cũ · ':'Dữ liệu lúc ')+stamp(c.time);
$('#openWx').innerHTML='<strong>'+ic+' '+temp+'°C</strong>'+(stale?'Dữ liệu cũ':label)+' ›';
let pos=$('.hours')?.scrollLeft||0;
$('#bodyWx').innerHTML='<div class=now><b>Yên Hòa, Hà Nội</b><strong>'+ic+' '+temp+'°</strong>'+label+' · Cao '+num(d.temperature_2m_max[0])+'° · Thấp '+num(d.temperature_2m_min[0])+'°</div><div class=panel><strong>Dự báo 24h <small>Vuốt ngang để xem từng giờ →</small></strong><div class=hours>'+h.time.slice(k+1,k+25).map((t,j)=>{let i=k+j+1,[a,b]=sky(h.weather_code[i],h.is_day[i]);return '<span>'+t.slice(11)+'<div title="'+b+'" style="font-size:23px;margin:9px 0">'+a+'</div><b>'+num(h.temperature_2m[i])+'°</b><br>☂ '+num(h.precipitation_probability[i])+'%</span>'}).join('')+'</div></div><div class=metrics>'+[['Mưa giờ tới',num(h.precipitation_probability[k+1])+'%'],['Độ ẩm',num(c.relative_humidity_2m)+'%'],['UV theo giờ',h.uv_index[k]??'—'],['Cảm giác như',num(c.apparent_temperature)+'°C'],['Gió '+(['Bắc','Đông Bắc','Đông','Đông Nam','Nam','Tây Nam','Tây','Tây Bắc'][Math.round(c.wind_direction_10m/45)%8]||''),num(c.wind_speed_10m)+' km/h'],['Áp suất',num(c.surface_pressure)+' hPa'],['Bình minh',d.sunrise[0]?.slice(11)||'—'],['Hoàng hôn',d.sunset[0]?.slice(11)||'—']].map(([l,v])=>'<div>'+l+'<b>'+v+'</b></div>').join('')+'</div><div class=panel>US AQI khu vực · '+(aq&&Math.abs(age(aq.time))<3600000?num(aq.us_aqi)+' · '+stamp(aq.time):'Chưa có dữ liệu')+'</div><h2>Dự báo 5 ngày</h2><div class=panel>'+d.time.slice(0,5).map((t,i)=>'<div class=line><span>'+(i?t.slice(8)+'/'+t.slice(5,7):'Hôm nay')+'</span>'+sky(d.weather_code[i])[0]+' '+num(d.temperature_2m_min[i])+'°<i></i>'+num(d.temperature_2m_max[i])+'°</div>').join('')+'</div>';
$('.hours').scrollLeft=pos}
async function get(url){let ctrl=new AbortController(),id=setTimeout(()=>ctrl.abort(),12000);try{let r=await fetch(url,{signal:ctrl.signal,cache:'no-store',referrerPolicy:'no-referrer'});if(!r.ok)throw Error();return await r.json()}finally{clearTimeout(id)}}
async function refresh(force=false){
if(!host.isConnected||document.hidden||busy)return;
if(Date.now()-last<(force?15000:failed?180000:900000)){if(local().slice(0,16)!==shown)draw();return}
last=Date.now();busy=true;draw();$('#reload').disabled=true;
let q=aq&&age(aq.time)<3600000?aq:get(air).then(x=>x.current).catch(()=>null);
try{let x=await get(weather);if(!Number.isFinite(x.current.temperature_2m)||x.daily.time.length<5||x.hourly.time.length<120||Math.abs(age(x.current.time))>=3600000)throw Error();data=x;failed=false}catch{failed=true}
draw();aq=await q;busy=false;$('#reload').disabled=false;draw()}
$('#reload').onclick=()=>{if(!busy){last=0;refresh(true)}};document.addEventListener('visibilitychange',()=>refresh());window.addEventListener('online',()=>refresh(true));setInterval(()=>refresh(),15000);
const dlg=$('dialog');
for(const ev of ['touchstart','touchend'])dlg.addEventListener(ev,e=>e.stopPropagation(),{passive:true});
$('#openWx').onclick=()=>{dlg.showModal();host.parentElement.style.touchAction='auto';dlg.scrollTop=0;refresh()};
$('#back').onclick=()=>dlg.close();
dlg.addEventListener('close',()=>host.parentElement?.style.removeProperty('touch-action'));function mount(){let photo=document.querySelector('#view .hero .yh-photo');if(photo&&!photo.contains(host)){photo.append(host);draw();refresh()}else if(!photo&&dlg.open)dlg.close()}
new MutationObserver(mount).observe(document.querySelector('#view'),{childList:true,subtree:true});mount();
})();
;(()=>{
 const foot=document.querySelector('footer.foot');
 if(!foot||foot.querySelector('#yhConnect'))return;
 const box=document.createElement('div');box.id='yhConnect';
 box.attachShadow({mode:'open'}).innerHTML="<style>:host{display:block;max-width:390px;margin:0 auto 18px;color:#193b46;font:15px Arial,sans-serif;text-align:center}h3{font-size:15px;display:flex;align-items:center;gap:12px;margin:0 0 16px}h3:before,h3:after{content:\"\";height:1px;background:#d2e3e3;flex:1}a{display:inline-flex;align-items:center;gap:10px;background:white;border:1px solid #d5e5f7;border-radius:32px;padding:10px 16px 10px 11px;text-decoration:none;font-weight:bold;color:#1955a5;box-shadow:0 3px 9px #17364309}a:hover{background:#eaf3ff}svg{display:block}</style><h3>Chạm để kết nối</h3><a href=\"https://www.facebook.com/profile.php?id=61577707957378\" target=\"_blank\" rel=\"noopener noreferrer\"><svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#0866ff\"/><path fill=\"white\" d=\"M14 24v-9h3l.6-3.5H14V9q0-2 2-2h1.8V4Q12 3 11 6q-.7 1-.7 3v2.5H7V15h3.3v9\"/></svg>Facebook phường Yên Hòa <svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M3 13L13 3M4 3H13V12\"/></svg></a>";
 const title=Array.from(foot.childNodes).find(n=>n.nodeType===3&&n.textContent.trim()==='Yên Hòa Số');
 if(title)title.replaceWith(box);else foot.prepend(box);
})();

function yhPublic(v,k){
const groups=['schools','health','heritage','shopping','parks','bvt'],local=k==='local',policy=k==='policy',detail=k.startsWith('shop/');
const home=local?head(k,''):policy?head(k,''):'<div class="yhReturnBar"><a href="'+(detail?'#shops':'#business')+'">← '+(detail?'Gian hàng số':'Hỗ trợ kinh doanh số')+'</a><a href="#home">Trang chủ</a></div><h1>Gian hàng số Yên Hòa</h1>';
v.innerHTML=home+`<div id="yhpub"><style>
#yhpub{font:15px/1.5 system-ui;color:#173d44;margin:12px auto 28px}#yhpub *{box-sizing:border-box}#yhpub .panel{background:linear-gradient(118deg,#085460,#007867);padding:17px;border-radius:18px;color:white}#yhpub .pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(195px,100%),1fr));gap:10px}#yhpub .panel input,#yhpub select,#yhpub textarea{width:100%;min-width:0;background:white;border:1px solid #d5e5e4;border-radius:12px;color:#143945;padding:11px;font:16px system-ui;min-height:45px;margin:5px 0}#yhpub .panel label{font-size:14px;font-weight:600;color:white}#yhpub .bar{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}#yhpub .bar button,#yhpub .go{display:inline-block;background:#e2f3ef;color:#00625b;border-radius:12px;border:0;font-size:14px;font-weight:650;padding:11px 12px;min-height:43px;width:auto;cursor:pointer;text-decoration:none}#yhpub .bar [aria-pressed=true],#yhpub .go.main{background:#00675d;color:white}#yhpub article,#yhpub details{background:white;padding:16px;border:1px solid #d9e6e6;border-radius:17px;margin:10px 0;overflow-wrap:anywhere}#yhpub small,#yhpub .meta{color:#146860;font-size:13px;font-weight:600}#yhpub h3{font-size:18px;margin:7px 0}#yhpub p{margin:7px 0 12px}#yhpub summary{cursor:pointer;font-weight:650}#yhpub .cover{width:100%;max-height:300px;object-fit:cover;border-radius:13px}#yhpub .qr img{display:block;width:190px;max-width:100%;margin:6px auto;image-rendering:pixelated}#yhpub [hidden]{display:none!important}#yhpub #notice{font-size:13px;color:#495f62;margin:9px 0}#yhpub .panel button{background:white;color:#075c56;border-radius:12px;margin-top:8px;width:auto;padding:10px;border:none;font-weight:bold}
</style><div id="notice" role="status">Đang tải dữ liệu…</div><div id="tools"></div><div id="results"></div><div id="more"></div></div>`;
const f=x=>v.querySelector(x),notice=f('#notice'),tools=f('#tools'),res=f('#results'),more=f('#more');
const taxa=['Trung ương','Thành phố','Phường'];
let docs=[],stores=[],scope='',limit=20;
const url=(u,t,main=false)=>safeURL(u)?`<a class="go ${main?'main':''}" target="_blank" rel="noopener noreferrer" href="${esc(safeURL(u))}">${esc(t)} ↗</a>`:'';
const shoplink=x=>'<a class="go main" href="#shop/'+x.id+'">Xem gian hàng →</a>';
const base=local?groups.flatMap(g=>(g==='heritage'||g==='shopping'?D[g]:yhLocations[g]).map(x=>({...x,id:null,kind:byId(g)[1]}))):[];
const words=(s,q)=>norm(q.trim()).split(/\s+/).every(w=>norm(s).includes(w));
const pic=x=>{let id=x.image.match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]{12,})/);return id?'<img class="cover" loading="lazy" alt="" referrerpolicy="no-referrer" onerror="this.remove()" src="https://drive.google.com/thumbnail?id='+id[1]+'&sz=w850">':''};
function showShop(){
const x=stores.find(x=>x.id===k.slice(5));if(!x){res.textContent='Gian hàng chưa có trong danh sách công khai.';return}
const link='https://yenhoaso.github.io/Yen-Hoa-so/#shop/'+x.id,phone=x.tel.replace(/[ .()-]/g,'');
res.innerHTML=`<article>${pic(x)}<small>${esc(x.kind)}</small><h3>${esc(x.name)}</h3><p>${esc(x.description)}</p><b>Địa chỉ</b><p>${esc(x.address)}</p>${x.hours?'<p>Giờ mở cửa · '+esc(x.hours)+'</p>':''}<div class="bar">${url(mapDir(x),'Chỉ đường',true)}${/^\+?\d{8,15}$/.test(phone)?'<a class="go" href="tel:'+phone+'">Gọi '+esc(x.tel)+'</a>':''}${url(x.web,'Trang cửa hàng')}${url(x.image,'Xem ảnh')}</div><small>Thông tin do cơ sở cung cấp.</small></article><article class="qr"><h3>Chia sẻ gian hàng</h3><div id="qpic"></div><div class="bar"><button id="copyShop">Sao chép liên kết</button></div><small id="linkout"></small></article>`;
const qr=yhQR(0,'M');qr.addData(link);qr.make();f('#qpic').innerHTML=qr.createImgTag(6,24);const a=document.createElement('a');a.href=f('#qpic img').src;a.download=x.id+'.gif';a.className='go';a.textContent='Tải mã QR';f('.qr .bar').append(a);
f('#copyShop').onclick=async()=>{try{await navigator.clipboard.writeText(link);f('#linkout').textContent='Đã sao chép liên kết.'}catch{f('#linkout').textContent=link}}
}
if(!detail){
tools.innerHTML=`<div class="panel"><label>${policy?'Tra cứu văn bản công khai':local?'Bạn muốn tìm gì?':'Tìm gian hàng'}<input type="search" id="findY" placeholder="${policy?'Số ký hiệu, trích yếu, người dân được hỗ trợ gì…':'Tên cửa hàng, dịch vụ, địa điểm…'}"></label><div class="pair">${policy?'<label>Năm ban hành<select id="area"><option value="">Tất cả các năm</option></select></label>':'<label>Tên phố<input id="area" type="search" placeholder="Ví dụ: Trung Kính"></label>'}${policy?'<label>Loại văn bản<select id="docType"><option value="">Tất cả loại văn bản</option></select></label>':''}</div>${policy?'<label>Tình trạng hiệu lực<select id="validY"><option value="">Tất cả tình trạng</option><option>Còn hiệu lực</option><option>Hết hiệu lực một phần</option><option>Hết hiệu lực</option><option>Chưa xác minh</option></select></label>':""}<button id="clearY">Xóa bộ lọc</button></div><div class="bar" id="scopes"></div>`;
const options=policy?taxa:local?['Địa điểm','Gian hàng']:[];
if(options.length){f('#scopes').innerHTML=['Tất cả',...options].map((x,i)=>'<button aria-pressed="'+(!i)+'">'+x+'</button>').join('');f('#scopes').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{scope=i?options[i-1]:'';f('#scopes').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));limit=20;draw()})}
tools.oninput=()=>{limit=20;draw()};f('#clearY').onclick=()=>{tools.querySelectorAll('select,input').forEach(el=>el.value='');scope='';if(f('#scopes button'))f('#scopes button').click();else draw()};
if(local)more.innerHTML='<h2>Tra cứu theo nhóm</h2><div class="tiles yhLocal">'+groups.map(x=>tile(byId(x))).join('')+'</div><a class="go" href="#shops">Gian hàng số Yên Hòa →</a>';
if(!policy&&!local)more.innerHTML='<details><summary>Chuẩn bị thông tin đăng ký gian hàng</summary><p>Chủ cơ sở chuẩn bị tên, ngành hàng, địa chỉ kinh doanh, giờ mở cửa, sản phẩm và thông tin liên hệ đồng ý công khai. Ảnh do cơ sở có quyền sử dụng.</p><p>Giai đoạn thí điểm, người quản lý nhập và duyệt từng gian hàng. Ứng dụng chưa tiếp nhận hồ sơ trực tuyến, đặt hàng hoặc thanh toán.</p></details>';
}
function draw(){
if(detail)return showShop();
let q=f('#findY').value.trim(),a=f('#area').value.trim();
if(local&&!q&&!a&&!scope){res.innerHTML='';return}
let list=policy?docs.filter(x=>(!f("#validY").value||x.valid===f("#validY").value)&&(!scope||scope===x.group)&&(!a||x.year===a)&&(!f('#docType').value||x.type===f('#docType').value)&&words([x.no,x.title,x.about,x.type,x.date,x.group].join(' '),q)):[...(scope==='Gian hàng'?[]:base),...(scope==='Địa điểm'?[]:stores)].filter(x=>words(x.address,a)&&words([x.kind,x.name,x.address,x.description,x.alias,x.category].join(' '),q));
res.innerHTML='<p role="status">'+(list.length?list.length+' '+(policy?'văn bản':'kết quả'):policy?'Chưa có văn bản phù hợp.':local?'Chưa có kết quả trong danh bạ.':'Chưa có gian hàng phù hợp.')+'</p>'+list.slice(0,limit).map(x=>policy?`<article><small>${esc(x.group)} · ${esc(x.type)} · ${esc(x.date)}</small><h3>${esc(x.no)} · ${esc(x.title)}</h3>${x.info}<p>${esc(x.about)}</p>${url(x.file,'Mở văn bản',true)}</article>`:`<article><small>${x.id?'Gian hàng · ':''}${esc(x.kind)}</small><h3>${esc(x.name)}</h3><p>${esc(x.address)}</p>${x.id?'<p>'+esc(x.description)+'</p>':''}<div class="bar">${x.id?shoplink(x):url(mapSearch(x),'Xem bản đồ')}${url(mapDir(x),'Chỉ đường')}</div></article>`).join('')+(list.length>limit?'<button class="go" id="nextY">Xem thêm</button>':'')+(local&&(q||a)?url('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([q,a,'phường Yên Hòa','Hà Nội'].filter(Boolean).join(', ')),'Tìm thêm trên Google Maps'):'');
if(f('#nextY'))f('#nextY').onclick=()=>{limit+=20;draw()}
}
if(local)draw();
async function load(){
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),12000);
 try{
 const resp=await fetch('https://docs.google.com/spreadsheets/d/13Mai70JYjIhtvZZAhTfZ3w3wXmL14e5v9vKJpWr_QgY/export?format=csv&gid=0',{credentials:'omit',cache:'no-store',signal:ctl.signal});
 if(!resp.ok)throw Error();const rows=YHSync.parseCSV(await resp.text());
 if(rows[0]?.[0]!=='Duyệt'||!rows.some(x=>x[0]==='GIANHANG'))throw Error();
 let shop=false;const ids=new Set();
 for(const row of rows){if(row[0]==='GIANHANG'){shop=true;continue}
 const [state,id,c,d,e,h,g,i,j,l]=Array.from({length:10},(_,n)=>(row[n]||'').trim());
 if(state!=='Công khai'||!/^[-_a-zA-Z0-9]{1,60}$/.test(id)||!c||!d||!e||ids.has(shop+id))continue;
 if(shop){if(!g||!h)continue;stores.push({id,name:c,kind:d,address:e,hours:h,description:g,tel:i,web:j,image:l,query:c+', '+e+', Yên Hòa, Hà Nội'})}
 else{if(!taxa.includes(c)||!i||!h||!j||!/^https:\/\/drive\.google\.com\//.test(l))continue;const [status,source='',checked='',note='']=g.split('|');
const stamp=Date.parse(checked+'T00:00:00+07:00'),age=Date.now()-stamp;
const valid=['Còn hiệu lực','Hết hiệu lực một phần','Hết hiệu lực'].includes(status)&&age>=0&&age<3*86400000?status:'Chưa xác minh';
const color=valid==='Hết hiệu lực'?'#a01924':valid.endsWith('phần')?'#914600':'#465966';
const info=(valid==='Còn hiệu lực'?'':'<div style="margin:10px 0"><strong style="display:inline-block;padding:5px 10px;border-radius:10px;color:'+color+';background:'+color+'12">'+valid+'</strong></div>')+(valid==='Chưa xác minh'?'':('<small>Đối chiếu ngày '+esc(checked.split('-').reverse().join('/'))+'</small>'+(note?'<p>'+esc(note)+'</p>':'')))+(/^https:\/\/(?:www\.)?vbpl\.vn\//i.test(source)?url(source,'Kiểm tra tại nguồn'):'');
docs.push({valid,info,id,group:c,no:d,date:e,type:h,year:(e.match(/(?:^|[.\/-])(\d{4})$/)||e.match(/^(\d{4})-/)||[])[1]||'',title:i,about:j,file:l})}
 ids.add(shop+id)}
 docs.sort((a,b)=>b.date.split('/').reverse().join('').localeCompare(a.date.split('/').reverse().join('')));
 if(!v.contains(notice))return;
 if(policy)f('#area').innerHTML+=[...new Set(docs.map(x=>x.year).filter(Boolean))].sort().reverse().map(y=>'<option>'+y+'</option>').join('');
 if(policy)f('#docType').innerHTML+=[...new Set(docs.map(x=>x.type))].map(t=>'<option>'+esc(t)+'</option>').join('');
 notice.textContent=policy?'Khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số':local?'':'Danh bạ thí điểm · Thông tin do cơ sở cung cấp';draw()
 }catch{if(v.contains(notice)){notice.textContent=local?'Chưa tải được gian hàng. Bạn vẫn có thể tra cứu địa điểm.':'Chưa tải được dữ liệu công khai. ';const b=document.createElement('button');b.className='go';b.textContent='Thử lại';b.onclick=()=>{notice.textContent='Đang tải…';load()};notice.append(b)}}finally{clearTimeout(timer)}
}
load()
}

function yhQR(n,level){
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();


return qrcode(n,level)}
/* MIT License — QR Code Generator, Copyright (c) 2009 Kazuhiko Arase
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. */

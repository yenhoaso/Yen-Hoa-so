'use strict';
const BASE=JSON.parse(JSON.stringify(window.YH));
const D=window.YH, $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',news:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h8M8 18h5"/>',dvc:'<path d="m3 9 9-6 9 6H3zm2 2v8m5-8v8m4-8v8m5-8v8M3 21h18"/>',support:'<path d="M4 13v-2a8 8 0 0 1 16 0v2M4 12h2v6H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2zm16 0h-2v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2zM18 18c0 3-4 3-6 3"/>',learning:'<path d="M12 5c-3-2-7-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-2-1-6-1-9 1zm0 0v15M6 8h3m-3 4h3m6-4h3m-3 4h3"/>',business:'<path d="M3 10h18l-2-6H5zm1 0v10h16V10M8 20v-6h5v6M16 14h2"/>',policy:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h8"/>',heritage:'<path d="m2 9 10-6 10 6H2zm3 2v8m5-8v8m4-8v8m5-8v8M3 21h18"/>',shopping:'<path d="M4 8h16l1 13H3zM8 9V6a4 4 0 0 1 8 0v3"/>',contact:'<path d="M8 3H5a2 2 0 0 0-2 2c0 9 7 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a14 14 0 0 1-7-7l3-2z"/>',map:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>'};
const I=k=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]||icons.policy}</svg>`;
const sections=[['news','Tin tức','Thông tin địa phương','#166a99','#e5f3fb'],['dvc','Dịch vụ công','Cổng quốc gia','#0a7866','#e1f5ee'],['support','Điểm hỗ trợ số','Địa điểm và lịch trực','#a25b0c','#fff1d9'],['learning','Học liệu số','Kỹ năng số','#6850a2','#f0eafa'],['business','Hỗ trợ hộ kinh doanh – doanh nghiệp','Thông tin và hướng dẫn','#086b73','#e1f5f5'],['policy','Văn bản – Chính sách','Tra cứu văn bản','#345ca3','#e9effc'],['heritage','Di tích lịch sử văn hóa','Khám phá di sản','#a24c38','#fcece6'],['shopping','Trung tâm thương mại, siêu thị','Bản đồ mua sắm','#a04475','#faeaf2'],['contact','Liên hệ','Đầu mối chính thức','#367849','#e8f4e9']];
const byId=k=>sections.find(x=>x[0]===k);const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const match=(s,q)=>norm(s).includes(norm(q.trim()));
function safeURL(v){try{const u=new URL(v);return u.protocol==='https:'?u.href:''}catch{return ''}}
function ext(url,label='Xem tại nguồn',cls='secondary'){const u=safeURL(url);return u?`<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`:''}
function tile(s){return `<a class="tile" href="${s[0]==='dvc'?esc(D.dvc):'#'+s[0]}" ${s[0]==='dvc'?'target="_blank" rel="noopener noreferrer"':''} style="--fg:${s[3]};--bg:${s[4]}"><span class="iconbox">${I(s[0])}</span><span class="label">${esc(s[1])}</span><span class="sub">${esc(s[2])}</span></a>`}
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
function head(k,desc){return `<div class="pagehead"><a class="back" href="#home">← Trang chủ</a><h1>${esc(byId(k)?.[1]||'Bản đồ địa phương')}</h1><p>${esc(desc)}</p></div>`}
function filterList(data,q){return data.filter(x=>match(Object.values(x).filter(v=>typeof v==='string').join(' '),q))}
function home(){return `<section class="hero"><span class="eyebrow">Tiện ích số địa phương</span><h1>Chạm để kết nối<br>Yên Hòa mỗi ngày</h1><p>Thông tin, dịch vụ công và những tiện ích thiết thực dành cho người dân, hộ kinh doanh và doanh nghiệp.</p><svg class="skyline" viewBox="0 0 240 140" fill="none" stroke="white" stroke-width="2" aria-hidden="true"><path d="M0 139V90h25V60h25v79M50 139V30h35v109M85 139V75h30v64m0 0V48h40v91m0 0v-31h25V20h35v119M215 139V68h25M56 42h22m-22 12h22m-22 12h22m-22 12h22m106-42h23m-23 14h23m-23 14h23m-23 14h23"/></svg></section>${searchBox('homeSearch','Tìm tiện ích, thông tin…')}<div id="homeResults"></div><div class="section-head"><h2>Tiện ích nổi bật</h2><span class="small">9 chuyên mục</span></div><div class="tiles" id="tiles">${sections.map(tile).join('')}</div><div class="section-head"><h2>Tin tức mới nhất</h2><a href="#news">Xem thêm →</a></div>${newsUpdated()}<div class="news-feed">${newsFeed(D.news.slice(0,3))}</div><div class="card"><h3>Trang thông tin điện tử phường</h3><p>Theo dõi thông báo và thông tin mới nhất từ nguồn chính thức.</p>${ext(D.portal,'Mở trang thông tin','primary')}</div>`}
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


function mapsPage(k){const descriptions={heritage:'Khám phá các di tích và không gian văn hóa trên địa bàn.',shopping:'Tra cứu địa điểm mua sắm, trung tâm thương mại và siêu thị.'};return head(k,descriptions[k])+searchBox('listSearch','Tìm địa điểm…')+`<div id="mapArea"></div><div class="section-head"><h2>Danh sách địa điểm</h2><span class="small" id="count"></span></div><div id="list" class="location-grid"></div>`}
function drawMap(k,rows){if(!rows.length){const my=safeURL(D.maps[k]);$('#mapArea').innerHTML=my&&/^https:\/\/www\.google\.com\/maps\/d\/embed\?/.test(my)?`<div class="card"><iframe class="mapframe" title="Bản đồ tổng hợp" src="${esc(my)}" loading="lazy"></iframe>${ext(my,'Mở bản đồ')}</div>`:'';$('#list').innerHTML='<p class="empty">Không tìm thấy địa điểm.</p>';$('#count').textContent='0 địa điểm';return}if(chosen>=rows.length)chosen=0;const x=rows[chosen];let my=safeURL(D.maps[k]);if(my&&!/^https:\/\/www\.google\.com\/maps\/d\/embed\?/.test(my))my='';$('#mapArea').innerHTML=`<section class="card"><span class="meta">${my?'BẢN ĐỒ TỔNG HỢP':'ĐỊA ĐIỂM ĐANG CHỌN'}</span><h3>${esc(my?byId(k)[1]:x.name)}</h3><iframe class="mapframe" title="${esc(my?'Bản đồ tổng hợp':x.name)}" src="${esc(my||mapEmbed(x))}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><p class="small">${my?'Bản đồ do quản trị viên cập nhật.':'Chọn một địa điểm bên dưới để xem ghim vị trí. Bản đồ tìm kiếm theo tên và địa chỉ; đối chiếu thực tế trước khi đi.'}</p>${my?ext(my,'Mở bản đồ tổng hợp','primary'):ext(mapSearch(x),'Mở Google Maps','primary')} ${ext(mapDir(x),'Chỉ đường')}</section>`;$('#count').textContent=rows.length+' địa điểm';$('#list').innerHTML=rows.map((r,i)=>`<article class="card ${i===chosen?'selected':''}"><h3>${esc(r.name)}</h3><p>${esc(r.address)}</p><p class="small">${esc(r.description)}</p><div class="actions"><button type="button" class="secondary" data-pick="${i}" aria-pressed="${i===chosen}">Xem trên bản đồ</button>${ext(mapDir(r),'Chỉ đường')}${ext(r.source,'Nguồn')}</div></article>`).join('');$('#list').querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{chosen=Number(b.dataset.pick);drawMap(k,rows);$('#mapArea').scrollIntoView({block:'start',behavior:'smooth'})})}
function learning(){return head('learning','Hướng dẫn ngắn, dễ thực hành. Học liệu tham khảo giúp nâng cao kỹ năng số trong cuộc sống hằng ngày.')+searchBox('listSearch','Tìm học liệu…')+'<div id="list"></div>'}
function guide(g){return head('learning','Học liệu tham khảo')+`<article class="card guide"><span class="pill">${esc(g.tag)}</span><h2 style="margin:12px 0">${esc(g.title)}</h2><p>${esc(g.text)}</p>${g.steps.length?`<ol>${g.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}<div class="actions">${ext(g.url,'Truy cập nguồn chính thức')}${g.file?ext(g.file,'Tải tài liệu'):''}<a class="secondary" href="#learning">← Tất cả học liệu</a></div></article>`}
function contact(){let c=D.contact;return head('contact','Thông tin liên hệ được công khai trên Trang thông tin điện tử phường.')+`<article class="card"><h2>${esc(c.name)}</h2><p>${esc(c.address)}</p><div class="actions"><a class="primary" href="tel:${esc(c.phone)}">${I('contact')} ${esc(c.displayPhone)}</a><a class="secondary" href="mailto:${esc(c.email)}">Gửi email</a></div><p>${esc(c.email)}</p>${ext(D.portal,'Trang thông tin điện tử')}${ext(c.source,'Nguồn')}</article><article class="card"><h3>Vị trí trụ sở</h3><iframe title="Trụ sở UBND phường Yên Hòa" class="mapframe" loading="lazy" src="${esc(mapEmbed(c))}"></iframe><div class="actions">${ext(mapDir(c),'Chỉ đường','primary')}</div></article>`}
function navigation(k){$('#bottom').innerHTML=[['home','Trang chủ','home'],['news','Tin tức','news'],['maps','Bản đồ','map'],['contact','Liên hệ','contact']].map(([id,label,icon])=>`<a href="#${id}" ${id===k||(id==='maps'&&['support','heritage','shopping'].includes(k))?'aria-current="page"':''}>${I(icon)}<span>${label}</span></a>`).join('')}
function render(){let k=location.hash.slice(1)||'home';const g=k.startsWith('guide/')?D.learning.find(x=>x.id===k.slice(6)):null;if(!byId(k)&&!['home','maps'].includes(k)&&!g)k='home';chosen=0;const v=$('#view');navigation(k);if(g){v.innerHTML=guide(g)}else if(k==='home'){v.innerHTML=home();$('#homeSearch').oninput=e=>{let rows=sections.filter(s=>match(s.slice(1,3).join(' '),e.target.value));const q=e.target.value.trim();$('#tiles').innerHTML=rows.length?rows.map(tile).join(''):'<p class="empty">Không tìm thấy tiện ích phù hợp.</p>';const hits=q?YHSync.groups.flatMap(key=>filterList(D[key],q).map(x=>({key,x}))).slice(0,15):[];$('#homeResults').innerHTML=q?`<div class="card"><h3>Kết quả nội dung</h3>${hits.map(({key,x})=>`<p><a href="#${key==='learning'?'guide/'+esc(x.id):key}">${esc(x.title||x.name)}</a> <span class="small">· ${esc(byId(key)[1])}</span></p>`).join('')||'<p>Không tìm thấy nội dung.</p>'}</div>`:''}}else if(k==='maps'){v.innerHTML=head('maps','Chọn loại địa điểm bạn muốn tìm.')+`<div class="tiles">${['support','heritage','shopping'].map(x=>tile(byId(x))).join('')}</div>`}else if(k==='support'){supportPage(v);return}else if(['heritage','shopping'].includes(k)){v.innerHTML=mapsPage(k);drawMap(k,D[k]);$('#listSearch').oninput=e=>{chosen=0;drawMap(k,filterList(D[k],e.target.value))}}else if(k==='contact'){v.innerHTML=contact()}else if(k==='learning'){v.innerHTML=learning();const draw=q=>{$('#list').innerHTML=filterList(D.learning,q).map(x=>`<article class="card"><span class="meta">${esc(x.tag)}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><a class="primary" href="#guide/${esc(x.id)}">Đọc hướng dẫn →</a></article>`).join('')||'<p class="empty">Không tìm thấy học liệu.</p>'};draw('');$('#listSearch').oninput=e=>draw(e.target.value)}else if(k==='dvc'){v.innerHTML=head(k,'Truy cập hệ thống dịch vụ công quốc gia.')+ext(D.dvc,'Mở Cổng Dịch vụ công Quốc gia','primary')}else{const desc={news:'Tối đa 10 tin mới nhất từ Trang thông tin điện tử phường Yên Hòa.',business:'Thông tin và đường dẫn hỗ trợ hộ kinh doanh, doanh nghiệp.',policy:'Tra cứu thông tin và văn bản từ các nguồn chính thức.'};v.innerHTML=head(k,desc[k])+(k==='news'?newsUpdated():'')+searchBox('listSearch','Tìm nội dung…')+`<div id="list" class="${k==='news'?'news-feed':''}"></div>`+ (k==='news'?`<div class="card">${ext(D.portal,'Xem tin mới nhất','primary')}</div>`:'');const draw=q=>{const rows=filterList(D[k],q);$('#list').innerHTML=k==='news'?newsFeed(rows,!q.trim()):rows.map(card).join('')||'<p class="empty">Không tìm thấy nội dung.</p>'};draw('');$('#listSearch').oninput=e=>draw(e.target.value)}window.scrollTo(0,0)}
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

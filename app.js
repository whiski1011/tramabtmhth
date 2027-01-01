// BTMH Tra mã: gõ mã, tên hoặc quét camera, đối chiếu báo cáo tồn trong ton.js
{
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
const chuan=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,''),so=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:4}),vnd=n=>so(Math.round(n))+'đ';
const LH=[['','Tất cả'],['n','Nhẫn'],['c','Nhẫn cưới'],['b','Bông tai'],['m','Mặt dây'],['d','Dây cổ, kiềng'],['v','Vòng, lắc'],['p','Phong thủy, phụ kiện'],['k','Khác']];
const LC=LH.filter(l=>!l[0]||TON.some(x=>x[3]===l[0]));
let T={q:'',l:'',n:20,quet:0};
const by=Object.fromEntries(P.map(p=>[p.id,p]));
const TX=TON.map(x=>({x,b:x[0],c:chuan(x[1]),f:fold([x[2],x[4],x[12],x[13],x[14],x[15]].join(' '))}));
// % giảm theo mã hàng, gồm cả hàng giảm giá không có trong file tồn
const PG=new Map();for(const[p,v]of Object.entries(GIAM))for(const c of v.split(' '))PG.set(c,+p);
const PL={N1:'Nhẫn',N2:'Nhẫn',CK:'Nhẫn cưới kim cương',CN:'Nhẫn cưới công nghệ',CY:'Nhẫn cưới công nghệ Ý',BT:'Bông tai',MA:'Mặt dây',D1:'Dây cổ',D2:'Dây cổ liền mặt',LT:'Lắc tay',LC:'Lắc chân',VT:'Vòng tay',CH:'Charm',CT:'Chuỗi tay',CC:'Chuỗi cổ',ON:'Ổ nhẫn kim cương',OM:'Ổ mặt kim cương',OK:'Ổ kim cương',D4:'Dây'};
// Món ngoài file tồn: cùng dạng với một dòng trong ton.js, tồn để null
const ngoai=(b,c,ten)=>{const v=c.match(/V(10|14|18|24|39|49)|B9\d/)?.[0]||'',ch=/^V[34]|V24/.test(v)?'Vàng 24K':v[0]==='V'?`Vàng ${v.slice(1)}K`:v?'Bạc':'';return{x:[b,c,ten||PL[c.slice(2,4)]||'Hàng giảm giá','k',ch,null,'',0,0,0,0,0,'','','','Không có trong file tồn',ch==='Vàng 24K'?'24':v[0]==='V'?'vt':'b'],b,c:chuan(c)}};
const NG=new Map(),TC=new Set(TON.map(x=>x[1].toUpperCase()));for(const[b,c,t]of GTEN)if(!TC.has(c))NG.set(c,ngoai(b,c,t));
const NB=new Map([...NG.values()].map(t=>[t.b,t])),NGM=s=>{const c=(s.toUpperCase().match(/[A-Z0-9]{9,10}-\d{6}(?:-\d{3,4})?/)||[])[0];if(!c)return NB.get((s.match(/(?<!\d)\d{9}(?!\d)/)||[])[0]);return NG.get(c)||(PG.has(c)?ngoai('',c):undefined)};
// Tìm đúng một món: trùng mã vạch hoặc mã hàng, kể cả khi tem chứa thêm chữ
function dung(s){const k=chuan(s);if(!k)return;return TX.find(t=>t.b===k||t.c===k)||(k.length>12?TX.find(t=>(t.c.length>9&&k.includes(t.c))||new RegExp('(^|\\D)'+t.b+'(\\D|$)').test(s)):undefined)||NGM(s)}
const ton=x=>x[5]>0?`Còn ${so(x[5])} ${esc(x[6])}`:`Tồn ${so(x[5])}`;
// Mã giảm giá cho đúng món này, tính bằng calc.js của CTKM Guide
let NOI='mb';try{const k=localStorage.getItem('ctkm-noi');if(/^(mb|mn|on)$/.test(k))NOI=k}catch{}
const KH=[['Khách Mới','0–1 bill',0],['Khách Quen','2–4 bill',2],['Khách Thân','từ 5 bill',5]];
const nay=()=>{const n=new Date,p=v=>String(v).padStart(2,'0');return`${n.getFullYear()}-${p(n.getMonth()+1)}-${p(n.getDate())}`},dm=d=>d.slice(8)+'/'+d.slice(5,7);
const dk=ps=>`<div class="dkk"><h3>Điều kiện</h3>${ps.map(p=>`<h4>CT${p.no}. ${p.n}</h4><p>${p.ai}</p><p>${p.gi}</p><p>${p.dau}</p><p><b>Mức:</b> ${p.muc}</p><p><b>Giới hạn:</b> ${p.gh}</p>${p.no_.length?`<p><b>Không áp dụng:</b> ${p.no_.join('; ')}.</p>`:''}`).join('')}<p class="cg">${ps[0].cong}</p></div>`;
const dong=(t,n,v,f)=>`<li><span>${t}<small>${n}</small></span><span><b class="${v?'':'ko'}">${v||'Không giảm'}</b>${f?`<small>${f}</small>`:''}</span></li>`;
function giam(x){const p=PG.get(x[1].toUpperCase()),g=x[7]&&!x[8]?Math.round(x[7]*(1-p/100)):0;
 return`<section class="km do"><div class="kh"><h3>Giảm giá sản phẩm</h3><b>−${so(p)}%</b></div>${g?`<p class="sau"><s>${vnd(x[7])}</s> còn <b>${vnd(g)}</b></p>`:x[8]?`<p>File tồn ghi hai giá, hỏi lại giá áp dụng rồi mới trừ ${so(p)}%.</p>`:''}<p class="mut">Giảm trên tổng giá trị sản phẩm. Chưa có thông báo được dùng thêm KHACH27 hay voucher, hỏi Marketing trước khi báo khách.</p></section>`}
function ctkm(x){const d=nay(),o=[],trong=id=>by[id].win.some(([a,b])=>d>=a&&(!b||d<=b));
 if(trong('ct1')&&(!x[7]||x[7]>1e5)){const t=calc({date:d,k:NOI,b:0,g:0,cn:0,nt:true}).bills[0]?.c[0];
  o.push(`<section class="km"><div class="kh"><h3>Mã theo nhóm khách</h3></div>${skuRow('Chương trình','KHACH27')}${skuRow('Nhập mã','KHACH27')}<ul>${KH.map(k=>dong(k[0],k[1],!k[2]&&t?'−'+vnd(t.v):'',k[2]?'':'mỗi bill')).join('')}${dong('Khách VIP','có mã riêng','','không dùng KHACH27')}</ul>${dk([by[NOI==='mn'?'ct2':'ct1'],by.ct3,by.ct4])}</section>`)}
 const v=[];if(trong('ct7')&&NOI!=='on'&&(!x[7]||x[7]>=15e5))v.push(['ct7','Mã PRE50 (nhận hàng pre-order)','−50.000đ','món mua thêm từ 1.500.000đ']);
  if(trong('ct8'))v.push(['ct8','Voucher App Sổ Vàng','−100.000đ','khách đăng ký App lần đầu']);
 if(v.length)o.push(`<section class="km"><div class="kh"><h3>Khách đang có voucher</h3></div><ul>${v.map(y=>dong(y[1],by[y[0]].pend?'chưa cài xong trên hệ thống':'chọn Nhanhang_Tet, nhập mã của khách',y[2],y[3])).join('')}</ul><p class="mut">Chỉ dùng một mức cao nhất, không cộng với mã khác.</p>${dk(v.map(y=>by[y[0]]))}</section>`);
 return`<div class="kmd"><h3 class="kt">Mã giảm giá</h3><div class="noi" role="group" aria-label="Nơi bán">${[['mb','Miền Bắc'],['mn','Miền Nam'],['on','Web, Socom']].map(n=>`<button class="ch${NOI===n[0]?' on':''}" data-noi="${n[0]}" data-mon="${esc(x[1])}" aria-pressed="${NOI===n[0]}">${n[1]}</button>`).join('')}</div>${o.join('')||'<p>Hôm nay không có chương trình nào áp dụng cho món này.</p>'}<p class="lk"><a href="#dieu-kien">Điều kiện đầy đủ</a><a href="#huong-dan">Cách nhập mã</a></p></div>`}
const skuRow=(l,c)=>`<button class="sku" data-copy="${esc(c)}" aria-label="Sao chép ${esc(c)}"><i>${l}</i><b>${esc(c)}</b><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11"/><path d="M5 15H4V4h11v1"/></svg></button>`;
function the({x}){const d=[['Giá bán TG',x[8]?vnd(x[8]):''],['Chất liệu',x[4]],['Trọng lượng',x[9]?so(x[9])+' chỉ':''],[/^Bạc/.test(x[4])?'Trọng lượng bạc':'Trọng lượng vàng',x[10]&&x[10]!==x[9]?so(x[10])+' chỉ':''],['Tiền công',x[11]?vnd(x[11]):''],['Đá chủ',x[12]],['Màu',x[14]],['Dành cho',x[13]]].filter(r=>r[1]);
 return`<div class="tk"><small>${esc(x[15])}</small><h2>${esc(x[2])}</h2><div class="tkh"><b>${x[7]?vnd(x[7]):x[5]===null?'':'Không có giá'}</b><em class="${x[5]>0?'':'het'}">${x[5]===null?'Chưa rõ tồn':ton(x)}</em></div>${x[5]===null?`<p class="mut">Mã này không có trong file tồn ngày ${TONN}. Xem tồn và giá trên Odoo.</p>`:''}${giam(x)}${ctkm(x)}<h3 class="kt">Thông tin sản phẩm</h3>${skuRow('Mã hàng',x[1])}${x[0]?skuRow('Mã vạch',x[0]):''}<dl>${d.map(r=>`<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl></div>`}
// Mã hàng đủ thì kết luận được, vì danh sách giảm giá theo mã hàng là đủ. Mã vạch lạ thì chưa chắc
function thieu(q){const so9=(q.match(/(?<!\d)\d{9}(?!\d)/)||[])[0],ma=/[A-Z0-9]{9,10}-\d{6}-\d{3,4}/i.test(q)&&!PG.has((q.toUpperCase().match(/[A-Z0-9]{9,10}-\d{6}-\d{3,4}/)||[])[0]);
 const ko=KGIAM.has(so9)||KGIAM.has(q.toUpperCase());return`<div class="tk"><h2>${ma||ko?'Sản phẩm này không giảm giá':'Không tìm thấy trong hàng giảm giá'}</h2><p>${T.quet?'Mã vừa quét':'Đang tìm'}: <b>${esc(q)}</b>. ${ma||ko?'Mã không có trong danh sách giảm giá theo sản phẩm.':so9?'Mã vạch này không có trong file tồn nên chưa chắc là không giảm. Quét mã QR trên tem để biết đúng.':T.l?'Đang lọc theo loại hàng, thử chọn Tất cả.':'Thử gõ lại mã hoặc tên hàng.'}</p></div>`}
function ve(){const q=T.q,k=chuan(q),d=q&&dung(q),h=$('#tkq'),qn=T.quet?'<button class="cta r" id="tq2">Quét mã khác</button>':'';
 $('#tx').hidden=!q;$('.bar').hidden=!!d;document.querySelectorAll('.bar .ch').forEach(b=>{const on=b.dataset.tl===T.l;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 if(d){h.innerHTML=the(d)+qn;return}
 const w=fold(q).split(/\s+/).filter(Boolean);
 const r=TX.filter(t=>(!T.l||t.x[3]===T.l)&&(!q||(k.length>2&&/\d/.test(k)&&(t.b.includes(k)||t.c.includes(k)))||w.every(a=>t.f.includes(a)||(chuan(a).length>1&&t.c.includes(chuan(a))))));
 h.innerHTML=r.length?`<div class="hd"><h2>${so(r.length)} mã</h2><span>giảm nhiều xếp trước</span></div><div class="tl">${r.slice(0,T.n).map(t=>`<button data-tma="${t.b}" aria-expanded="false"><span><b>${esc(t.x[2])}</b><small>${esc(t.x[1])}</small><small>${[t.b,t.x[4],t.x[9]?so(t.x[9])+' chỉ':''].filter(Boolean).join(', ')}</small></span><span class="g"><em>−${so(PG.get(t.x[1].toUpperCase()))}%</em><small>${vnd(t.x[7])}</small><small>${ton(t.x)}</small></span></button>`).join('')}</div>${r.length>T.n?`<button class="cta" id="tthem">Xem thêm ${Math.min(40,r.length-T.n)} mã</button>`:''}`
 :thieu(q)+qn}
// Quét camera. Thư viện đọc mã (zxing) chỉ tải khi bấm Quét mã, sau đó dùng được khi mất mạng
let QC=null,ZX;
const napZX=()=>ZX=ZX||new Promise((ok,no)=>{const s=document.createElement('script');s.src='zxing.js';s.onload=()=>{ZXingWASM.prepareZXingModule({overrides:{locateFile:()=>new URL('zxing.wasm',location.href).href},fireImmediately:true}).then(ok,no)};s.onerror=no;document.head.append(s)}).catch(e=>{ZX=null;throw e});
const docMa=async im=>(await ZXingWASM.readBarcodes(im,{formats:['Code128','Code39','Code93','EAN13','EAN8','ITF','QRCode','DataMatrix'],tryHarder:true,maxNumberOfSymbols:4})).filter(r=>r.isValid&&r.text).map(r=>r.text.trim());
// Mã vạch chỉ đọc được khi gần thẳng, nên xoay thử nhiều góc để tem nằm xéo vẫn đọc được (QR không cần)
const GOC=[0,45,0,60,30,75,15];
function xoay(im,sx,sy,w,h,g,to){const s=Math.min(1,to/Math.max(w,h)),a=g*Math.PI/180,c=Math.cos(a),n=Math.sin(a),W=w*s,H=h*s,cv=xoay.c=xoay.c||document.createElement('canvas'),x=cv.getContext('2d',{willReadFrequently:true});cv.width=Math.ceil(W*c+H*n);cv.height=Math.ceil(W*n+H*c);x.fillStyle='#888';x.fillRect(0,0,cv.width,cv.height);x.translate(cv.width/2,cv.height/2);x.rotate(a);x.drawImage(im,sx,sy,w,h,-W/2,-H/2,W,H);return x.getImageData(0,0,cv.width,cv.height)}
async function docAnh(f){const im=await new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(f)}),W=im.naturalWidth,H=im.naturalHeight;try{for(const to of[2560,1280])for(const g of[0,45,60,30,75,15]){if(!QC)return[];const r=await docMa(xoay(im,0,0,W,H,g,to));if(r.length)return r;await new Promise(k=>setTimeout(k))}return[]}finally{URL.revokeObjectURL(im.src)}}
function dongQuet(){if(!QC)return;const c=QC;QC=null;clearTimeout(c.h);c.st?.getTracks().forEach(t=>t.stop());c.el.remove();document.body.style.overflow='';$('#tquet')?.focus({preventScroll:true})}
function nhanMa(ds){const m=ds.find(dung)||ds[0],d=dung(m);dongQuet();navigator.vibrate?.(60);T={q:d?d.b||d.x[1]:m,quet:1,l:'',n:20};$('#tq').value=T.q;ve();scrollTo(0,0)}
async function moQuet(){dongQuet();const el=document.createElement('div');el.className='qc';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Quét mã sản phẩm');
 el.innerHTML=`<video playsinline muted autoplay></video><div class="qk"></div><p id="qs" role="status">Đang mở camera…</p><div class="qb"><button id="qden" hidden>Bật đèn</button><label>Chụp ảnh mã<input type="file" accept="image/*" capture="environment" id="qf"></label><button id="qdong">Đóng</button></div>`;
 document.body.append(el);document.body.style.overflow='hidden';const c=QC={el},noi=t=>{if(QC===c)el.querySelector('#qs').textContent=t};el.querySelector('#qdong').focus();
 const nap=napZX();nap.catch(()=>noi('Chưa tải được bộ đọc mã. Kiểm tra mạng rồi bấm Quét mã lại.'));
 try{if(!navigator.mediaDevices?.getUserMedia)throw{name:'Khong'};const st=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}}});
  if(QC!==c){st.getTracks().forEach(t=>t.stop());return}c.st=st}
 catch(e){noi(e.name==='NotAllowedError'?'Chưa được phép dùng camera. Cho phép camera với trang này trong cài đặt trình duyệt, hoặc bấm Chụp ảnh mã.':'Không mở được camera ở đây. Bấm Chụp ảnh mã, hoặc mở trang bằng Safari, Chrome.');el.classList.add('loi');return}
 const v=el.querySelector('video'),tr=c.st.getVideoTracks()[0],cap=tr.getCapabilities?.()||{};v.srcObject=c.st;v.play().catch(()=>{});
 if(cap.focusMode?.includes('continuous'))tr.applyConstraints({advanced:[{focusMode:'continuous'}]}).catch(()=>{});
 if(cap.torch){const b=el.querySelector('#qden');b.hidden=false;let on=false;b.onclick=()=>{on=!on;tr.applyConstraints({advanced:[{torch:on}]}).catch(()=>{});b.textContent=on?'Tắt đèn':'Bật đèn'}}
 try{await nap}catch{return}noi('Đưa mã vạch hoặc mã QR trên tem vào khung');
 let n=0,cu='';const kh=el.querySelector('.qk');
 const lap=async()=>{if(QC!==c)return;if(v.videoWidth&&v.readyState>1){const ca=n%7===2,g=GOC[ca?(n/7|0)%7:n%7];n++;
   // Cắt đúng vùng khung trên màn hình; mỗi vòng có một lần đọc cả hình phòng khi tem nằm ngoài khung
   const W=v.videoWidth,H=v.videoHeight,tl=Math.max(v.clientWidth/W,v.clientHeight/H),q=kh.getBoundingClientRect(),d=Math.min(q.width*1.3/tl,W,H),kep=(a,m)=>Math.max(0,Math.min(m,a)),X=kep(W/2+(q.left+q.width/2-v.clientWidth/2)/tl-d/2,W-d),Y=kep(H/2+(q.top+q.height/2-v.clientHeight/2)/tl-d/2,H-d);
   let r=[];try{r=await docMa(ca?xoay(v,0,0,W,H,g,1600):xoay(v,X,Y,d,d,g,1100))}catch{}
   if(QC!==c)return;if(r.length){if(r.some(dung)||r[0]===cu)return nhanMa(r);cu=r[0]}
   if(n===70)noi('Chưa đọc được. Lau ống kính, đổi khoảng cách, bật đèn hoặc bấm Chụp ảnh mã.')}
  c.h=setTimeout(lap,40)};lap()}
document.addEventListener('change',async e=>{const t=e.target;if(t.id==='qf'&&t.files[0]){const s=$('#qs');s.textContent='Đang đọc ảnh…';try{await napZX();const r=await docAnh(t.files[0]);if(!QC)return;if(r.length)return nhanMa(r);s.textContent='Ảnh chưa đọc được mã. Chụp gần hơn, đủ sáng, tem không bị cong.'}catch{if(QC)s.textContent='Chưa đọc được ảnh. Kiểm tra mạng rồi thử lại.'}t.value=''}});
document.addEventListener('input',e=>{if(e.target.id==='tq'){T.q=e.target.value.trim();T.n=20;T.quet=0;ve()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&QC)dongQuet();if(e.key==='Enter'&&e.target.id==='tq')e.target.blur()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&QC&&QC.st)dongQuet()});
let tt;const toast=m=>{const t=$('#ts');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)};
async function copy(t){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();if(!ok)return toast('Không sao chép được, hãy gõ tay: '+t)}toast('Đã sao chép '+t)}
document.addEventListener('click',e=>{const t=e.target.closest?.('button');if(!t)return;
 if(t.dataset.copy)copy(t.dataset.copy);
 else if(t.dataset.noi){NOI=t.dataset.noi;try{localStorage.setItem('ctkm-noi',NOI)}catch{}t.closest('.kmd').outerHTML=ctkm(dung(t.dataset.mon).x);document.querySelector(`[data-noi=${NOI}]`)?.focus({preventScroll:true})}
 else if(t.dataset.may||t.dataset.ma){if(t.dataset.may){MAY=t.dataset.may;try{localStorage.setItem('ctkm-may',MAY)}catch{}}else MA=t.dataset.ma;huongDan();document.querySelector(t.dataset.may?`[data-may=${MAY}]`:`[data-ma=${MA}]`).focus({preventScroll:true})}
 else if(t.id==='tquet'||t.id==='tq2')moQuet();else if(t.id==='qdong')dongQuet();
 else if(t.id==='tx'){T.q=$('#tq').value='';T.quet=0;T.n=20;ve();$('#tq').focus()}
 else if(t.id==='tthem'){T.n+=40;ve()}
 else if(t.dataset.tl!==undefined){T.l=t.dataset.tl;T.n=20;ve()}
 else if(t.dataset.tma){const s=t.nextElementSibling,mo=s?.classList.contains('tk');document.querySelectorAll('.tl .tk').forEach(y=>y.remove());document.querySelectorAll('.tl>button').forEach(y=>y.setAttribute('aria-expanded',false));if(!mo){t.insertAdjacentHTML('afterend',the(TX.find(y=>y.b===t.dataset.tma)));t.setAttribute('aria-expanded',true)}}});
// Tab Điều kiện và tab Hướng dẫn
const ngay=w=>w.map(([a,b])=>`${dm(a)}–${dm(b)}`).join(', ');
function dieuKien(){const d=nay(),tt=p=>p.win.some(([a,b])=>d>=a&&d<=b)?['dang','Đang áp dụng']:p.win.every(w=>d>w[1])?['het','Đã kết thúc']:['sap','Từ '+dm(p.win.find(w=>d<w[0])[0])];
 const the=p=>{const s=tt(p),h=(t,v)=>v?`<div><dt>${t}</dt><dd>${v}</dd></div>`:'';return`<section class="ct"><div class="kh"><h3>CT${p.no}. ${p.n}</h3><em class="${s[0]}">${s[1]}</em></div>${p.pend?`<p class="bao">${p.pend}</p>`:''}<dl>${h('Khách',p.ai)}${h('Hàng áp dụng',p.gi)}${h('Nơi bán',p.dau)}${h('Mức giảm',p.muc)}${h('Thời gian',ngay(p.win)+(p.han?'. '+p.han:''))}${h('Giới hạn',p.gh)}${h('Không áp dụng',p.no_.join('; '))}${h('Cộng với mã khác',p.cong)}${h('Lưu ý',p.warn)}</dl></section>`};
 const pc=Object.keys(GIAM).map(Number);
 $('#dk').innerHTML=`<h2>Giảm giá theo sản phẩm</h2><section class="ct"><dl><div><dt>Hàng áp dụng</dt><dd>${so(PG.size)} mã trong danh sách giảm giá. Quét hoặc gõ mã ở tab Tra mã để biết mức của từng món.</dd></div><div><dt>Mức giảm</dt><dd>Từ ${so(Math.min(...pc))}% đến ${so(Math.max(...pc))}%, tính trên tổng giá trị sản phẩm.</dd></div><div><dt>Cộng với mã khác</dt><dd>Chưa có thông báo được dùng thêm KHACH27 hay voucher. Hỏi Marketing trước khi báo khách.</dd></div></dl></section>
 <h2>Mã KHACH27, theo nhóm khách</h2><p class="mut">Nhóm khách tính theo số bill từ 01/01/2026. Khách Quen và Khách Thân chỉ được giảm khi mua vàng tích luỹ, KGBG, nên không áp dụng cho hàng giảm giá trên trang này.</p>${['ct1','ct2','ct3','ct4'].map(i=>the(by[i])).join('')}<h2>Voucher của khách</h2>${['ct7','ct8'].map(i=>the(by[i])).join('')}`}
let MAY='may',MA='ct1';try{if(localStorage.getItem('ctkm-may')==='app')MAY='app'}catch{}
const buoc=(a,h)=>`<ol class="steps">${a.map((x,i)=>`<li>${x}${h[i]||''}</li>`).join('')}</ol>`;
function huongDan(){const p=by[MA],o=p.op,ch=(n,v,t,on)=>`<button class="ch${on?' on':''}" data-${n}="${v}" aria-pressed="${on}">${t}</button>`;
 $('#hd').innerHTML=`<div class="chon"><div class="noi" role="group" aria-label="Thiết bị lên đơn">${ch('may','may','Odoo máy tính',MAY==='may')}${ch('may','app','App HRM POS',MAY==='app')}</div><div class="noi" role="group" aria-label="Loại mã">${ch('ma','ct1','Mã KHACH27',MA==='ct1')}${ch('ma','ct7','Mã PRE50 của khách',MA==='ct7')}</div></div>
 <h2>Nhập mã trên ${MAY==='may'?'Odoo máy tính':'app HRM POS'}</h2><div class="maw">${skuRow('Chương trình',o.ct)}${o.ma?skuRow('Nhập mã',o.ma):`<p>${p.vcNote}</p>`}</div>${buoc(OP[MAY](o).map(x=>x.replace('tra lỗi ở mục Odoo','tra ở phần Máy báo lỗi cuối trang')),HINH[MAY](o))}
 <h2>Huỷ voucher đã áp</h2><p>Dùng khi áp nhầm, sửa đơn, đổi khách hoặc bỏ đơn để làm đơn mới.</p><p class="bao">Bỏ dở đơn <b>không tự trả lượt</b>. Phải bấm Hủy voucher ở đơn đang giữ voucher trước. App HRM POS chưa có nút huỷ: làm trên Odoo máy tính hoặc nhờ quản lý cửa hàng.</p>${buoc(HUY,HINH.huy(o))}
 <h2>Máy báo lỗi</h2><div class="loi">${LOI.filter(l=>l[0]===(MA==='ct1'?'KHACH27':'PRE50')||l[0]==='Mọi mã').map(l=>`<details><summary>${l[1]}</summary><p><b>Nguyên nhân:</b> ${l[2]}</p><p><b>Cách xử lý:</b> ${l[3]}</p></details>`).join('')}</div><p class="mut">Chưa xử lý được thì chụp màn hình lỗi, ghi SĐT khách, gửi nhóm hỗ trợ. Không hứa với khách.</p>`}
const TAB={'tra-ma':0,'dieu-kien':dieuKien,'huong-dan':huongDan};let tab='',cu=0;
function mo(){dongQuet();const t=location.hash.slice(1) in TAB?location.hash.slice(1):'tra-ma';if(t===tab)return;tab=t;if(TAB[t])TAB[t]();
 document.querySelectorAll('main>div').forEach(x=>x.hidden=x.id!=='t-'+t);document.querySelectorAll('#nav a').forEach(x=>{const on=x.hash==='#'+t;x.classList.toggle('on',on);on?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current')});
 document.title=({'dieu-kien':'Điều kiện | ','huong-dan':'Hướng dẫn HRM và Odoo | '}[t]||'')+'BTMH Tra mã';scrollTo(0,t==='tra-ma'?cu:0)}
addEventListener('scroll',()=>{if(tab==='tra-ma')cu=scrollY},{passive:true});addEventListener('hashchange',mo);
$('.bar').innerHTML=LC.map(l=>`<button class="ch" data-tl="${l[0]}">${l[1]}</button>`).join('');
$('#tn').textContent=`${so(TON.length)} mã giảm giá còn tồn ngày ${TONN}.`;
const go=d=>{if(d?.T){T=d.T;$('#tq').value=T.q}ve();mo()};window.claude?.hot?.snapshot?.(()=>({T}));window.claude?.hot?.ready?window.claude.hot.ready(go):go();
if('serviceWorker'in navigator&&/github\.io$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
}

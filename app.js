// BTMH Tra mã: gõ mã, tên hoặc quét camera, đối chiếu báo cáo tồn trong ton.js
{
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
const chuan=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,''),so=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:4}),vnd=n=>so(Math.round(n))+'đ';
const LH=[['','Tất cả'],['n','Nhẫn'],['c','Nhẫn cưới'],['b','Bông tai'],['m','Mặt dây'],['d','Dây cổ, kiềng'],['v','Vòng, lắc'],['r','Charm'],['t','Tích trữ, quà tặng'],['p','Phong thủy, phụ kiện'],['k','Bao bì, khác']];
let T={q:'',l:'',n:20,quet:0};
const by=Object.fromEntries(P.map(p=>[p.id,p]));
const TX=TON.map(x=>({x,b:x[0],c:chuan(x[1]),f:fold([x[2],x[4],x[12],x[13],x[14],x[15]].join(' '))}));
// % giảm theo mã hàng, và các mã không có trong file tồn: hàng giảm giá, mẫu Tết Thần Tài, KGBG cá nhân hoá
const PG=new Map();for(const[p,v]of Object.entries(GIAM))for(const c of v.split(' '))PG.set(c,+p);
const tetCua=c=>SP.find(s=>s[3].some(m=>c.toUpperCase().startsWith(m[1])));
const PL={N1:'Nhẫn',N2:'Nhẫn',CK:'Nhẫn cưới kim cương',CN:'Nhẫn cưới công nghệ',CY:'Nhẫn cưới công nghệ Ý',BT:'Bông tai',MA:'Mặt dây',D1:'Dây cổ',D2:'Dây cổ liền mặt',LT:'Lắc tay',LC:'Lắc chân',VT:'Vòng tay',CH:'Charm',CT:'Chuỗi tay',CC:'Chuỗi cổ',ON:'Ổ nhẫn kim cương',OM:'Ổ mặt kim cương',OK:'Ổ kim cương',D4:'Dây'};
// Món ngoài file tồn: cùng dạng với một dòng trong ton.js, tồn để null
const ngoai=(b,c,ten)=>{const v=c.match(/V(10|14|18|24|39|49)|B9\d/)?.[0]||'',ch=/^V[34]|V24/.test(v)?'Vàng 24K':v[0]==='V'?`Vàng ${v.slice(1)}K`:v?'Bạc':'';return{x:[b,c,ten||PL[c.slice(2,4)]||'Hàng giảm giá','k',ch,null,'',0,0,0,0,0,'','','','Không có trong file tồn',ch==='Vàng 24K'?'24':v[0]==='V'?'vt':'b'],b,c:chuan(c)}};
const NG=new Map(),TC=new Set(TON.map(x=>x[1].toUpperCase()));for(const[b,c,t]of GTEN)if(!TC.has(c))NG.set(c,ngoai(b,c,t));
const NB=new Map([...NG.values()].map(t=>[t.b,t])),NGM=s=>{const c=(s.toUpperCase().match(/[A-Z0-9]{9,10}-\d{6}(?:-\d{3,4})?/)||[])[0];if(!c)return NB.get((s.match(/(?<!\d)\d{9}(?!\d)/)||[])[0]);if(NG.has(c))return NG.get(c);if(PG.has(c))return ngoai('',c);const p=tetCua(c),n=by.ct6.sku.find(k=>c===k[1]);if(!p&&!n)return/^(PY|NC|BT|TK|PH|NH|VT|BA|BC|24|VD|PT)/.test(c)&&PL[c.slice(2,4)]?ngoai('',c,PL[c.slice(2,4)]):undefined;const t=ngoai('',c,p?[p[1],p[3].find(m=>c.startsWith(m[1]))[0]].filter(Boolean).join(', '):n[0]);t.x[16]=n?'c':'tet';return t};
// Tìm đúng một món: trùng mã vạch hoặc mã hàng, kể cả khi tem chứa thêm chữ
function dung(s){const k=chuan(s);if(!k)return;return TX.find(t=>t.b===k||t.c===k)||(k.length>12?TX.find(t=>(t.c.length>9&&k.includes(t.c))||new RegExp('(^|\\D)'+t.b+'(\\D|$)').test(s)):undefined)||NGM(s)}
const ton=x=>x[5]>0?`Còn ${so(x[5])} ${esc(x[6])}`:`Tồn ${so(x[5])}`;
// Mã giảm giá cho đúng món này, tính bằng calc.js của CTKM Guide
let NOI='mb';try{const k=localStorage.getItem('ctkm-noi');if(/^(mb|mn|on)$/.test(k))NOI=k}catch{}
const KH=[['Khách Mới','0–1 bill',0],['Khách Quen','2–4 bill',2],['Khách Thân','từ 5 bill',5]];
const nay=()=>{const n=new Date,p=v=>String(v).padStart(2,'0');return`${n.getFullYear()}-${p(n.getMonth()+1)}-${p(n.getDate())}`},dm=d=>d.slice(8)+'/'+d.slice(5,7);
const buoc=a=>`<ol>${a.map(x=>`<li>${x}</li>`).join('')}</ol>`;
function nhap(p){const o=p.op;return o?`<details><summary>Cách nhập trên Odoo máy tính</summary>${buoc(OP.may(o))}</details><details><summary>Cách nhập trên app HRM POS</summary>${buoc(OP.app(o))}</details>`:`<details><summary>Cách nhập</summary>${buoc(p.hd[0].s)}</details>`}
const dk=ps=>`<details><summary>Điều kiện</summary>${ps.map(p=>`<p><b>CT${p.no}. ${p.n}.</b> ${p.ai} ${p.gi} ${p.dau} Mức: ${p.muc} ${p.gh}${p.no_.length?' Không áp dụng: '+p.no_.join('; ')+'.':''}</p>`).join('')}<p>${ps[0].cong}</p></details>`;
const dong=(t,n,v,f)=>`<li><span>${t}<small>${n}</small></span><span><b class="${v?'':'ko'}">${v||'Không giảm'}</b>${f?`<small>${f}</small>`:''}</span></li>`;
function giam(x){const p=PG.get(x[1].toUpperCase());if(!p)return x[5]===null&&/^(vt|b)$/.test(x[16])?'<p>Mã này cũng không có trong danh sách giảm giá theo sản phẩm.</p>':'';const g=x[7]&&!x[8]?Math.round(x[7]*(1-p/100)):0;
 return`<section class="km do"><div class="kh"><h3>Giảm giá sản phẩm</h3><b>−${so(p)}%</b></div>${g?`<p class="sau"><s>${vnd(x[7])}</s> còn <b>${vnd(g)}</b></p>`:x[8]?`<p>File tồn ghi hai giá, hỏi lại giá áp dụng rồi mới trừ ${so(p)}%.</p>`:''}<p class="mut">Giảm trên tổng giá trị sản phẩm. Chưa có thông báo được dùng thêm KHACH27 hay voucher, hỏi Marketing trước khi báo khách.</p></section>`}
function ctkm(x){const loai=x[16],d=nay(),tl=x[9],o=[],tet=tetCua(x[1]),c=m=>calc({date:d,k:NOI,b:0,g:0,cn:0,...m}).bills[0]?.c[0];
 if(loai==='x')return'';
 const trong=id=>by[id].win.some(([a,b])=>d>=a&&(!b||d<=b));
 if(loai==='c'){if(trong('ct6'))o.push(`<section class="km"><div class="kh"><h3>Mọi khách</h3><b>−150.000đ</b></div><p>Mỗi sản phẩm, lập đơn chỉ có mẫu này.</p>${skuRow('Chọn CTKM','KGBG_canhan_hoa')}<p class="mut">Không nhập mã voucher.</p>${dk([by.ct6])}${nhap(by.ct6)}</section>`)}
 else if(loai!=='tet'&&trong('ct1')&&(!x[7]||x[7]>1e5)){const chi=/^[gq]$/.test(loai),m=chi?{g:tl}:{nt:true};
  o.push(`<section class="km"><div class="kh"><h3>Mã theo nhóm khách</h3></div>${skuRow('Chương trình','KHACH27')}${skuRow('Nhập mã','KHACH27')}<ul>${KH.map(k=>{const t=c({...m,b:k[2]});
   if(k[2]&&loai==='u')return dong(k[0],k[1],'Kiểm tra trên Odoo',`${k[2]>4?100:50}.000đ mỗi chỉ nếu tính là vàng tích luỹ`);
   return dong(k[0],k[1],t?'−'+vnd(t.v):'',t?(k[2]||(t.id==='ct2'&&t.v>5e4)?`${k[2]>4?100:50}.000đ mỗi chỉ`:'mỗi bill'):chi?'bill cần từ 0,1 chỉ':'')}).join('')}${dong('Khách VIP','có mã riêng','','không dùng KHACH27')}</ul>${chi?`<p class="mut">Tính cho 1 món ${so(tl)} chỉ.</p>`:''}${NOI==='on'&&chi?'<p class="mut">Mức Khách Quen, Khách Thân chỉ có ở cửa hàng và Socom.</p>':''}${dk([by[NOI==='mn'?'ct2':'ct1'],by.ct3,by.ct4])}${nhap(by.ct1)}</section>`)}
 if(tet){const b=BST.find(y=>y.id===tet[0]),mo=c({po:true})&&(d>'2027-02-01'?b.id==='tp':d>=b.open&&d<=b.close);
  if(mo)o.push(`<section class="km"><div class="kh"><h3>Khách đặt trước</h3><b>−100.000đ</b></div><p>Mỗi bill cọc mẫu Tết. Hẹn nhận từ ${dm(d>'2027-02-01'?'2027-02-15':tet[4]>tet[5]?tet[4]:tet[5])}.</p>${skuRow('Chương trình','Tet_2027')}${skuRow('Nhập mã','TET2027')}${dk([by.ct5])}${nhap(by.ct5)}</section>`);
  if(trong('ct12'))o.push(`<section class="km"><div class="kh"><h3>Khách VIP, mẫu Tết</h3><b>−150.000đ</b></div><p>Mỗi bill, mua ngay hoặc đặt trước.</p>${skuRow('Chương trình','Tet_VIP_2027')}<p class="mut">${by.ct12.vcNote}</p>${dk([by.ct12])}${nhap(by.ct12)}</section>`)}
 const v=[];if(loai!=='tet'){if(trong('ct7')&&NOI!=='on'&&(!x[7]||x[7]>=15e5))v.push(['ct7','Mã PRE50 (nhận hàng pre-order)','−50.000đ','món mua thêm từ 1.500.000đ']);
  if(trong('ct8'))v.push(['ct8','Voucher App Sổ Vàng','−100.000đ','khách đăng ký App lần đầu']);
  if(trong('ct9')&&loai==='g')v.push(['ct9','Voucher tháng 3','−'+vnd(8e4*tl),'80.000đ mỗi chỉ'])}
 if(v.length)o.push(`<section class="km"><div class="kh"><h3>Khách đang có voucher</h3></div><ul>${v.map(y=>dong(y[1],by[y[0]].pend?'chưa cài xong trên hệ thống':'chọn Nhanhang_Tet, nhập mã của khách',y[2],y[3])).join('')}</ul><p class="mut">Chỉ dùng một mức cao nhất, không cộng với mã khác.</p></section>`);
 return`<div class="kmd"><h3 class="kt">Mã giảm giá</h3><div class="noi" role="group" aria-label="Nơi bán">${[['mb','Miền Bắc'],['mn','Miền Nam'],['on','Web, Socom']].map(n=>`<button class="ch${NOI===n[0]?' on':''}" data-noi="${n[0]}" data-mon="${esc(x[1])}" aria-pressed="${NOI===n[0]}">${n[1]}</button>`).join('')}</div>${o.join('')||'<p>Hôm nay không có chương trình nào áp dụng cho món này.</p>'}</div>`}
const skuRow=(l,c)=>`<button class="sku" data-copy="${esc(c)}" aria-label="Sao chép ${esc(c)}"><i>${l}</i><b>${esc(c)}</b><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11"/><path d="M5 15H4V4h11v1"/></svg></button>`;
function the({x}){const d=[['Giá bán TG',x[8]?vnd(x[8]):''],['Chất liệu',x[4]],['Trọng lượng',x[9]?so(x[9])+' chỉ':''],[/^Bạc/.test(x[4])?'Trọng lượng bạc':'Trọng lượng vàng',x[10]&&x[10]!==x[9]?so(x[10])+' chỉ':''],['Tiền công',x[11]?vnd(x[11]):''],['Đá chủ',x[12]],['Màu',x[14]],['Dành cho',x[13]]].filter(r=>r[1]);
 return`<div class="tk"><small>${esc(x[15])}</small><h2>${esc(x[2])}</h2><div class="tkh"><b>${x[7]?vnd(x[7]):x[5]===null?'':'Không có giá'}</b><em class="${x[5]>0?'':'het'}">${x[5]===null?'Chưa rõ tồn':ton(x)}</em></div>${/24K/.test(x[4])&&x[7]&&!x[17]?`<p class="mut">Giá theo giá vàng ngày ${TONN}. Giá vàng đổi thì tính lại trước khi báo khách.</p>`:''}${x[5]===null?`<p class="mut">Mã này không có trong file tồn ngày ${TONN}. Xem tồn và giá trên Odoo.</p>`:''}${giam(x)}${ctkm(x)}<h3 class="kt">Thông tin sản phẩm</h3>${skuRow('Mã hàng',x[1])}${x[0]?skuRow('Mã vạch',x[0]):''}<dl>${d.map(r=>`<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl></div>`}
function ve(){const q=T.q,k=chuan(q),d=q&&dung(q),h=$('#tkq'),qn=T.quet?'<button class="cta r" id="tq2">Quét mã khác</button>':'';
 $('#tx').hidden=!q;$('.bar').hidden=!!d;document.querySelectorAll('.bar .ch').forEach(b=>{const on=b.dataset.tl===T.l;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 if(d){h.innerHTML=the(d)+qn;return}
 const w=fold(q).split(/\s+/).filter(Boolean);
 const r=TX.filter(t=>(!T.l||t.x[3]===T.l)&&(!q||(k.length>2&&/\d/.test(k)&&(t.b.includes(k)||t.c.includes(k)))||w.every(a=>t.f.includes(a)||(chuan(a).length>1&&t.c.includes(chuan(a))))));
 h.innerHTML=r.length?`<div class="hd"><h2>${so(r.length)} mã</h2></div><div class="tl">${r.slice(0,T.n).map(t=>`<button data-tma="${t.b}" aria-expanded="false"><span><b>${esc(t.x[2])}</b><small>${esc(t.x[1])}</small><small>${[t.b,t.x[4],t.x[9]?so(t.x[9])+' chỉ':''].filter(Boolean).join(', ')}</small></span><span class="g"><em>${t.x[7]?vnd(t.x[7]):''}</em><small>${PG.has(t.x[1].toUpperCase())?`<i>−${so(PG.get(t.x[1].toUpperCase()))}%</i> `:''}${ton(t.x)}</small></span></button>`).join('')}</div>${r.length>T.n?`<button class="cta" id="tthem">Xem thêm ${Math.min(40,r.length-T.n)} mã</button>`:''}`
 :`<div class="tk"><h2>Không có mã này trong file tồn</h2><p>${T.quet?'Mã vừa quét':'Đang tìm'}: <b>${esc(q)}</b>. ${T.l?'Đang lọc theo loại hàng, thử chọn Tất cả. ':''}File chốt ngày ${TONN}, hàng nhập sau ngày này chưa có.${T.quet&&/^\d+$/.test(q)?' Hãy thử quét mã QR trên tem: QR có mã hàng nên tra được mức giảm của mọi cửa hàng.':''}</p></div>${qn}`}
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
 else if(t.id==='tquet'||t.id==='tq2')moQuet();else if(t.id==='qdong')dongQuet();
 else if(t.id==='tx'){T.q=$('#tq').value='';T.quet=0;T.n=20;ve();$('#tq').focus()}
 else if(t.id==='tthem'){T.n+=40;ve()}
 else if(t.dataset.tl!==undefined){T.l=t.dataset.tl;T.n=20;ve()}
 else if(t.dataset.tma){const s=t.nextElementSibling,mo=s?.classList.contains('tk');document.querySelectorAll('.tl .tk').forEach(y=>y.remove());document.querySelectorAll('.tl>button').forEach(y=>y.setAttribute('aria-expanded',false));if(!mo){t.insertAdjacentHTML('afterend',the(TX.find(y=>y.b===t.dataset.tma)));t.setAttribute('aria-expanded',true)}}});
$('.bar').innerHTML=LH.map(l=>`<button class="ch" data-tl="${l[0]}">${l[1]}</button>`).join('');
$('#tn').textContent=`${so(TON.length)} mã trong file tồn ngày ${TONN}.`;
const go=d=>{if(d?.T){T=d.T;$('#tq').value=T.q}ve()};window.claude?.hot?.snapshot?.(()=>({T}));window.claude?.hot?.ready?window.claude.hot.ready(go):go();
if('serviceWorker'in navigator&&/github\.io$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
}

// BTMH Tra mã: gõ mã, tên hoặc quét camera, đối chiếu báo cáo tồn. Dữ liệu trong ton.js đã mã hoá, mở bằng mã truy cập
{
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
const chuan=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,''),so=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:4}),vnd=n=>so(Math.round(n))+'đ';
const LH=[['','Tất cả'],['n','Nhẫn'],['c','Nhẫn cưới'],['b','Bông tai'],['m','Mặt dây'],['d','Dây cổ, kiềng'],['v','Vòng, lắc'],['r','Charm'],['t','Tích trữ, quà tặng'],['p','Phong thủy, phụ kiện'],['k','Bao bì, khác']];
let T={q:'',l:'',n:20,quet:0};
let TON=[],TONN='',TX=[];
const nap=d=>{({TON,TONN}=d);TX=TON.map(x=>({x,b:x[0],c:chuan(x[1]),f:fold([x[2],x[4],x[12],x[13],x[14],x[15]].join(' '))}));};
// Tìm đúng một món: trùng mã vạch hoặc mã hàng, kể cả khi tem chứa thêm chữ
function dung(s){const k=chuan(s);if(!k)return;return TX.find(t=>t.b===k||t.c===k)||(k.length>12?TX.find(t=>(t.c.length>9&&k.includes(t.c))||new RegExp('(^|\\D)'+t.b+'(\\D|$)').test(s)):undefined)}
const ton=x=>x[5]>0?`Còn ${so(x[5])} ${esc(x[6])}`:`Tồn ${so(x[5])}`;
const skuRow=(l,c)=>`<button class="sku" data-copy="${esc(c)}" aria-label="Sao chép ${esc(c)}"><i>${l}</i><b>${esc(c)}</b><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11"/><path d="M5 15H4V4h11v1"/></svg></button>`;
function the({x}){const d=[['Giá bán TG',x[8]?vnd(x[8]):''],['Chất liệu',x[4]],['Trọng lượng',x[9]?so(x[9])+' chỉ':''],[/^Bạc/.test(x[4])?'Trọng lượng bạc':'Trọng lượng vàng',x[10]&&x[10]!==x[9]?so(x[10])+' chỉ':''],['Tiền công',x[11]?vnd(x[11]):''],['Đá chủ',x[12]],['Màu',x[14]],['Dành cho',x[13]]].filter(r=>r[1]);
 return`<div class="tk"><small>${esc(x[15])}</small><h2>${esc(x[2])}</h2><div class="tkh"><b>${x[7]?vnd(x[7]):'Không có giá'}</b><em class="${x[5]>0?'':'het'}">${ton(x)}</em></div>${/24K/.test(x[4])&&x[7]?`<p class="mut">Giá theo giá vàng ngày ${TONN}. Giá vàng đổi thì tính lại trước khi báo khách.</p>`:''}${skuRow('Mã hàng',x[1])}${skuRow('Mã vạch',x[0])}<dl>${d.map(r=>`<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl></div>`}
function ve(){const q=T.q,k=chuan(q),d=q&&dung(q),h=$('#tkq'),qn=T.quet?'<button class="cta r" id="tq2">Quét mã khác</button>':'';
 $('#tx').hidden=!q;$('.bar').hidden=!!d;document.querySelectorAll('.bar .ch').forEach(b=>{const on=b.dataset.tl===T.l;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 if(d){h.innerHTML=the(d)+qn;return}
 const w=fold(q).split(/\s+/).filter(Boolean);
 const r=TX.filter(t=>(!T.l||t.x[3]===T.l)&&(!q||(k.length>2&&/\d/.test(k)&&(t.b.includes(k)||t.c.includes(k)))||w.every(a=>t.f.includes(a)||(chuan(a).length>1&&t.c.includes(chuan(a))))));
 h.innerHTML=r.length?`<div class="hd"><h2>${so(r.length)} mã</h2></div><div class="tl">${r.slice(0,T.n).map(t=>`<button data-tma="${t.b}" aria-expanded="false"><span><b>${esc(t.x[2])}</b><small>${esc(t.x[1])}</small><small>${[t.b,t.x[4],t.x[9]?so(t.x[9])+' chỉ':''].filter(Boolean).join(', ')}</small></span><span class="g"><em>${t.x[7]?vnd(t.x[7]):''}</em><small>${ton(t.x)}</small></span></button>`).join('')}</div>${r.length>T.n?`<button class="cta" id="tthem">Xem thêm ${Math.min(40,r.length-T.n)} mã</button>`:''}`
 :`<div class="tk"><h2>Không có mã này trong file tồn</h2><p>${T.quet?'Mã vừa quét':'Đang tìm'}: <b>${esc(q)}</b>. ${T.l?'Đang lọc theo loại hàng, thử chọn Tất cả. ':''}File chốt ngày ${TONN}, hàng nhập sau ngày này chưa có.</p></div>${qn}`}
// Quét camera. Thư viện đọc mã (zxing) chỉ tải khi bấm Quét mã, sau đó dùng được khi mất mạng
let QC=null,ZX;
const napZX=()=>ZX=ZX||new Promise((ok,no)=>{const s=document.createElement('script');s.src='zxing.js';s.onload=()=>{ZXingWASM.prepareZXingModule({overrides:{locateFile:()=>new URL('zxing.wasm',location.href).href},fireImmediately:true}).then(ok,no)};s.onerror=no;document.head.append(s)}).catch(e=>{ZX=null;throw e});
const docMa=async im=>(await ZXingWASM.readBarcodes(im,{formats:['Code128','Code39','Code93','EAN13','EAN8','ITF','QRCode','DataMatrix'],tryHarder:true,maxNumberOfSymbols:4})).filter(r=>r.isValid&&r.text).map(r=>r.text.trim());
// Mã vạch chỉ đọc được khi gần thẳng, nên xoay thử nhiều góc để tem nằm xéo vẫn đọc được (QR không cần)
const GOC=[0,45,0,60,30,75,15];
function xoay(im,sx,sy,w,h,g,to){const s=Math.min(1,to/Math.max(w,h)),a=g*Math.PI/180,c=Math.cos(a),n=Math.sin(a),W=w*s,H=h*s,cv=xoay.c=xoay.c||document.createElement('canvas'),x=cv.getContext('2d',{willReadFrequently:true});cv.width=Math.ceil(W*c+H*n);cv.height=Math.ceil(W*n+H*c);x.fillStyle='#888';x.fillRect(0,0,cv.width,cv.height);x.translate(cv.width/2,cv.height/2);x.rotate(a);x.drawImage(im,sx,sy,w,h,-W/2,-H/2,W,H);return x.getImageData(0,0,cv.width,cv.height)}
async function docAnh(f){const im=await new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(f)}),W=im.naturalWidth,H=im.naturalHeight;try{for(const to of[2560,1280])for(const g of[0,45,60,30,75,15]){if(!QC)return[];const r=await docMa(xoay(im,0,0,W,H,g,to));if(r.length)return r;await new Promise(k=>setTimeout(k))}return[]}finally{URL.revokeObjectURL(im.src)}}
function dongQuet(){if(!QC)return;const c=QC;QC=null;clearTimeout(c.h);c.st?.getTracks().forEach(t=>t.stop());c.el.remove();document.body.style.overflow='';$('#tquet')?.focus({preventScroll:true})}
function nhanMa(ds){const m=ds.find(dung)||ds[0],d=dung(m);dongQuet();navigator.vibrate?.(60);T={q:d?d.b:m,quet:1,l:'',n:20};$('#tq').value=T.q;ve();scrollTo(0,0)}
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
 else if(t.id==='tquet'||t.id==='tq2')moQuet();else if(t.id==='qdong')dongQuet();
 else if(t.id==='tx'){T.q=$('#tq').value='';T.quet=0;T.n=20;ve();$('#tq').focus()}
 else if(t.id==='tthem'){T.n+=40;ve()}
 else if(t.dataset.tl!==undefined){T.l=t.dataset.tl;T.n=20;ve()}
 else if(t.dataset.tma){const s=t.nextElementSibling,mo=s?.classList.contains('tk');document.querySelectorAll('.tl .tk').forEach(y=>y.remove());document.querySelectorAll('.tl>button').forEach(y=>y.setAttribute('aria-expanded',false));if(!mo){t.insertAdjacentHTML('afterend',the(TX.find(y=>y.b===t.dataset.tma)));t.setAttribute('aria-expanded',true)}}});
$('.bar').innerHTML=LH.map(l=>`<button class="ch" data-tl="${l[0]}">${l[1]}</button>`).join('');
// Khoá: mã truy cập -> PBKDF2 -> AES-GCM. Máy nào nhập đúng thì nhớ khoá, lần sau tự mở
const u8=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)),b64=u=>btoa(String.fromCharCode(...u)),KN='tracma-khoa';
async function mo(raw){const k=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);nap(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u8(GOI.iv)},k,u8(GOI.d)))));
 $('#kh').hidden=true;$('main').hidden=false;$('#tn').textContent=`${so(TON.length)} mã trong file tồn ngày ${TONN}.`;ve()}
$('#kh').addEventListener('submit',async e=>{e.preventDefault();const b=$('#kb'),l=$('#kl'),m=chuan($('#ki').value);if(!m)return;b.disabled=true;b.textContent='Đang mở…';l.textContent='';
 try{const p=await crypto.subtle.importKey('raw',new TextEncoder().encode(m),'PBKDF2',false,['deriveBits']),raw=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:u8(GOI.s),iterations:GOI.n},p,256));await mo(raw);try{localStorage.setItem(KN,b64(raw))}catch{}}
 catch{l.textContent='Mã chưa đúng. Kiểm tra lại từng ký tự.'}b.disabled=false;b.textContent='Mở trang'});
(async()=>{let k;try{k=localStorage.getItem(KN)}catch{}if(k)try{return await mo(u8(k))}catch{}$('#kh').hidden=false;$('#ki').focus()})();
if('serviceWorker'in navigator&&/github\.io$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
}

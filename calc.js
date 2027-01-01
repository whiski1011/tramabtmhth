// Tính mức giảm cho từng bill. Trả về danh sách bill nên lập.
function calc(s){
 const d=s.date,inn=(a,b)=>d>=a&&d<=b,K=1000,out=[],off=[];
 const other=s.other||s.nt||s.ts24||s.tsvt;const kgb=+s.g||0;let g=kgb,cn=+s.cn||0;const mua=inn('2027-01-01','2027-02-28');
 if(cn){if(mua)out.push({t:'KGBG cá nhân hoá',c:[{id:'ct6',v:150*K*cn,f:`150.000đ × ${cn} sản phẩm`}]});else{g+=cn;off.push('KGBG cá nhân hoá (CT6) chỉ áp dụng 01/01–28/02.')}}
 const po=inn('2026-12-31','2027-01-18')||(inn('2027-02-06','2027-02-10')&&s.k==='on');
 const v12=s.vip&&inn('2026-12-31','2027-02-28'),pre=v12?{id:'ct12',v:150*K,f:'150.000đ mỗi bill, khách VIP'}:{id:'ct5',v:100*K,f:'100.000đ mỗi bill'};
 if(s.vip&&s.tn)v12?out.push({t:'Mẫu Tết mua trực tiếp',c:[pre]}):off.push('Khách VIP mua trực tiếp mẫu Tết được giảm (CT12) từ 31/12 đến 28/02.');
 if(s.po||s.pj){if(po){if(s.po)out.push({t:'Đơn cọc tích trữ (pre-order)',c:[pre],gift:1});if(s.pj)out.push({t:'Đơn chế tác trang sức (pre-order)',c:[pre],gift:1})}
  else off.push(inn('2027-02-06','2027-02-10')?'Pre-order 06–10/02 chỉ mở trên website.':'Ngày này không nhận pre-order (chỉ mở 31/12–18/01, và 06–10/02 trên website).')}
 if(g>0||other){const c=[],q=g.toLocaleString('vi-VN');
  if(mua&&s.vip)off.push('Khách VIP có mã riêng không dùng KHACH27 (CT1 đến CT4), chỉ được giảm mẫu Tết (CT12) và KGBG cá nhân hoá (CT6).');
  else if(mua){
   if(s.b<=1){if(s.pre)off.push('Khách Mới chỉ được giảm cho đơn bán ngay, hàng có sẵn.');
    else if(s.k==='mn'){const a=50*K*g;c.push(a>50*K?{id:'ct2',v:a,f:`50.000đ × ${q} chỉ`}:{id:'ct2',v:50*K,f:'50.000đ mỗi bill'})}else c.push({id:'ct1',v:50*K,f:'50.000đ mỗi bill'})}
   else{const r=s.b>=5?100:50,id=s.b>=5?'ct4':'ct3';g>=.1?c.push({id,v:r*K*g,f:`${r}.000đ × ${q} chỉ`}):off.push(g>0?`${id.toUpperCase()} áp dụng từ 0,1 chỉ.`:`${id.toUpperCase()} chỉ tính cho vàng tích luỹ và KGBG, không tính trang sức, nhẫn tròn trơn 24K và vàng SJC.`)}
  }
  if(s.v7){if(!inn('2027-01-10','2027-02-28'))off.push('Voucher bán thêm (CT7) dùng 10/01–28/02.');else if(s.k==='on')off.push('Voucher bán thêm (CT7) chỉ dùng tại cửa hàng.');else if(!s.big)off.push('Voucher bán thêm (CT7) cần bill từ 1.500.000đ.');else c.push({id:'ct7',v:50*K,f:'50.000đ, voucher nhận hàng'})}
  if(s.v8)inn('2027-01-20','2027-03-31')?c.push({id:'ct8',v:100*K,f:'100.000đ, voucher App'}):off.push('Voucher App (CT8) dùng 20/01–31/03.');
  if(s.v9)inn('2027-03-01','2027-03-31')?kgb>0?c.push({id:'ct9',v:80*K*kgb,f:`80.000đ × ${kgb.toLocaleString('vi-VN')} chỉ Kim Gia Bảo tích luỹ`}):off.push('Voucher tháng 3 (CT9) chỉ áp dụng cho Kim Gia Bảo tích luỹ.'):off.push('Voucher tháng 3 (CT9) dùng 01–31/03.');
  c.sort((a,b)=>b.v-a.v);out.push({t:s.pre?'Đơn đặt trước':'Hàng mua ngay',c})}
 return{bills:out,off,sum:out.reduce((a,b)=>a+(b.c[0]?.v||0),0)}}
if(typeof module!=='undefined')module.exports={calc};

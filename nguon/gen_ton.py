# Đổi báo cáo tồn kho Excel thành ton.js:  TRA_MA=... python3 nguon/gen_ton.py bao_cao.xlsx   (chạy ở thư mục gốc của repo)
import sys,re,json,hashlib,os,openpyxl
R=list(openpyxl.load_workbook(sys.argv[1],data_only=True).active.iter_rows(values_only=True))
h=next(i for i,r in enumerate(R) if 'Mã vạch' in r);C={n:i for i,n in enumerate(R[h]) if n}
ngay=next(re.search(r'\d\d/\d\d/\d{4}',str(c))[0] for r in R[:h] for c in r if c and re.search(r'\d\d/\d\d/\d{4}',str(c)))
LOAI=dict(N1='n',N2='n',CK='c',CN='c',CY='c',BT='b',MA='m',D1='d',D2='d',KX='d',LT='v',VT='v',VX='v',LC='v',CH='r')
def ten(n):
    n=re.sub(r'\s+',' ',n).strip();n=re.sub(r'\s*-\s*41\.7$','',n).rstrip(' .')
    n=re.sub(r'\s+(fs|cbs)$','',n);n=re.sub(r'\bPC\b','phong cách',n)
    n=re.sub(r'phong cách ý\b','phong cách Ý',n);n=re.sub(r'(?i)(?<=\S )(kim cương|công nghệ|ngọc trai|thạch anh|nhập khẩu)',lambda m:m[0].lower(),n)
    n=re.sub('V\ufffd+ng','Vàng',n)
    return n[0].upper()+n[1:]
def chat(ham,nhom,tl):
    if not tl:return''
    if nhom in('BA','BC','AT'):return'Bạc '+{'92.5':'925','99.9':'999','999':'999'}.get(ham,ham+('0' if len(ham)==2 else ''))
    return{'41.7':'Vàng 10K','41.6':'Vàng 10K','58.5':'Vàng 14K','75.0':'Vàng 18K','99.9':'Vàng 24K (99,9)','999.9':'Vàng 24K (999,9)','24K':'Vàng 24K (999,9)'}.get(ham,'')
o=[];seen=set()
for r in R[h+1:]:
    g=lambda k:r[C[k]]
    if not g('Mã vạch'):continue
    b,c=str(g('Mã vạch')).strip(),str(g('Mã hàng')).strip();assert b not in seen,b;seen.add(b)
    sl=g('SL C.Kỳ') or 0;gia=round(g('Giá bán') or 0);tg=round(g('Giá bán TG') or 0);nh=g('Nhóm lớn');cl=str(g('Chủng loại'))
    ch=chat(str(g('HamLKL')),nh,g('TT.Lượng'))
    # Cột trọng lượng trong báo cáo là tổng của cả số lượng tồn, chia về từng món
    tl=[round((g(k) or 0)/sl,4) if ch and sl>0 else 0 for k in('TT.Lượng','TL Vàng')]
    l='k' if not gia or nh in('NL','CC','BB','KM','KC') else LOAI.get(cl) or ('p' if nh in('PT','KH') else 't')
    if nh in('PT','KH') and gia:l='p'
    if str(c).startswith(('NL',)) or 'guyên liệu' in str(g('Tên hàng')):l='k'
    da=g('Đá chủ');da='' if da in(None,'Không đá chủ') else da
    o.append([b,c,ten(str(g('Tên hàng'))),l,ch,round(sl,4),str(g('Đ.Vị')).lower(),gia,tg if tg!=gia else 0,tl[0],tl[1],round((g('Tiền Công') or 0)),da,g('Giới tính') or '',g('Màu sắc') or '',g('Tên nhóm lớn').strip()])
o.sort(key=lambda x:x[3]=='k')
# Mã hoá bằng mã truy cập (biến môi trường TRA_MA). Giữ nguyên muối cũ để máy đã mở không phải nhập lại
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
W='';ma=re.sub('[^a-z0-9]','',os.environ['TRA_MA'].lower());assert len(ma)>=10,'Mã truy cập cần từ 10 ký tự'
E=lambda b:base64.b64encode(b).decode();N=600000
cu=re.search(r'"s":"([^"]+)"',open(W+'ton.js').read()) if os.path.exists(W+'ton.js') else None
muoi=base64.b64decode(cu[1]) if cu else os.urandom(16);iv=os.urandom(12)
# [mã vạch, mã hàng, tên, loại, chất liệu, tồn, đơn vị, giá bán, giá bán TG nếu khác, trọng lượng 1 món (chỉ), trọng lượng vàng/bạc, tiền công, đá chủ, giới tính, màu, nhóm]
d=AESGCM(hashlib.pbkdf2_hmac('sha256',ma.encode(),muoi,N)).encrypt(iv,json.dumps(dict(TON=o,TONN=ngay),ensure_ascii=False,separators=(',',':')).encode(),None)
open(W+'ton.js','w').write('// Tạo bằng nguon/gen_ton.py, đã mã hoá\nconst GOI='+json.dumps(dict(s=E(muoi),n=N,iv=E(iv),d=E(d)),separators=(',',':'))+';\n')
v=hashlib.sha256(b''.join(open(W+f,'rb').read() for f in('index.html','style.css','app.js','ton.js'))).hexdigest()[:10]
s=open(W+'sw.js').read();open(W+'sw.js','w').write(re.sub(r"tracma-\w+'",f"tracma-{v}'",s,count=1))
print(ngay,len(o),'mã')

# Lấy CTKM từ repo CTKM Guide và danh sách giảm giá theo sản phẩm. Chạy ở thư mục gốc, sau đó chạy lại gen_ton.py
#   python3 nguon/gen_ctkm.py ../ctkmbtmh DS_giam_gia.xlsx
import sys,re,json,shutil,collections,openpyxl
K=sys.argv[1]+'/nguon/src/';s=open(K+'data.js',encoding='utf-8').read()
open('ctkm.js','w',encoding='utf-8').write(s[:s.index('// Đợt pre-order')]+s[s.index('const LOI='):s.index('const FAQ=')]);shutil.copy(K+'calc.js','calc.js');shutil.copy(K+'hinh.js','hinh.js')
d=collections.defaultdict(list);seen=set()
for a,b in list(openpyxl.load_workbook(sys.argv[2],data_only=True).active.iter_rows(max_col=2,values_only=True))[1:]:
    if not a:continue
    a=str(a).strip().upper();p=round(float(b)*100,1);assert 0<p<100 and a not in seen,a;seen.add(a);d[int(p) if p==int(p) else p].append(a)
# Mã vạch và tên của hàng giảm giá đã có trong CTKM Guide, để quét được cả khi mã không nằm trong file tồn
t=json.loads(re.search(r'const TON=(.*);',open(K+'ton.js',encoding='utf-8').read())[1])
open('giam.js','w',encoding='utf-8').write('// Tạo bằng nguon/gen_ctkm.py. % giảm trên tổng giá trị sản phẩm: các mã hàng\nconst GIAM={\n'+',\n'.join(f'"{p}":"{" ".join(sorted(v))}"' for p,v in sorted(d.items()))+'\n};\n// [mã vạch, mã hàng, tên]\nconst GTEN='+json.dumps([x[:3] for x in t],ensure_ascii=False,separators=(',',':'))+';\n')
print(len(seen),'mã giảm giá',{p:len(v) for p,v in sorted(d.items())})

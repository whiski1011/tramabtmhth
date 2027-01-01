# BTMH Tra mã

Trang chỉ có một việc: tra mã sản phẩm đang giảm giá, đối chiếu báo cáo tồn kho. Hàng không giảm không hiện. Gõ mã, tên hoặc quét mã vạch, QR.

Kết quả kèm % giảm giá theo sản phẩm (`giam.js`) và mã CTKM theo nhóm khách (`ctkm.js`, `calc.js`, lấy từ repo CTKM Guide).

Cập nhật CTKM, danh sách giảm giá: `python3 nguon/gen_ctkm.py <repo CTKM Guide> <file giảm giá.xlsx>`.

Cập nhật tồn: `python3 nguon/gen_ton.py bao_cao.xlsx` chạy sau cùng, rồi đẩy lên.

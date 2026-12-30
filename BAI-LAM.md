# IN4203 - Kiểm tra thực hành - Đề số 01

- Họ và tên: Nguyễn Quốc Vinh
- MSSV: 0024419362
- Lớp: ĐHCNTT24E-IT

## Phần 1. Chức năng đã làm

Ghi "xong", "một phần" hoặc "chưa làm".

| TT | Chức năng | Kết quả |
|---|---|---|
| 1 | Mở ứng dụng | xong |
| 2 | Thẻ homestay | xong |
| 3 | Danh sách | xong |
| 4 | Tìm kiếm | xong |
| 5 | Chi tiết | xong |
| 6 | Đặt phòng | xong |
| 7 | Xác nhận | xong |
| 8 | Cử chỉ | xong |

## Phần 2. Ý tưởng của em

- Tên chức năng: Ưu đãi homestay (lọc, xem mã giảm giá, áp dụng khi đặt phòng) và Kiểm tra tình trạng đặt phòng (kèm lọc theo khu vực).
- Giúp ai, trong việc gì:
  - **Ưu đãi homestay:** Giúp sinh viên và khách thuê phòng dễ nhận biết các homestay đang khuyến mãi, xem mức giảm giá và tự động tính lại giá tạm tính khi đặt phòng.
  - **Kiểm tra tình trạng đặt phòng:** Giúp khách đã đặt phòng tra cứu nhanh đơn theo mã đơn hoặc số điện thoại, theo dõi trạng thái (`Chờ xác nhận`, `Đã xác nhận`, `Đã huỷ`) và huỷ đơn trực tiếp khi cần.
- Dùng kiến thức của bài nào: Bài 3 (component `Chip`, `HomestayCard` nhận props), Bài 4 (điều hướng thêm màn hình `BookingStatus`), Bài 5 (`useState`, `useMemo` lọc danh sách ưu đãi/khu vực và tra cứu đơn đặt phòng trên `FlatList`), Bài 8–9 (`Switch` áp dụng ưu đãi, `ConfirmModal` xác nhận huỷ đơn) và Context API (`BookingsContext` lưu đơn dùng chung giữa các màn hình, tương tự mẫu `CafeGanToi`).
- Cách dùng thử (mở màn hình nào, chạm vào đâu):
  1. **Ưu đãi homestay:** Ở màn hình `Home`, chạm chip **Có ưu đãi** để lọc các homestay đang giảm giá (có nhãn `Ưu đãi -XX%`). Chạm vào một homestay có ưu đãi để xem mã giảm giá và giá sau ưu đãi ở `Detail`, sau đó bấm **Đặt phòng** để bật/tắt công tắc áp dụng ưu đãi và xem giá tạm tính trong form lẫn `Modal` xác nhận.
  2. **Kiểm tra tình trạng đặt phòng:** Sau khi đặt phòng xong (bấm **Đồng ý**), màn hình `Home` sẽ hiện mã đơn mới. Chạm nút **Kiểm tra tình trạng đặt phòng** ở đầu màn hình `Home` để mở màn hình `BookingStatus`, nhập mã đơn (ví dụ đơn mẫu `HS1001`) hoặc số điện thoại, lọc theo trạng thái (`Tất cả`, `Chờ xác nhận`, `Đã xác nhận`, `Đã huỷ`), chạm **Xác nhận đơn** hoặc **Huỷ đặt phòng**.

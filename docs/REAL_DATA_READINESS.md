# Real Data Readiness Audit

Mục tiêu tài liệu này: xác định những phần còn đang là shell/mock và thứ tự cần làm để đưa hệ thống sang vận hành thật.

## Kết luận ngắn

Hiện tại repo đã có:

- Monorepo đầy đủ: `admin-web`, `driver-pwa`, `api`, `prisma`, shared packages
- Prisma schema cho phần lớn entity chính
- Seed demo data
- Typecheck đang pass

Nhưng phần lớn luồng nghiệp vụ vẫn chưa nối vào dữ liệu thật:

- API đa số trả stub `{ implemented: false }`
- Admin web đang dùng dữ liệu mock nội bộ
- Driver PWA mới chỉ là placeholder
- Auth/JWT, phân quyền thực thi, map thật, GPS thật, audit log thật chưa xong

## Gap chính

### 1) API chưa nối DB thật

Các service cốt lõi vẫn là stub:

- Auth
- Vehicles
- Drivers
- Locations
- Dispatch Orders
- GPS
- Expenses
- Maintenance
- Reports
- Organizations
- Users

Điều này có nghĩa là UI hiện tại chưa có backend dữ liệu thật để gọi.

### 2) Admin web vẫn chạy bằng mock data

Các màn hình chính đang đọc từ `src/mock/*`, ví dụ:

- Dashboard
- Map
- Dispatch orders
- Vehicles
- Drivers
- Expenses
- Maintenance

Các trang này chưa fetch từ API, nên chưa thể dùng production data.

### 3) Driver PWA chưa có chức năng vận hành

Hiện driver app chỉ là một màn hình test. Thiếu:

- Login
- Home theo chuyến hiện tại
- Trip detail
- Update trip status
- GPS upload
- Submit expense
- Upload receipt
- Report issue
- Trip history
- Profile

### 4) Bản đồ chưa phải bản đồ thật

Map hiện là layout giả lập theo data mock, chưa có:

- Map provider thật
- Marker thật từ latest location
- Refresh/polling/realtime stream
- Signal status sync
- Directions/navigation

### 5) Auth và RBAC chưa thực thi end-to-end

Repo có enums/permissions/guard scaffolding, nhưng chưa có:

- JWT strategy
- Password verify
- Refresh token storage/rotation
- Request auth middleware hoàn chỉnh
- UI gating theo role thật
- Server-side authorization theo từng action

### 6) Audit log và observability còn thiếu

Schema và API spec có nhắc đến audit logs, nhưng chưa có module thật.

Thiếu thêm:

- Ghi log khi tạo/sửa/xóa/approve/transition
- Trace cho GPS/dispatch events
- Error handling chuẩn hóa

### 7) Upload file chưa có

Expense receipt, issue report, maintenance attachment chưa thấy pipeline storage thật.

## Ưu tiên triển khai

### Phase 1: Nối core data path

1. Implement Prisma CRUD thật cho:
   - auth
   - vehicles
   - drivers
   - locations
   - dispatch orders
   - expenses
   - maintenance
2. Thêm JWT auth end-to-end
3. Gắn RBAC vào controller/action thật
4. Bắt đầu thay mock data ở admin web bằng API data

### Phase 2: Dispatch + GPS thật

1. Implement dispatch order state machine
2. Ghi dispatch order events
3. Persist vehicle location history
4. Đồng bộ latest vehicle location cho map
5. Chọn provider map thật và thay map mock

### Phase 3: Driver PWA vận hành

1. Login
2. Trip home
3. Accept/update trip status
4. GPS upload từ điện thoại
5. Submit expense + receipt upload
6. Report issue

### Phase 4: Reporting và governance

1. Reports thật từ DB
2. Audit logs
3. Monitoring/error handling
4. Permission hardening

## DoD tối thiểu để gọi là "chạy dữ liệu thật"

- Admin web đọc dữ liệu từ API thật
- API đọc/ghi Prisma thật
- Có auth JWT hoạt động
- Có dispatch order workflow thật
- Có latest vehicle location thật trên map
- Driver app gửi GPS thật
- Expense/maintenance không còn là mock
- Audit logs được ghi lại

## Rủi ro cần tránh

- Không làm UI trước khi có API contract rõ ràng
- Không thay map provider trước khi chốt format location payload
- Không implement dispatch status rời rạc, phải có state transition hợp lệ
- Không nối driver app khi auth chưa hoàn chỉnh


# MVP: Ảnh hưởng của kiểu phản hồi AI tới kết quả học lập trình Python

## Cấu trúc
```
index.html  login.html  exercise.html  quiz.html  teacher.html
css/style.css   js/app.js (đề bài, bộ quiz, gọi API)   apps-script/Code.gs
```
Đã gộp: lesson.html (mục "Ôn nhanh" trong exercise), submit.html (nút Nộp bài), dashboard.html (trang index hiển thị tiến độ cá nhân).
Chưa làm: upload ảnh bài làm (cần kho lưu trữ, làm ở bản sau), đăng nhập mật khẩu.

## Google Sheets (tự tạo khi chạy lần đầu)
- **Students**: id, cls, grp (A/B/C), created. Muốn giáo viên gán trước: điền sẵn id, cls, grp.
- **Events**: ts, id, cls, grp, type (login/view/run/submit/quiz/ai), item, value, extra (giây học khi submit).
- **AILog**: ts, id, grp, ex, prompt, response (làm nhật ký prompt cho Phụ lục VI).

## Triển khai (khoảng 1 giờ)
1. Tạo Google Sheet mới → Tiện ích mở rộng → Apps Script → dán `Code.gs`.
2. Cài đặt dự án → Thuộc tính tập lệnh, thêm 3 khóa: `GEMINI_KEY` (API key Google AI Studio), `MODEL` (tên mô hình Gemini còn hoạt động, kiểm tra trên trang tài liệu), `TEACHER_KEY` (mã bạn tự đặt).
3. Triển khai → Ứng dụng web → Thực thi bằng: Tôi; Ai có quyền truy cập: Bất kỳ ai. Chấp nhận cấp quyền, chép URL `/exec`.
4. Dán URL vào dòng đầu `js/app.js` (`API`).
5. Tạo repo GitHub, tải toàn bộ thư mục lên, Settings → Pages → Deploy from branch → main /root. Mở `https://<tên>.github.io/<repo>/login.html`.
6. Thử toàn bộ với 2–3 mã học sinh giả, kiểm tra các sheet có dữ liệu, rồi **xóa dữ liệu thử** trước khi thu thật.

## Thu thập dữ liệu
- Phát mã học sinh ẩn danh (HS01…); bảng đối chiếu mã–tên giữ riêng, ngoài hệ thống.
- Nhóm được gán trên máy chủ (cân bằng theo lớp), học sinh không tự đổi được.
- Dữ liệu thô: teacher.html → "Tải CSV". Điểm bài tập, hoàn thành, số lần hỏi AI, thời gian, quiz trước/sau/trễ đều có sẵn.

## Quy trình thực nghiệm 3 nhóm (gợi ý 6 tuần)
- Tuần 0: phiếu IVa/IVb/IVd, thử nhỏ, kiểm tra trước (`pre`).
- Tuần 1–4: mỗi tuần 1–2 bài tập, 45 phút/buổi, cùng nội dung và thời lượng cho 3 nhóm.
- Tuần 4: kiểm tra sau (`post`), không dùng AI.
- Tuần 6–8: kiểm tra trễ (`late`).
- Phân tích: ANCOVA hoặc Kruskal–Wallis (điểm `late` theo nhóm, kiểm soát `pre`), báo cáo kích thước hiệu ứng.
- Mở rộng bộ quiz lên 15–20 câu/bộ trước khi thu thật.

## Giới hạn cần nêu trong báo cáo
Vòng lặp vô hạn trong code học sinh sẽ làm treo tab (tải lại trang); 3–4 câu quiz mỗi bộ là chưa đủ tin cậy; học sinh có thể dùng AI bên ngoài.

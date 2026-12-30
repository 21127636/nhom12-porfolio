/*
  Interaction: Xem / ẩn chi tiết thành viên

  TRIGGER : người dùng bấm nút (bằng chuột, Enter hoặc Space)
  STATE   : thuộc tính aria-expanded của nút ("true" / "false")
  OUTPUT  : phần chi tiết hiện hoặc ẩn, chữ trên nút đổi theo
*/

// Lấy tất cả nút xem/ẩn chi tiết trên trang
const toggleButtons = document.querySelectorAll('.toggle-details');

toggleButtons.forEach((button) => {
  // aria-controls cho biết nút này điều khiển phần tử nào (theo id)
  const details = document.getElementById(button.getAttribute('aria-controls'));

  // Phòng lỗi: nếu HTML viết sai id thì bỏ qua thay vì làm hỏng cả script
  if (!details) {
    console.warn('Không tìm thấy phần chi tiết cho nút:', button);
    return;
  }

  // Progressive enhancement: HTML mặc định hiện chi tiết và giấu nút.
  // Khi JavaScript chạy được thì mới hiện nút và thu gọn chi tiết.
  button.hidden = false;
  setExpanded(button, details, false);

  // Dùng sự kiện "click" là đủ: thẻ <button> tự biến Enter và Space thành click,
  // nên không cần viết thêm keydown.
  button.addEventListener('click', () => {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    setExpanded(button, details, !isExpanded);
  });
});

// Gom việc cập nhật STATE và OUTPUT vào một hàm,
// để trạng thái và giao diện không bao giờ lệch nhau.
function setExpanded(button, details, expanded) {
  button.setAttribute('aria-expanded', String(expanded));
  details.hidden = !expanded;
  button.textContent = expanded ? 'Ẩn chi tiết' : 'Xem chi tiết';
}

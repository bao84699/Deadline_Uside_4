function deXuatTruyen() {
  const genre = document.getElementById('genreSelect').value;
  const box = document.getElementById('goiYTruyen');
  if (!genre) {
    box.innerHTML = "";
    return;
  }
  const data = {
    "Tình cảm": "💖 Gợi ý: Gió Qua Miền Kí Ức, Nắng Ở Trên Đồi, Lời Hứa Mùa Thu.",
    "Kinh dị": "👻 Gợi ý: Đêm Dài Không Ngủ, Căn Nhà Ma Ám, Bóng Người Sau Cửa.",
    "Phiêu lưu": "🏝️ Gợi ý: Cuộc Hành Trình Vô Tận, Đảo Giấu Vàng, Rừng Thần Bí.",
    "Hài hước": "😂 Gợi ý: Nhật Ký Dở Khóc Dở Cười, Ông Chủ Và Tôi, 1001 Tình Huống Khó Đỡ."
  };
  box.innerHTML = `<p>${data[genre]}</p>`;
}
function deXuatTruyen() {
  const genre = document.getElementById('genreSelect').value;
  const box = document.getElementById('goiYTruyen');
  if (!genre) {
    box.innerHTML = "";
    return;
  }
  const data = {
    "Tình cảm": "💖 Gợi ý: Gió Qua Miền Kí Ức, Nắng Ở Trên Đồi, Lời Hứa Mùa Thu.",
    "Kinh dị": "👻 Gợi ý: Đêm Dài Không Ngủ, Căn Nhà Ma Ám, Bóng Người Sau Cửa.",
    "Phiêu lưu": "🏝️ Gợi ý: Cuộc Hành Trình Vô Tận, Đảo Giấu Vàng, Rừng Thần Bí.",
    "Hài hước": "😂 Gợi ý: Nhật Ký Dở Khóc Dở Cười, Ông Chủ Và Tôi, 1001 Tình Huống Khó Đỡ."
  };
  box.innerHTML = `<p>${data[genre]}</p>`;
}

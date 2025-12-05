document.addEventListener("DOMContentLoaded", function () {

  /* ===== CODE CŨ – GIỮ NGUYÊN ===== */
  const myTicket = document.getElementById("my-ticket");
  const myInfo = document.getElementById("my-info");

  if (myTicket && myInfo) {
    myTicket.addEventListener("mouseenter", () => {
      myInfo.style.color = "white";
    });

    myTicket.addEventListener("mouseleave", () => {
      myInfo.style.color = "#00ff8c";
    });
  }

  // Lấy các input
  const inputName = document.getElementById("name");
  const inputPhone = document.getElementById("phone");
  const inputEmail = document.getElementById("email");
  const inputDob = document.getElementById("dob");
  const genderRadios = document.querySelectorAll('input[name="gender"]');
  const btnSubmit = document.querySelector("#info-list-4 a");

  // Load dữ liệu từ localStorage
  function loadUserInfo() {
    const user = JSON.parse(localStorage.getItem("userInfo"));
    if (!user) return;

    if (inputName) inputName.value = user.name || "";
    if (inputPhone) inputPhone.value = user.phone || "";
    if (inputEmail) inputEmail.value = user.email || "";
    if (inputDob) inputDob.value = user.dob || "";

    genderRadios.forEach(radio => {
      radio.checked = radio.value === user.gender;
    });
  }

  // Validate dữ liệu
  function validateForm() {

    if (!inputName || inputName.value.trim() === "") {
      alert("Vui lòng nhập họ và tên");
      inputName && inputName.focus();
      return false;
    }

    if (!inputPhone || inputPhone.value.trim() === "") {
      alert("Vui lòng nhập số điện thoại");
      inputPhone && inputPhone.focus();
      return false;
    }

    if (!inputEmail || inputEmail.value.trim() === "") {
      alert("Vui lòng nhập email");
      inputEmail && inputEmail.focus();
      return false;
    }

    let genderSelected = false;
    genderRadios.forEach(r => {
      if (r.checked) genderSelected = true;
    });

    if (!genderSelected) {
      alert("Vui lòng chọn giới tính");
      return false;
    }

    return true;
  }

  // Lấy giới tính
  function getSelectedGender() {
    let gender = "";
    genderRadios.forEach(r => {
      if (r.checked) gender = r.value;
    });
    return gender;
  }

  // Lưu thông tin
  function saveUserInfo() {
    const userInfo = {
      name: inputName.value.trim(),
      phone: inputPhone.value.trim(),
      email: inputEmail.value.trim(),
      dob: inputDob.value.trim(),
      gender: getSelectedGender()
    };
    localStorage.setItem("userInfo", JSON.stringify(userInfo));
  }

  // Sự kiện nút Hoàn thành
  if (btnSubmit) {
    btnSubmit.addEventListener("click", function (e) {
      e.preventDefault();

      if (!validateForm()) return;

      saveUserInfo();
      alert("Cập nhật thông tin tài khoản thành công!");
    });
  }

  // Khởi tạo
  loadUserInfo();
});

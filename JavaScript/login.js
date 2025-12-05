$(document).ready(function () {
    let orderDetails = [];

    // Load lại số sản phẩm khác nhau nếu đã có trong localStorage
    if (localStorage.getItem("orderDetails")) {
        orderDetails = JSON.parse(localStorage.getItem("orderDetails"));
        $("#cart-number").text(orderDetails.length);
    }

    // Hàm kiểm tra email
    function checkEmail() {
        var e = document.getElementById("ip-1").value.trim();
        var canhbao = document.getElementsByClassName("bb")[0];
        var check = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!check.test(e)) {
            canhbao.textContent = "Lỗi: " + canhbao.title;
            canhbao.style.display = "inline";
            document.getElementById('ip-1').style.borderColor = "red";
        } else {
            canhbao.textContent = "*";
            canhbao.style.display = "inline";
            document.getElementById('ip-1').style.borderColor = "green";
            return true;
        }
    }

    // Hàm kiểm tra mật khẩu
    function checkPass() {
        var canhbao = document.getElementsByClassName("bb")[1];
        if (document.getElementById("ip-2").value.trim() == "") {
            canhbao.textContent = "Lỗi: " + canhbao.title;
            canhbao.style.display = "inline";
            document.getElementById('ip-2').style.borderColor = "red";
        } else {
            canhbao.textContent = "*";
            canhbao.style.display = "inline";
            document.getElementById('ip-2').style.borderColor = "green";
            return true;
        }
    }

    // Xử lý khi nhấn nút Đăng nhập
    function send(event) {
        event.preventDefault();
        const email = $("#ip-1").val().trim();
        const pass = $("#ip-2").val().trim();

        if (!email || !pass) {
            alert("Vui lòng nhập email và mật khẩu.");
            return;
        }

        // Lấy danh sách người dùng từ localStorage
        const users = JSON.parse(localStorage.getItem("users")) || [];

        // Tìm user khớp
        const foundUser = users.find(u => u.email === email && u.password === pass);

        if (foundUser) {
            alert("Đăng nhập thành công!");

            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("currentUser", JSON.stringify(foundUser));

            // Nếu là admin
            if (foundUser.phone === "0972795272") {
                window.location.href = "admin-user-management.html";
            } else {
                window.location.href = "index.html";
            }
        } else {
            alert("Email hoặc mật khẩu không đúng.");
        }
    }

    // Gán sự kiện cho các input
    $("#ip-1").on("input", checkEmail);
    $("#ip-2").on("input", checkPass);
    $("#form-sm").on("click", send);
});
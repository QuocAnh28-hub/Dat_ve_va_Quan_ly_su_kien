
$(document).ready(function () {

    // ===== Kiểm tra dữ liệu =====
    function checkSDT() {
        const dt = $("#ip-1").val().trim();
        const canhbao = $(".bb")[0];
        const check = /^\d{10}$/;
        if (!check.test(dt)) {
            canhbao.textContent = "Lỗi: " + canhbao.title;
            $("#ip-1").css("border-color", "red");
            return false;
        }
        canhbao.textContent = "*";
        $("#ip-1").css("border-color", "green");
        return true;
    }

    function checkEmail() {
        const e = $("#ip-2").val().trim();
        const canhbao = $(".bb")[1];
        const check = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!check.test(e)) {
            canhbao.textContent = "Lỗi: " + canhbao.title;
            $("#ip-2").css("border-color", "red");
            return false;
        }
        canhbao.textContent = "*";
        $("#ip-2").css("border-color", "green");
        return true;
    }

    function checkPass() {
        const p = $("#ip-3").val().trim();
        const canhbao = $(".bb")[2];
        if (p === "") {
            canhbao.textContent = "Lỗi: " + canhbao.title;
            $("#ip-3").css("border-color", "red");
            return false;
        }
        canhbao.textContent = "*";
        $("#ip-3").css("border-color", "green");
        return true;
    }

    function checkPass2() {
        const canhbao = $(".bb")[3];
        if ($("#ip-4").val().trim() !== $("#ip-3").val().trim()) {
            canhbao.textContent = "Lỗi: " + canhbao.title;
            $("#ip-4").css("border-color", "red");
            return false;
        }
        canhbao.textContent = "*";
        $("#ip-4").css("border-color", "green");
        return true;
    }

    // ===== Xử lý đăng ký =====
    function send(e) {
        e.preventDefault();

        if (!checkSDT() || !checkEmail() || !checkPass() || !checkPass2()) {
            alert("Vui lòng kiểm tra lại thông tin nhập.");
            return;
        }

        const phone = $("#ip-1").val().trim();
        const email = $("#ip-2").val().trim();
        const pass = $("#ip-3").val().trim();

        const users = JSON.parse(localStorage.getItem("users")) || [];
        if (users.some(u => u.email === email)) {
            alert("Email đã tồn tại. Vui lòng chọn email khác.");
            return;
        }

        const newUser = { phone, email, password: pass };
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("currentUser", JSON.stringify(newUser));

        alert("Đăng ký thành công!");
        window.location.href = "login.html";
    }

    // ===== Gán sự kiện =====
    $("#ip-1").on("input", checkSDT);
    $("#ip-2").on("input", checkEmail);
    $("#ip-3").on("input", checkPass);
    $("#ip-4").on("input", checkPass2);
    $("form").on("submit", send);
});

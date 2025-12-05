document.addEventListener("DOMContentLoaded", function () {
    const myEvent = document.getElementById("event-management");
    const myTicket = document.getElementById("ticket-management");
    const myReport = document.getElementById("event-report");

    if (myTicket && myEvent) {
        myEvent.addEventListener("mouseenter", () => myTicket.style.color = "white");
        myEvent.addEventListener("mouseleave", () => myTicket.style.color = "#00ff8c");
    }

    if (myTicket && myReport) {
        myReport.addEventListener("mouseenter", () => myTicket.style.color = "white");
        myReport.addEventListener("mouseleave", () => myTicket.style.color = "#00ff8c");
    }

    const tbody = document.querySelector(".event-table tbody");
    const STORAGE_KEY = "ticketQA_tickets";

    // ================== HÀM XỬ LÝ GIÁ TIỀN ==================
    function parsePriceTextToNumber(text) {
        const digits = text.replace(/[^\d]/g, "");
        return digits ? Number(digits) : 0;
    }

    function formatPrice(n) {
        return Number(n).toLocaleString("vi-VN") + "vnđ";
    }

    // ================== LƯU / TẢI DỮ LIỆU LOCALSTORAGE ==================
    function saveTicketsToLocalStorage() {
        if (!tbody) return;

        const rows = tbody.querySelectorAll("tr");
        const tickets = [];

        rows.forEach(row => {
            const tds = row.children;
            const statusSpan = row.querySelector(".status");

            let status = "active";
            if (statusSpan.classList.contains("closed")) status = "closed";

            const masv = tds[0].textContent.trim();
            const loaive = tds[1].textContent.trim();
            const giaveText = tds[2].textContent.trim();
            const giave = parsePriceTextToNumber(giaveText);
            const soluong = tds[3].textContent.trim();

            tickets.push({
                masv,
                loaive,
                giave,
                soluong,
                status
            });
        });

        localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    }

    function loadTicketsFromLocalStorage() {
        if (!tbody) return;

        const json = localStorage.getItem(STORAGE_KEY);
        if (!json) return;

        let tickets;
        try {
            tickets = JSON.parse(json);
        } catch {
            return;
        }
        if (!Array.isArray(tickets)) return;

        tbody.innerHTML = "";

        tickets.forEach(t => {
            const tr = document.createElement("tr");

            const statusClass = t.status === "closed" ? "closed" : "active";
            const statusText = t.status === "closed" ? "Hủy" : "Mở";
            const disabledCancel = t.status === "closed" ? "disabled" : "";

            tr.innerHTML = `
                <td>${t.masv}</td>
                <td>${t.loaive}</td>
                <td>${formatPrice(t.giave)}</td>
                <td>${t.soluong}</td>
                <td><span class="status ${statusClass}">${statusText}</span></td>
                <td>
                    <button class="btn detail">Xem chi tiết</button>
                    <button class="btn cancel" ${disabledCancel}>Hủy vé</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    loadTicketsFromLocalStorage();

    // ================== POPUP THÊM VÉ MỚI ==================
    const createBtn = document.getElementById("create-new-event");
    const popupCreate = document.getElementById("popup-create-ticket");
    const closePopupCreate = document.getElementById("close-popup");
    const saveBtn = document.getElementById("btn-save-ticket");

    function closeCreateForm() {
        popupCreate.classList.add("hidden");
        document.body.style.overflow = "";
    }

    if (createBtn && popupCreate && closePopupCreate && saveBtn) {
        // MỞ POPUP THÊM VÉ
        createBtn.addEventListener("click", function (e) {
            e.preventDefault();
            popupCreate.classList.remove("hidden");
            document.body.style.overflow = "hidden";
        });

        // ĐÓNG POPUP (NÚT X)
        closePopupCreate.addEventListener("click", closeCreateForm);

        // CLICK RA NGOÀI ĐỂ ĐÓNG
        popupCreate.addEventListener("click", function (e) {
            if (e.target === popupCreate) {
                closeCreateForm();
            }
        });

        // CUỘN CHUỘT NGOÀI FORM ĐỂ ĐÓNG
        document.addEventListener("wheel", function (e) {
            if (!popupCreate || popupCreate.classList.contains("hidden")) return;

            const form = popupCreate.querySelector(".popup-content");
            const rect = form.getBoundingClientRect();

            const mouseX = e.clientX;
            const mouseY = e.clientY;

            const outside =
                mouseX < rect.left ||
                mouseX > rect.right ||
                mouseY < rect.top ||
                mouseY > rect.bottom;

            if (outside) {
                closeCreateForm();
            }
        });

        // LƯU VÉ MỚI
        saveBtn.addEventListener("click", function () {
            const masv = document.getElementById("ve-masv").value.trim();
            const loaive = document.getElementById("ve-loaive").value.trim();
            const giave = document.getElementById("ve-giave").value.trim();
            const soluong = document.getElementById("ve-soluong").value.trim();

            if (!masv || !loaive || !giave || !soluong) {
                alert("Vui lòng nhập đầy đủ thông tin vé!");
                return;
            }

            const newRow = document.createElement("tr");
            newRow.innerHTML = `
                <td>${masv}</td>
                <td>${loaive}</td>
                <td>${formatPrice(giave)}</td>
                <td>${soluong}</td>
                <td><span class="status active">Mở</span></td>
                <td>
                    <button class="btn detail">Xem chi tiết</button>
                    <button class="btn cancel">Hủy vé</button>
                </td>
            `;

            tbody.prepend(newRow);

            popupCreate.querySelectorAll("input").forEach(i => i.value = "");
            closeCreateForm();

            saveTicketsToLocalStorage();

            alert("Thêm vé mới thành công!");
        });
    }

    // ================== POPUP XEM / CHỈNH SỬA VÉ ==================
    const detailPopup = document.getElementById("popup-detail-ticket");
    const closeDetail = document.getElementById("close-ticket-detail");
    const btnUpdate = document.getElementById("btn-update-ticket");

    const fMaSV = document.getElementById("detail-masv");
    const fLoaiVe = document.getElementById("detail-loaive");
    const fGiaVe = document.getElementById("detail-giave");
    const fSoLuong = document.getElementById("detail-soluong");
    const fStatus = document.getElementById("detail-status");

    let editingRow = null;

    // MỞ POPUP CHI TIẾT KHI BẤM "Xem chi tiết"
    if (tbody && detailPopup) {
        tbody.addEventListener("click", function (e) {
            const target = e.target;
            if (!target.classList.contains("detail")) return;

            editingRow = target.closest("tr");
            if (!editingRow) return;

            const tds = editingRow.children;

            const masv = tds[0].textContent.trim();
            const loaive = tds[1].textContent.trim();
            const giaveText = tds[2].textContent.trim();
            const soluong = tds[3].textContent.trim();
            const statusSpan = tds[4].querySelector(".status");

            fMaSV.value = masv;
            fLoaiVe.value = loaive;
            fGiaVe.value = parsePriceTextToNumber(giaveText);
            fSoLuong.value = soluong;

            if (statusSpan.classList.contains("closed")) {
                fStatus.value = "closed";
            } else {
                fStatus.value = "active";
            }

            detailPopup.classList.remove("hidden");
            document.body.style.overflow = "hidden";
        });
    }

    // HÀM ĐÓNG POPUP CHI TIẾT
    function closeDetailForm() {
        detailPopup.classList.add("hidden");
        document.body.style.overflow = "";
    }

    if (detailPopup && closeDetail && btnUpdate) {
        // NÚT X
        closeDetail.addEventListener("click", closeDetailForm);

        // CLICK RA NỀN ĐEN ĐỂ ĐÓNG
        detailPopup.addEventListener("click", function (e) {
            if (e.target === detailPopup) {
                closeDetailForm();
            }
        });

        // CUỘN CHUỘT NGOÀI FORM ĐỂ ĐÓNG
        document.addEventListener("wheel", function (e) {
            if (!detailPopup || detailPopup.classList.contains("hidden")) return;

            const form = detailPopup.querySelector(".popup-content");
            const rect = form.getBoundingClientRect();

            const mouseX = e.clientX;
            const mouseY = e.clientY;

            const outside =
                mouseX < rect.left ||
                mouseX > rect.right ||
                mouseY < rect.top ||
                mouseY > rect.bottom;

            if (outside) {
                closeDetailForm();
            }
        });

        // LƯU THAY ĐỔI
        btnUpdate.addEventListener("click", function () {
            if (!editingRow) return;

            const masv = fMaSV.value.trim();
            const loaive = fLoaiVe.value.trim();
            const giave = fGiaVe.value.trim();
            const soluong = fSoLuong.value.trim();
            const statusVal = fStatus.value;

            if (!masv || !loaive || !giave || !soluong) {
                alert("Vui lòng nhập đầy đủ thông tin vé!");
                return;
            }

            const tds = editingRow.children;
            tds[0].textContent = masv;
            tds[1].textContent = loaive;
            tds[2].textContent = formatPrice(giave);
            tds[3].textContent = soluong;

            const statusSpan = tds[4].querySelector(".status");
            statusSpan.classList.remove("active", "closed");

            if (statusVal === "closed") {
                statusSpan.classList.add("closed");
                statusSpan.textContent = "Hủy";
                const cancelBtn = tds[5].querySelector(".btn.cancel");
                if (cancelBtn) {
                    cancelBtn.disabled = true;
                }
            } else {
                statusSpan.classList.add("active");
                statusSpan.textContent = "Mở";
                const cancelBtn = tds[5].querySelector(".btn.cancel");
                if (cancelBtn) {
                    cancelBtn.disabled = false;
                }
            }

            saveTicketsToLocalStorage();

            alert("Cập nhật vé thành công!");
            closeDetailForm();
        });
    }

    // ================= HỦY VÉ TRỰC TIẾP TRÊN BẢNG =================
    if (tbody) {
        tbody.addEventListener("click", function (e) {
            if (!e.target.classList.contains("cancel")) return;

            const btn = e.target;
            if (btn.disabled) return;

            const row = btn.closest("tr");
            if (!row) return;

            const statusSpan = row.querySelector(".status");

            const ok = confirm("Bạn có chắc chắn muốn hủy vé này không?");
            if (!ok) return;

            statusSpan.classList.remove("active");
            statusSpan.classList.add("closed");
            statusSpan.textContent = "Hủy";

            btn.disabled = true;

            saveTicketsToLocalStorage();
        });
    }
});

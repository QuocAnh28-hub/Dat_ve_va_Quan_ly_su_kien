document.addEventListener("DOMContentLoaded", function () {
    const myEvent = document.getElementById("event-management");
    const myTicket = document.getElementById("ticket-management");
    const myReport = document.getElementById("event-report");

    if (myEvent && myTicket) {
        myTicket.addEventListener("mouseenter", () => myEvent.style.color = "white");
        myTicket.addEventListener("mouseleave", () => myEvent.style.color = "#00ff8c");
    }

    if (myEvent && myReport) {
        myReport.addEventListener("mouseenter", () => myEvent.style.color = "white");
        myReport.addEventListener("mouseleave", () => myEvent.style.color = "#00ff8c");
    }

    let currentStatus = "Tất cả";
    let currentTime = "";

    const tbody = document.querySelector(".event-table tbody");
    const STORAGE_KEY = "ticketQA_events";

    // ============= HÀM LƯU / TẢI DỮ LIỆU LOCALSTORAGE =============

    function saveEventsToLocalStorage() {
        if (!tbody) return;
        const rows = tbody.querySelectorAll("tr");
        const events = [];

        rows.forEach(row => {
            const tds = row.children;
            const statusSpan = row.querySelector(".status");
            let status = "active";
            if (statusSpan.classList.contains("waiting")) status = "waiting";
            else if (statusSpan.classList.contains("closed")) status = "closed";

            events.push({
                ma: tds[0].textContent.trim(),
                loai: tds[1].textContent.trim(),
                tieude: tds[2].textContent.trim(),
                mota: tds[3].textContent.trim(),
                timeDisplay: tds[4].textContent.trim(), // "20:00 - 25/12/2025"
                diadiem: tds[5].textContent.trim(),
                succhua: tds[6].textContent.trim(),
                status: status
            });
        });

        localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    }

    function loadEventsFromLocalStorage() {
        if (!tbody) return;
        const json = localStorage.getItem(STORAGE_KEY);
        if (!json) return;

        let events;
        try {
            events = JSON.parse(json);
        } catch {
            return;
        }
        if (!Array.isArray(events)) return;

        tbody.innerHTML = "";

        events.forEach(ev => {
            const tr = document.createElement("tr");

            let statusClass = "active";
            let statusText = "Mở";
            if (ev.status === "waiting") {
                statusClass = "waiting";
                statusText = "Chờ";
            } else if (ev.status === "closed") {
                statusClass = "closed";
                statusText = "Hủy";
            }

            const disabledCancel = ev.status === "closed" ? "disabled" : "";

            tr.innerHTML = `
                <td>${ev.ma}</td>
                <td>${ev.loai}</td>
                <td>${ev.tieude}</td>
                <td>${ev.mota}</td>
                <td class="event-time">${ev.timeDisplay}</td>
                <td>${ev.diadiem}</td>
                <td>${ev.succhua}</td>
                <td><span class="status ${statusClass}">${statusText}</span></td>
                <td>
                    <button class="btn detail">Xem chi tiết</button>
                    <button class="btn cancel" ${disabledCancel}>Hủy sự kiện</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    // ================== FILTER ==================

    function applyFilters() {
        const now = new Date();
        const rows = document.querySelectorAll(".event-table tbody tr");

        rows.forEach(row => {
            const status = row.querySelector(".status");
            const timeText = row.querySelector(".event-time").textContent.trim();
            const match = timeText.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);

            let eventDate = null;
            if (match) {
                const [_, day, month, year] = match;
                eventDate = new Date(`${year}-${month}-${day}`);
            }

            let show = true;

            if (currentStatus === "Thành công" && !status.classList.contains("active")) show = false;
            if (currentStatus === "Đang chờ duyệt" && !status.classList.contains("waiting")) show = false;
            if (currentStatus === "Đã hủy" && !status.classList.contains("closed")) show = false;

            if (eventDate && currentTime === "Sắp diễn ra" && eventDate < now) show = false;
            if (eventDate && currentTime === "Đã kết thúc" && eventDate >= now) show = false;

            row.style.display = show ? "" : "none";
        });
    }

    const statusLis = document.querySelectorAll("#event-list-2 li");
    statusLis.forEach(li => {
        li.addEventListener("click", function () {
            const selected = this.textContent.trim();

            if (currentStatus === selected) {
                currentStatus = "Tất cả";
                statusLis.forEach(x => x.classList.remove("active-li"));
                const allLi = Array.from(statusLis).find(li => li.textContent.trim() === "Tất cả");
                if (allLi) allLi.classList.add("active-li");
            } else {
                statusLis.forEach(x => x.classList.remove("active-li"));
                this.classList.add("active-li");
                currentStatus = selected;
            }

            applyFilters();
        });
    });

    const timeHeaders = document.querySelectorAll("#event-list-3 h3");
    timeHeaders.forEach(h3 => {
        h3.addEventListener("click", function () {
            const selected = this.textContent.trim();

            if (currentTime === selected) {
                currentTime = "";
                timeHeaders.forEach(x => x.classList.remove("active-time"));
            } else {
                currentTime = selected;
                timeHeaders.forEach(x => x.classList.remove("active-time"));
                this.classList.add("active-time");
            }

            applyFilters();
        });
    });

    currentStatus = "Tất cả";
    currentTime = "";

    const defaultLi = Array.from(statusLis).find(li => li.textContent.trim() === "Tất cả");
    if (defaultLi) defaultLi.classList.add("active-li");

    // TẢI DỮ LIỆU TỪ LOCALSTORAGE (NẾU CÓ) RỒI MỚI FILTER
    loadEventsFromLocalStorage();
    applyFilters();

    // ================= POPUP TẠO SỰ KIỆN MỚI =================
    const createBtn = document.getElementById("create-new-event");
    const popup = document.getElementById("popup-create-event");
    const closePopup = document.getElementById("close-popup");
    const saveBtn = document.getElementById("btn-save-event");

    if (createBtn && popup && closePopup && saveBtn) {

        createBtn.addEventListener("click", function (e) {
            e.preventDefault();
            popup.classList.remove("hidden");
            document.body.style.overflow = "hidden";
        });

        closePopup.addEventListener("click", function () {
            popup.classList.add("hidden");
            document.body.style.overflow = "";
        });

        // Lưu sự kiện mới
        saveBtn.addEventListener("click", function () {
            const ma = document.getElementById("sk-ma").value.trim();
            const loai = document.getElementById("sk-loai").value.trim();
            const tieude = document.getElementById("sk-tieude").value.trim();
            const mota = document.getElementById("sk-mota").value.trim();
            const time = document.getElementById("sk-time").value;
            const diadiem = document.getElementById("sk-diadiem").value.trim();
            const succhua = document.getElementById("sk-succhua").value.trim();

            if (!ma || !loai || !tieude || !mota || !time || !diadiem || !succhua) {
                alert("Vui lòng nhập đầy đủ thông tin!");
                return;
            }

            const date = new Date(time);
            const timeFormat = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) +
                " - " + date.toLocaleDateString("vi-VN");

            // Tạo dòng sự kiện
            const newRow = document.createElement("tr");
            newRow.innerHTML = `
                <td>${ma}</td>
                <td>${loai}</td>
                <td>${tieude}</td>
                <td>${mota}</td>
                <td class="event-time">${timeFormat}</td>
                <td>${diadiem}</td>
                <td>${succhua}</td>
                <td><span class="status active">Mở</span></td>
                <td>
                    <button class="btn detail">Xem chi tiết</button>
                    <button class="btn cancel">Hủy sự kiện</button>
                </td>
            `;

            document.querySelector(".event-table tbody").prepend(newRow);

            popup.classList.add("hidden");
            popup.querySelectorAll("input").forEach(i => i.value = "");

            saveEventsToLocalStorage();

            alert("Thêm sự kiện mới thành công!");
            document.body.style.overflow = "";

            applyFilters();
        });

        // ĐÓNG POPUP KHI ẤN RA NỀN ĐEN
        popup.addEventListener("click", function (e) {
            if (e.target === popup) {
                popup.classList.add("hidden");
                document.body.style.overflow = "";
            }
        });

        // ĐÓNG POPUP KHI CUỘN CHUỘT NGOÀI FORM
        document.addEventListener("wheel", function (e) {
            if (!popup || popup.classList.contains("hidden")) return;

            const form = popup.querySelector(".popup-content");
            const rect = form.getBoundingClientRect();

            const mouseX = e.clientX;
            const mouseY = e.clientY;

            const outside =
                mouseX < rect.left ||
                mouseX > rect.right ||
                mouseY < rect.top ||
                mouseY > rect.bottom;

            if (outside) {
                popup.classList.add("hidden");
                document.body.style.overflow = "";
            }
        });
    }

    // ================= XEM CHI TIẾT + CHỈNH SỬA =================
    const detailPopup = document.getElementById("popup-detail-event");
    const closeDetailPopup = document.getElementById("close-detail-popup");
    const btnUpdate = document.getElementById("btn-update-event");

    const fMa = document.getElementById("detail-ma");
    const fLoai = document.getElementById("detail-loai");
    const fTieuDe = document.getElementById("detail-tieude");
    const fMoTa = document.getElementById("detail-mota");
    const fTime = document.getElementById("detail-time");
    const fDiaDiem = document.getElementById("detail-diadiem");
    const fSucChua = document.getElementById("detail-succhua");
    const fStatus = document.getElementById("detail-status");

    let editingRow = null;

    function toInputTime(text) {
        const m = text.match(/(\d{2}):(\d{2}) - (\d{2})\/(\d{2})\/(\d{4})/);
        if (!m) return "";
        return `${m[5]}-${m[4]}-${m[3]}T${m[1]}:${m[2]}`;
    }

    function fromInputTime(val) {
        const d = new Date(val);
        return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) +
            " - " + d.toLocaleDateString("vi-VN");
    }

    // BẮT NÚT XEM CHI TIẾT (DELEGATION)
    if (tbody && detailPopup) {
        tbody.addEventListener("click", function (e) {
            if (!e.target.classList.contains("detail")) return;

            editingRow = e.target.closest("tr");
            const td = editingRow.children;

            fMa.value = td[0].textContent;
            fLoai.value = td[1].textContent;
            fTieuDe.value = td[2].textContent;
            fMoTa.value = td[3].textContent;
            fTime.value = toInputTime(td[4].textContent);
            fDiaDiem.value = td[5].textContent;
            fSucChua.value = td[6].textContent;

            const status = td[7].querySelector(".status");
            fStatus.value = status.classList.contains("waiting")
                ? "waiting"
                : status.classList.contains("closed")
                ? "closed"
                : "active";

            detailPopup.classList.remove("hidden");
            document.body.style.overflow = "hidden";
        });
    }

    // ĐÓNG POPUP CHI TIẾT
    if (closeDetailPopup && detailPopup) {
        closeDetailPopup.onclick = () => {
            detailPopup.classList.add("hidden");
            document.body.style.overflow = "";
        };

        // ĐÓNG POPUP CHI TIẾT KHI CLICK RA NỀN ĐEN
        detailPopup.addEventListener("click", function (e) {
            if (e.target === detailPopup) {
                detailPopup.classList.add("hidden");
                document.body.style.overflow = "";
            }
        });

        // ĐÓNG POPUP CHI TIẾT KHI LĂN CHUỘT NGOÀI FORM
        document.addEventListener("wheel", function (e) {
            if (!detailPopup || detailPopup.classList.contains("hidden")) return;

            const form = detailPopup.querySelector(".popup-content");
            if (!form) return;

            const rect = form.getBoundingClientRect();
            const mouseX = e.clientX;
            const mouseY = e.clientY;

            const outside =
                mouseX < rect.left ||
                mouseX > rect.right ||
                mouseY < rect.top ||
                mouseY > rect.bottom;

            if (outside) {
                detailPopup.classList.add("hidden");
                document.body.style.overflow = "";
            }
        });
    }

    // LƯU CHỈNH SỬA
    if (btnUpdate) {
        btnUpdate.onclick = () => {
            if (!editingRow) return;

            const td = editingRow.children;

            td[0].textContent = fMa.value;
            td[1].textContent = fLoai.value;
            td[2].textContent = fTieuDe.value;
            td[3].textContent = fMoTa.value;
            td[4].textContent = fromInputTime(fTime.value);
            td[5].textContent = fDiaDiem.value;
            td[6].textContent = fSucChua.value;

            const s = td[7].querySelector(".status");
            s.className = "status " + fStatus.value;
            s.textContent =
                fStatus.value === "active" ? "Mở" :
                fStatus.value === "waiting" ? "Chờ" : "Hủy";

            saveEventsToLocalStorage();

            detailPopup.classList.add("hidden");
            document.body.style.overflow = "";

            alert("Cập nhật sự kiện thành công!");
            applyFilters();
        };
    }

    if (tbody) {
        tbody.addEventListener("click", function (e) {
            if (!e.target.classList.contains("cancel")) return;

            const btn = e.target;
            if (btn.disabled) return;

            const row = btn.closest("tr");
            if (!row) return;

            const statusSpan = row.querySelector(".status");
            const title = row.children[2].textContent.trim();

            const ok = confirm(`Bạn có chắc chắn muốn hủy sự kiện "${title}" không?`);
            if (!ok) return;

            statusSpan.classList.remove("active", "waiting");
            statusSpan.classList.add("closed");
            statusSpan.textContent = "Hủy";

            btn.disabled = true;

            saveEventsToLocalStorage();

            if (typeof applyFilters === "function") {
                applyFilters();
            }
        });
    }
});

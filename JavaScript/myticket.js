$(document).ready(function () {
    let currentStatus = "Tất cả";
    let currentTime = ""; // "Sắp diễn ra" | "Đã kết thúc" | ""

    function applyFilters() {
        const now = new Date();

        $(".event-table tbody tr").each(function () {
            const $row = $(this);
            const status = $row.find(".status");
            const timeText = $row.find(".ticket-time").text().trim();

            const match = timeText.match(/(\d{1,2}) tháng (\d{1,2}), (\d{4})/);
            let eventDate = null;
            if (match) {
                const [_, day, month, year] = match;
                eventDate = new Date(`${year}-${month}-${day}`);
            }

            let show = true;

            // --- Lọc theo trạng thái ---
            if (currentStatus === "Thành công" && !status.hasClass("active")) show = false;
            if (currentStatus === "Đang xử lý" && !status.hasClass("waiting")) show = false;
            if (currentStatus === "Đã hủy" && !status.hasClass("closed")) show = false;

            // --- Lọc theo thời gian ---
            if (eventDate && currentTime === "Sắp diễn ra" && eventDate < now) show = false;
            if (eventDate && currentTime === "Đã kết thúc" && eventDate >= now) show = false;

            $row.toggle(show);
        });
    }

    $("#ticket-list-2 li").on("click", function () {
        $("#ticket-list-2 li").removeClass("active-li");
        $(this).addClass("active-li");
        currentStatus = $(this).text().trim();
        applyFilters();
    });

    $("#ticket-list-3 h3").on("click", function () {
        const selected = $(this).text().trim();

        // Nếu bấm lại cùng 1 trạng thái thì bỏ chọn
        if (currentTime === selected) {
            currentTime = "";
            $("#ticket-list-3 h3").removeClass("active-time");
        } else {
            currentTime = selected;
            $("#ticket-list-3 h3").removeClass("active-time");
            $(this).addClass("active-time");
        }

        applyFilters();
    });

    currentStatus = "Tất cả";
    currentTime = "";

    const defaultLi = $("#ticket-list-2 li").filter(function () {
        return $(this).text().trim() === "Tất cả";
    });
    defaultLi.addClass("active-li");

    applyFilters();
});

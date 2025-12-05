document.addEventListener("DOMContentLoaded", function () {
    const myEvent = document.getElementById("event-management");
    const myTicket = document.getElementById("ticket-management");
    const myReport = document.getElementById("event-report");

    if (myReport && myEvent) {
        myEvent.addEventListener("mouseenter", () => myReport.style.color = "white");
        myEvent.addEventListener("mouseleave", () => myReport.style.color = "#00ff8c");
    }

    if (myReport && myTicket) {
        myTicket.addEventListener("mouseenter", () => myReport.style.color = "white");
        myTicket.addEventListener("mouseleave", () => myReport.style.color = "#00ff8c");
    }
});

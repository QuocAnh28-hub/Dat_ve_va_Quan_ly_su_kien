document.addEventListener("DOMContentLoaded", function () {
    const myUser = document.getElementById("user-management");
    const censorship = document.getElementById("event-censorship");
    const support = document.getElementById("customer-support");
    const revenue = document.getElementById("commission-revenue");

    if (revenue && myUser) {
        myUser.addEventListener("mouseenter", () => {
        revenue.style.color = "white";
        });

        myUser.addEventListener("mouseleave", () => {
        revenue.style.color = "#00ff8c";
        });
    }

    if (revenue && censorship) {
        censorship.addEventListener("mouseenter", () => {
        revenue.style.color = "white";
        });

        censorship.addEventListener("mouseleave", () => {
        revenue.style.color = "#00ff8c";
        });
    }

    if (revenue && support) {
        support.addEventListener("mouseenter", () => {
        revenue.style.color = "white";
        });

        support.addEventListener("mouseleave", () => {
        revenue.style.color = "#00ff8c";
        });
    }
});
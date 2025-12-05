document.addEventListener("DOMContentLoaded", function () {
    const myUser = document.getElementById("user-management");
    const censorship = document.getElementById("event-censorship");
    const support = document.getElementById("customer-support");
    const revenue = document.getElementById("commission-revenue");

    if (censorship && myUser) {
        myUser.addEventListener("mouseenter", () => {
        censorship.style.color = "white";
        });

        myUser.addEventListener("mouseleave", () => {
        censorship.style.color = "#00ff8c";
        });
    }

    if (censorship && support) {
        support.addEventListener("mouseenter", () => {
        censorship.style.color = "white";
        });

        support.addEventListener("mouseleave", () => {
        censorship.style.color = "#00ff8c";
        });
    }

    if (censorship && revenue) {
        revenue.addEventListener("mouseenter", () => {
        censorship.style.color = "white";
        });

        revenue.addEventListener("mouseleave", () => {
        censorship.style.color = "#00ff8c";
        });
    }
});
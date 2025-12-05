document.addEventListener("DOMContentLoaded", function () {
    const myUser = document.getElementById("user-management");
    const censorship = document.getElementById("event-censorship");
    const support = document.getElementById("customer-support");
    const revenue = document.getElementById("commission-revenue");

    if (myUser && censorship) {
        censorship.addEventListener("mouseenter", () => {
        myUser.style.color = "white";
        });

        censorship.addEventListener("mouseleave", () => {
        myUser.style.color = "#00ff8c";
        });
    }

    if (myUser && support) {
        support.addEventListener("mouseenter", () => {
        myUser.style.color = "white";
        });

        support.addEventListener("mouseleave", () => {
        myUser.style.color = "#00ff8c";
        });
    }

    if (myUser && revenue) {
        revenue.addEventListener("mouseenter", () => {
        myUser.style.color = "white";
        });

        revenue.addEventListener("mouseleave", () => {
        myUser.style.color = "#00ff8c";
        });
    }
});
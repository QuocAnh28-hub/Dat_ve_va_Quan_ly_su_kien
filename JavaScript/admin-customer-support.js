document.addEventListener("DOMContentLoaded", function () {
    const myUser = document.getElementById("user-management");
    const censorship = document.getElementById("event-censorship");
    const support = document.getElementById("customer-support");
    const revenue = document.getElementById("commission-revenue");

    if (support && myUser) {
        myUser.addEventListener("mouseenter", () => {
        support.style.color = "white";
        });

        myUser.addEventListener("mouseleave", () => {
        support.style.color = "#00ff8c";
        });
    }

    if (support && censorship) {
        censorship.addEventListener("mouseenter", () => {
        support.style.color = "white";
        });

        censorship.addEventListener("mouseleave", () => {
        support.style.color = "#00ff8c";
        });
    }

    if (support && revenue) {
        revenue.addEventListener("mouseenter", () => {
        support.style.color = "white";
        });

        revenue.addEventListener("mouseleave", () => {
        support.style.color = "#00ff8c";
        });
    }

    const sendBtn = document.getElementById("sendBtn");
    const input = document.getElementById("chatInput");
    const chatBody = document.getElementById("chatBody");

    // Gửi tin nhắn
    sendBtn.addEventListener("click", sendMessage);
    input.addEventListener("keypress", e => {
        if (e.key === "Enter") sendMessage();
    });

    function sendMessage() {
        const text = input.value.trim();
        if (text === "") return;

        const msgDiv = document.createElement("div");
        msgDiv.classList.add("msg", "admin");
        msgDiv.innerHTML = `<p>${text}</p><span class="time">${getTime()}</span>`;
        chatBody.appendChild(msgDiv);

        input.value = "";
        chatBody.scrollTop = chatBody.scrollHeight;

        // Mô phỏng phản hồi từ khách hàng (tùy chọn)
        setTimeout(() => {
        const reply = document.createElement("div");
        reply.classList.add("msg", "customer");
        reply.innerHTML = `<p>Cảm ơn bạn, tôi sẽ kiểm tra lại!</p><span class="time">${getTime()}</span>`;
        chatBody.appendChild(reply);
        chatBody.scrollTop = chatBody.scrollHeight;
        }, 1200);
    }

    function getTime() {
        const now = new Date();
        return now.getHours().toString().padStart(2, "0") + ":" +
            now.getMinutes().toString().padStart(2, "0");
    }
});
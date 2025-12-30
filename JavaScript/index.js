document.addEventListener("DOMContentLoaded", function() {
    const leftImg = document.querySelector("#slide-show-left img");
    const rightImg = document.querySelector("#slide-show-right img");
    const dots = document.querySelectorAll("#control-slide-show a");

    const btnFind = document.getElementById("list-find");
    const btnMenu = document.getElementById("list-menu");

    const headerFindRight = document.getElementById("header-find-right");
    const headerUserRight = document.getElementById("header-user-right");

    const chatbotBtn = document.querySelector("#chatbot a");
    const chatPopup = document.getElementById("chat-popup");
    const chatClose = document.getElementById("chat-close");
    const chatSend = document.getElementById("chat-send");
    const chatInput = document.getElementById("chat-input");
    const chatBody = document.querySelector(".chat-body");

    chatbotBtn.addEventListener("click", (e) => {
        e.preventDefault();
        chatPopup.style.display = "flex";
    });

    chatClose.addEventListener("click", () => {
        chatPopup.style.display = "none";
    });

    chatSend.addEventListener("click", sendMessage);
    chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendMessage();
    });

    function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        const msg = document.createElement("div");
        msg.className = "chat-message user";
        msg.innerHTML = `<div class="bubble">${text}</div>`;
        chatBody.appendChild(msg);

        chatInput.value = "";
        chatBody.scrollTop = chatBody.scrollHeight;

        setTimeout(() => {
            const reply = document.createElement("div");
            reply.className = "chat-message admin";
            reply.innerHTML = `<div class="bubble">Admin đã nhận được tin nhắn của bạn</div>`;
            chatBody.appendChild(reply);
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 800);
    }

    btnFind?.addEventListener("click", () => {
        headerFindRight.classList.toggle("active");

        headerUserRight.classList.remove("active");
    });

    btnMenu?.addEventListener("click", () => {
        headerUserRight.classList.toggle("active");

        headerFindRight.classList.remove("active");
    });

    document.addEventListener("click", (e) => {
        if (
            !btnFind.contains(e.target) &&
            !btnMenu.contains(e.target) &&
            !headerFindRight.contains(e.target) &&
            !headerUserRight.contains(e.target)
        ) {
            headerFindRight.classList.remove("active");
            headerUserRight.classList.remove("active");
        }
    });

    const leftImages = [
        "img/slide-show/SLS_1.png",
        "img/slide-show/SLS_2.png",
        "img/slide-show/SLS_3.png",
        "img/slide-show/SLS_4.png"
    ];

    const rightImages = [
        "img/slide-show/SLS_2.png",
        "img/slide-show/SLS_3.png",
        "img/slide-show/SLS_4.png",
        "img/slide-show/SLS_1.png"
    ];

    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        currentSlide = index;
        leftImg.src = leftImages[index];
        rightImg.src = rightImages[index];
        dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
        });
    }

    function startSlideShow() {
        slideInterval = setInterval(() => {
            currentSlide++;
            if (currentSlide >= leftImages.length) {
                currentSlide = 0;
            }
            showSlide(currentSlide);
        }, 1500);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", (e) => {
        e.preventDefault();
        clearInterval(slideInterval);
        showSlide(index);
        startSlideShow();
        });
    });

    showSlide(0);
    startSlideShow();
});

document.addEventListener("DOMContentLoaded", function() {
  const cards = document.querySelectorAll(".event-card");

  cards.forEach(card => {
    card.addEventListener("click", function() {
      window.location.href = "overview.html";
    });
  });
});
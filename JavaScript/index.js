document.addEventListener("DOMContentLoaded", function() {
    const leftImg = document.querySelector("#slide-show-left img");
    const rightImg = document.querySelector("#slide-show-right img");
    const dots = document.querySelectorAll("#control-slide-show a");

    const btnFind = document.getElementById("list-find");
    const btnMenu = document.getElementById("list-menu");

    const headerFindRight = document.getElementById("header-find-right");
    const headerUserRight = document.getElementById("header-user-right");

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
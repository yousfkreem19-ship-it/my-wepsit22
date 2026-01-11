// تأثير حركة 3D حسب الماوس
document.addEventListener("mousemove", function (e) {
    const cards = document.querySelectorAll(".card");

    let x = (window.innerWidth / 2 - e.pageX) / 25;
    let y = (window.innerHeight / 2 - e.pageY) / 25;

    cards.forEach(card => {
        card.style.transform =
            `rotateY(${x}deg) rotateX(${y}deg)`;
    });
});

// وميض خفيف لاسم الموقع
const title = document.querySelector(".logo-box h1");

setInterval(() => {
    title.style.textShadow =
        `0 0 ${Math.random() * 20 + 10}px white`;
}, 600);

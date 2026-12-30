const heart = document.getElementById("heart");
const intro = document.getElementById("intro");
const gift = document.getElementById("gift");
const again = document.getElementById("again");

heart.addEventListener("click", () => {
  heart.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.35)" }, { transform: "scale(0)" }],
    { duration: 650, easing: "ease-in-out", fill: "forwards" }
  );
  setTimeout(() => {
    intro.classList.add("hidden");
    gift.classList.remove("hidden");
    createConfetti();
  }, 550);
});

again.addEventListener("click", () => {
  gift.classList.add("hidden");
  intro.classList.remove("hidden");
  heart.style.animation = "none";
  void heart.offsetWidth;
  heart.style.animation = "";
});

function createConfetti() {
  const colors = ["#ff7ba8", "#ffd166", "#c9a0dc", "#fff0f5", "#ff477e"];
  for (let i = 0; i < 110; i++) {
    const piece = document.createElement("span");
    const size = Math.random() * 7 + 4;
    piece.style.cssText = `
      position: fixed; z-index: 5; pointer-events: none;
      left: ${Math.random() * 100}vw; top: -15px;
      width: ${size}px; height: ${size * 1.35}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: ${Math.random() > .5 ? "50%" : "2px"};
      opacity: .9;
    `;
    document.body.appendChild(piece);
    const duration = 2200 + Math.random() * 2300;
    const drift = (Math.random() - .5) * 180;
    const animation = piece.animate([
      { transform: "translate3d(0,0,0) rotate(0deg)", opacity: 1 },
      { transform: `translate3d(${drift}px, ${innerHeight + 50}px, 0) rotate(${Math.random() * 650}deg)`, opacity: .1 }
    ], { duration, easing: "cubic-bezier(.2,.65,.4,1)" });
    animation.onfinish = () => piece.remove();
  }
}

// Soft, slowly drifting background stars.
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let stars = [];
function resizeCanvas() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(85, Math.floor(innerWidth / 13)) }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.5 + .3,
    a: Math.random() * .55 + .15,
    speed: Math.random() * .18 + .04
  }));
}
function drawStars() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const s of stars) {
    s.y -= s.speed;
    if (s.y < -3) { s.y = innerHeight + 3; s.x = Math.random() * innerWidth; }
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 206, 229, ${s.a})`;
    ctx.fill();
  }
  requestAnimationFrame(drawStars);
}
addEventListener("resize", resizeCanvas);
resizeCanvas();
drawStars();

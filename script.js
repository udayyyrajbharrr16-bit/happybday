    // APNI 6-7 PHOTOS KE EXACT NAAM AUR NOTES YAHAN LIKHEIN
const PHOTOS = [
  { file: "siya1.jpg", cap: "Tumhari pyari smile", note: "♥" },
  { file: "harshal1.jpg", cap: "Best day together", note: "Tumhare saath har din special hai." },
  { file: "harshal4.jpg", cap: "Cute candid click", note: "aise he hames sath rahena" },
  { file: "siya6.jpg", cap: "Saree", note: "saree mai kya lagti ho bhat pyari lagti ho." },
  { file: "harshal3.jpg", cap: "Golden hour", note: "Always shining bright ✨" },
  { file: "harshal2.jpg", cap: "Sweet little moment", note: "Hamesha aise hi muskurati raho." },
  { file: "siya3.jpg", cap: "Forever favorite", note: "Happy Birthday, Siddhi! 🎂" }
];

const showPage = (n) => {
  document.querySelectorAll(".page").forEach((p, i) => p.classList.toggle("active", i + 1 === n));
  scrollTo(0, 0);
};

// Page 1: Gift Open
const giftBtn = document.getElementById("open-gift");
const wishBox = document.getElementById("wish-box");
giftBtn.onclick = () => { giftBtn.hidden = true; wishBox.hidden = false; popConfetti(); };
document.getElementById("to-page2").onclick = () => showPage(2);

// Page 2: Cake
const cake = document.getElementById("cake");
const cakeMsg = document.getElementById("cake-msg");
document.getElementById("blow-btn").onclick = () => {
  cake.classList.add("blown");
  cakeMsg.textContent = "Yay! Wish poori ho gayi 🎉 Ab memories dekho!";
  popConfetti();
};
document.getElementById("to-page3").onclick = () => showPage(3);

// Page 3: Polaroids + Modal + Replay
const grid = document.getElementById("grid");
const modal = document.getElementById("modal");
PHOTOS.forEach((p) => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `<img src="${p.file}" alt="${p.cap}" /><p>${p.cap}</p>`;
  div.onclick = () => {
    document.getElementById("m-img").src = p.file;
    document.getElementById("m-cap").textContent = p.cap;
    document.getElementById("m-note").textContent = p.note;
    modal.hidden = false;
  };
  grid.appendChild(div);
});
document.getElementById("m-close").onclick = () => (modal.hidden = true);
modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

document.getElementById("replay-btn").onclick = () => {
  giftBtn.hidden = false; wishBox.hidden = true;
  cake.classList.remove("blown");
  cakeMsg.textContent = "Aankhein band karke wish maango aur candles bujhao!";
  showPage(1);
};

// Simple Confetti
const c = document.getElementById("confetti"), ctx = c.getContext("2d");
let dots = [];
const resize = () => { c.width = innerWidth; c.height = innerHeight; };
addEventListener("resize", resize); resize();

function popConfetti() {
  for (let i = 0; i < 75; i++) {
    dots.push({
      x: innerWidth / 2, y: innerHeight / 3,
      vx: (Math.random() - 0.5) * 12, vy: (Math.random() - 0.7) * 12,
      s: 5 + Math.random() * 5, life: 1,
      col: ["#d8707d", "#f4b6be", "#ffd166", "#9db89f"][i % 4]
    });
  }
}
(function loop() {
  ctx.clearRect(0, 0, c.width, c.height);
  dots = dots.filter((d) => d.life > 0);
  dots.forEach((d) => {
    d.x += d.vx; d.y += d.vy; d.vy += 0.25; d.life -= 0.014;
    ctx.globalAlpha = d.life; ctx.fillStyle = d.col; ctx.fillRect(d.x, d.y, d.s, d.s * 0.6);
  });
  requestAnimationFrame(loop);
})();
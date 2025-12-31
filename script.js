const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function createFirework(x, y) {
  for (let i = 0; i < 50; i++) {
    particles.push({
      x,
      y,
      angle: Math.random() * 2 * Math.PI,
      speed: Math.random() * 5 + 2,
      life: 100
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed;
    p.life--;

    ctx.fillStyle = `hsl(${Math.random() * 360},100%,50%)`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();

    if (p.life <= 0) particles.splice(i, 1);
  });
  requestAnimationFrame(animateFireworks);
}

setInterval(() => {
  createFirework(
    Math.random() * canvas.width,
    Math.random() * canvas.height / 2
  );
}, 700);

animateFireworks();

function startGreeting() {
  const name = document.getElementById("nameInput").value || "Friend";
  const fromName = document.getElementById("fromInput").value || "Me";

  const text = document.getElementById("text");
  const subtext = document.getElementById("subtext");
  const from = document.getElementById("from");

  const message = `${name}, see what I made for you 💖`;
  const message2 = "Happy New Year 2025 ✨🎉";
  const message3 = `— From ${fromName}`;

  let index = 0;
  text.textContent = "";
  subtext.textContent = "";
  from.textContent = "";

  function typeEffect() {
    if (index < message.length) {
      text.textContent += message.charAt(index);
      index++;
      setTimeout(typeEffect, 80);
    } else {
      setTimeout(() => subtext.textContent = message2, 500);
      setTimeout(() => from.textContent = message3, 2500);
    }
  }

  typeEffect();
}

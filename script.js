// Live clock on the status board and an illustrative latency sparkline.
const clock = document.getElementById("clock");
const spark = document.getElementById("spark");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.getElementById("year").textContent = new Date().getFullYear();

function tick() {
  clock.textContent = new Date().toLocaleTimeString("en-GB", { hour12: false });
}

const points = Array.from({ length: 30 }, () => 20 + Math.random() * 15);
function draw() {
  const step = 300 / (points.length - 1);
  spark.setAttribute("points", points.map((y, i) => `${(i * step).toFixed(1)},${(60 - y).toFixed(1)}`).join(" "));
}

tick();
draw();
setInterval(tick, 1000);
if (!reduceMotion) {
  setInterval(() => {
    points.shift();
    points.push(Math.random() < 0.08 ? 45 + Math.random() * 10 : 20 + Math.random() * 15);
    draw();
  }, 1200);
}

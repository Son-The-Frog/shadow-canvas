const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let angle = 0;
function draw() {
  ctx.clearRect(0, 0, 400, 400);
  const lx = 200 + Math.cos(angle) * 100;
  const ly = 100;
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.beginPath();
  ctx.ellipse(200, 320, 60 + Math.sin(angle)*10, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4ade80';
  ctx.beginPath();
  ctx.arc(200, 250, 40, 0, Math.PI * 2);
  ctx.fill();
  angle += 0.03;
  requestAnimationFrame(draw);
}
draw();
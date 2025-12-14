const canvas = document.querySelector("canvas"); //Background
const ctx = canvas.getContext("2d");

document.addEventListener("DOMContentLoaded", () => {
  canvas.width = document.documentElement.clientWidth;
  canvas.height = document.documentElement.clientHeight;
});

// Animating canvas background with shades of light purple
function animateBackground() {
  // 260 and 300 is in the purple color range
  const t = performance.now() * 0.0005; //Slow shift through colors
  const hue = 280 + Math.sin(t) * 20;  //  280 + or - 20 will equal 2
  // 280-300, still staying in the purple range.

  // Pastel purple 
  const color = `hsl(${hue}, 70%, 90%)`;

  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height); //Fill entire canvas

  requestAnimationFrame(animateBackground); //Looping animation
}

animateBackground();
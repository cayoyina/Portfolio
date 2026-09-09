const canvas = document.getElementById('myCanvas');
const context = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  // Additional logic to redraw graphics based on new size
}
window.addEventListener('resize', resizeCanvas);
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const fileInput = document.getElementById('file-input');
const topTextInput = document.getElementById('top-text');
const bottomTextInput = document.getElementById('bottom-text');
const fontSizeInput = document.getElementById('font-size');
const downloadBtn = document.getElementById('download-btn');

let image = null;

function drawDefaultBackground() {
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#f39c12');
  gradient.addColorStop(1, '#8e44ad');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = '120px Segoe UI, Arial';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillText('😂', canvas.width / 2, canvas.height / 2 + 40);
}

function drawText(text, x, y, fontSize) {
  ctx.font = `bold ${fontSize}px Impact, 'Arial Black', sans-serif`;
  ctx.textAlign = 'center';
  ctx.lineWidth = fontSize / 12;
  ctx.strokeStyle = '#000';
  ctx.fillStyle = '#fff';
  ctx.strokeText(text.toUpperCase(), x, y);
  ctx.fillText(text.toUpperCase(), x, y);
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (image) {
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  } else {
    drawDefaultBackground();
  }

  const fontSize = Number(fontSizeInput.value);
  drawText(topTextInput.value, canvas.width / 2, fontSize + 20, fontSize);
  drawText(bottomTextInput.value, canvas.width / 2, canvas.height - 20, fontSize);
}

fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    image = new Image();
    image.onload = render;
    image.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

[topTextInput, bottomTextInput, fontSizeInput].forEach(input => {
  input.addEventListener('input', render);
});

downloadBtn.addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = 'meme.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
});

render();

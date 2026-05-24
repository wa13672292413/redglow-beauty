// 生成 192x192 和 512x512 图标
// 因为是文字图标，直接用 canvas 生成
const fs = require('fs');

function generateIcon(size, color) {
  // 最小化SVG图标
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#8b1a1a"/>
        <stop offset="100%" style="stop-color:#c0392b"/>
      </linearGradient>
    </defs>
    <rect width="${size}" height="${size}" rx="${size*0.2}" fill="url(#bg)"/>
    <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" 
          font-size="${size*0.5}" fill="#f0cf6a">💆</text>
  </svg>`;
  return svg;
}

// 生成PNG用base64数据URL形式，作为备用
// 这里直接生成SVG作为图标
fs.writeFileSync('icon-192.svg', generateIcon(192));
fs.writeFileSync('icon-512.svg', generateIcon(512));
console.log('图标已生成');

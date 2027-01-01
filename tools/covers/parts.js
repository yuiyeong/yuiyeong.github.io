// 표지에 쓰는 공통 소품. 가로 240칸, 세로 126칸 모눈에 네모를 찍어 그린다. 모든 좌표의 단위는 칸이다.
const CELL = 10;
const DESK_Y = 99; // 책상 윗면. 물건의 바닥을 여기에 맞춘다.
const ctx = document.getElementById('cover').getContext('2d');

// 아바타의 털과 발, ChillaSQL 로고에서 가져온 색
const C = {
  ink: '#1e1c2b',
  fur1: '#dfe3ec', fur2: '#aab0c2', fur3: '#737a93', fur4: '#474d64',
  paw: '#e5a090', pawDark: '#c97d6c', pawLight: '#f2bcae',
  mint: '#45cfa0', mintDark: '#2c9f7b', mintLight: '#8fe6c6',
  yellow: '#f2c879', white: '#ffffff',
};

const rect = (x, y, w, h, color) => {
  ctx.fillStyle = color;
  ctx.fillRect(x * CELL, y * CELL, w * CELL, h * CELL);
};

// 모서리를 한 칸 깎은 외곽선 상자. light 는 윗줄, dark 는 아랫줄 색이다.
const box = (x, y, w, h, color, light, dark) => {
  rect(x + 1, y, w - 2, h, C.ink);
  rect(x, y + 1, w, h - 2, C.ink);
  rect(x + 1, y + 1, w - 2, h - 2, color);
  if (light) rect(x + 1, y + 1, w - 2, 1, light);
  if (dark) rect(x + 1, y + h - 2, w - 2, 1, dark);
};

const disc = (cx, cy, radius, color) => {
  for (let y = -radius; y <= radius; y++) {
    for (let x = -radius; x <= radius; x++) {
      if (x * x + y * y <= radius * radius + radius * 0.6) rect(cx + x, cy + y, 1, 1, color);
    }
  }
};

const wall = (color) => rect(0, 0, 240, 126, color);

const sparkles = (points) => {
  for (const [x, y] of points) {
    rect(x, y - 1, 1, 3, C.white);
    rect(x - 1, y, 3, 1, C.white);
  }
};

const desk = () => {
  rect(0, DESK_Y, 240, 1, C.ink);
  rect(0, DESK_Y + 1, 240, 3, '#f3d9c8');
  rect(0, DESK_Y + 4, 240, 2, '#dfb9a3');
  rect(0, DESK_Y + 6, 240, 1, C.ink);
  rect(0, DESK_Y + 7, 240, 20, '#c99a84');
  for (const x of [34, 118, 202]) rect(x, DESK_Y + 7, 1, 20, '#b58470');
};

const deskShadow = (x, w) => rect(x, DESK_Y + 1, w, 1, '#dfb9a3');

// 책과 선인장이 놓인 벽 선반. (x, y) 는 선반 판의 왼쪽 위다.
const shelf = (x, y) => {
  const books = [
    [6, 11, 5, C.paw, C.pawDark],
    [11, 14, 4, C.fur4, C.fur3],
    [15, 10, 6, C.mintDark, C.mint],
    [21, 12, 4, C.fur2, C.fur1],
    [25, 9, 5, C.yellow, '#d9a751'],
  ];
  for (const [dx, h, w, color, label] of books) {
    box(x + dx, y - h - 2, w + 1, h + 3, color);
    rect(x + dx + 2, y - h + 1, w - 3, 1, label);
  }
  box(x + 46, y - 7, 10, 8, C.paw, C.pawLight, C.pawDark);
  box(x + 48, y - 17, 6, 11, C.mintDark, C.mint);
  box(x + 44, y - 14, 5, 4, C.mintDark, C.mint);
  box(x + 53, y - 15, 5, 4, C.mintDark, C.mint);
  rect(x + 48, y - 12, 1, 1, C.mintDark);
  rect(x + 53, y - 13, 1, 1, C.mintDark);
  box(x, y, 64, 4, '#f6f1ea', C.white, '#d8cfc4');
  rect(x + 8, y + 4, 2, 3, C.ink);
  rect(x + 54, y + 4, 2, 3, C.ink);
};

// 김이 나는 머그컵. wallColor 는 손잡이 안쪽에 비치는 벽 색이다.
const mug = (x, wallColor) => {
  const y = DESK_Y - 13;
  box(x, y, 13, 14, C.white, C.white, C.fur1);
  box(x + 12, y + 3, 6, 7, C.white);
  rect(x + 12, y + 5, 4, 3, wallColor);
  rect(x + 12, y + 4, 1, 5, C.ink);
  const heart = [[3, 5, 7], [2, 6, 9], [3, 7, 7], [4, 8, 5], [5, 9, 3], [6, 10, 1]];
  for (const [dx, dy, w] of heart) rect(x + dx, y + dy, w, 1, C.paw);
  rect(x + 6, y + 5, 1, 1, C.white);
  const steam = [[3, 4], [3, 5], [4, 6], [4, 7], [3, 8], [3, 9], [9, 3], [9, 4], [8, 5], [8, 6], [9, 7], [9, 8]];
  for (const [dx, up] of steam) rect(x + dx, y - up, 1, 1, C.white);
};

// 아바타의 친칠라. 회색 원 배경을 바깥에서부터 지우고 책상에 앉힌다. flip 이면 오른쪽을 본다.
const chinchilla = async (x, { scale = 2.55, flip = false } = {}) => {
  const image = new Image();
  image.src = '../../assets/img/avatar.png';
  await image.decode();
  const { width: w, height: h } = image;
  const sheet = new OffscreenCanvas(w, h);
  const pen = sheet.getContext('2d', { willReadFrequently: true });
  pen.drawImage(image, 0, 0);
  const data = pen.getImageData(0, 0, w, h);
  const px = data.data;
  const isBackground = (i) => px[i + 3] < 250 || [0, 1, 2].every((k) => Math.abs(px[i + k] - 217) < 14);
  const seen = new Uint8Array(w * h);
  const queue = [];
  for (let i = 0; i < w; i++) queue.push(i, i + (h - 1) * w);
  for (let i = 0; i < h; i++) queue.push(i * w, i * w + w - 1);
  while (queue.length) {
    const at = queue.pop();
    if (seen[at]) continue;
    seen[at] = 1;
    if (!isBackground(at * 4)) continue;
    px[at * 4 + 3] = 0;
    const col = at % w;
    const row = Math.floor(at / w);
    if (col) queue.push(at - 1);
    if (col < w - 1) queue.push(at + 1);
    if (row) queue.push(at - w);
    if (row < h - 1) queue.push(at + w);
  }
  pen.putImageData(data, 0, 0);
  const feet = 309; // 아바타 그림에서 발이 닿는 높이(px)
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(x * CELL + (flip ? w * scale : 0), (DESK_Y + 2) * CELL - feet * scale);
  ctx.scale(flip ? -1 : 1, 1);
  ctx.drawImage(sheet, 0, 0, w * scale, h * scale);
  ctx.restore();
};

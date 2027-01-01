// "ChillaSQL은 왜 만들었을까": 3D 프린터가 ChillaSQL 창을 뽑아내는 장면

const printer = (x, y) => {
  // 기둥, 윗보, 가로 레일
  for (const dx of [4, 76]) {
    box(x + dx, y + 5, 6, 62, C.fur3, C.fur2);
    rect(x + dx + 1, y + 6, 1, 60, C.fur2);
  }
  box(x, y, 86, 7, C.fur4, C.fur3);
  box(x + 10, y + 17, 66, 4, C.fur2, C.fur1);

  // 필라멘트 통
  const spool = [[10, C.ink], [9, C.mint], [6, C.mintDark], [4, C.mint], [2, C.ink]];
  for (const [radius, color] of spool) disc(x + 66, y - 9, radius, color);
  rect(x + 60, y - 15, 3, 1, C.mintLight);
  rect(x + 59, y - 14, 1, 2, C.mintLight);
  rect(x + 65, y + 1, 3, 2, C.ink);

  printedWindow(x + 17, y + 33);

  // 베드와 받침
  box(x + 12, y + 61, 62, 5, C.fur1, C.white, C.fur2);
  box(x - 2, y + 65, 90, 10, C.fur4, C.fur3);
  box(x + 6, y + 67, 18, 6, '#16302a');
  rect(x + 8, y + 69, 10, 1, C.mint);
  rect(x + 8, y + 71, 6, 1, C.mintDark);
  rect(x + 70, y + 69, 3, 3, C.paw);
  rect(x + 76, y + 69, 3, 3, C.mint);

  // 노즐과 필라멘트 선
  const nozzle = x + 45;
  box(nozzle - 7, y + 12, 15, 13, C.paw, '#f6c8bb', C.pawDark);
  rect(nozzle - 3, y + 16, 7, 4, C.pawDark);
  rect(nozzle - 2, y + 17, 5, 2, C.ink);
  box(nozzle - 3, y + 24, 7, 5, C.fur2, C.fur1);
  rect(nozzle - 1, y + 29, 3, 2, C.ink);
  rect(nozzle, y + 31, 1, 2, C.mint);
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    rect(Math.round((x + 56) * (1 - t) + nozzle * t), Math.round(y - 7 + t * t * 18), 1, 2, C.mintDark);
  }
};

// 아래쪽은 다 뽑혔고 위쪽은 아직 점선인 앱 창
const printedWindow = (x, y) => {
  const w = 52;
  const h = 28;
  for (let i = 0; i < w; i += 3) rect(x + i, y - 9, Math.min(2, w - i), 1, C.mintDark);
  for (let j = -9; j < -1; j += 3) {
    rect(x, y + j, 1, 2, C.mintDark);
    rect(x + w - 1, y + j, 1, 2, C.mintDark);
  }
  rect(x, y, w, h, C.ink);
  rect(x + 1, y + 1, w - 2, h - 1, '#1b1c26');
  rect(x + 1, y + 1, 13, h - 1, '#272937');
  rect(x, y, w, 1, C.mint);

  // 사이드바: 접속 목록
  for (const [color, dy] of [[C.mint, 3], [C.yellow, 8], ['#ef7a72', 13]]) {
    rect(x + 3, y + dy, 2, 2, color);
    rect(x + 6, y + dy, 6, 1, C.fur2);
  }
  rect(x + 3, y + 19, 8, 1, C.fur3);
  rect(x + 3, y + 22, 6, 1, C.fur3);

  // 에디터: 쿼리
  const keyword = '#c792ea';
  const query = [
    [3, 0, 7, keyword], [3, 8, 9, C.fur1],
    [6, 2, 12, C.fur1],
    [9, 0, 5, keyword], [9, 6, 7, C.fur1], [9, 14, 4, keyword], [9, 19, 8, C.fur1],
    [12, 0, 6, keyword], [12, 7, 10, '#a8d49b'],
  ];
  for (const [dy, dx, width, color] of query) rect(x + 17 + dx, y + dy, width, 1, color);

  // 결과 표
  rect(x + 14, y + 15, w - 15, 1, C.fur4);
  for (let i = 0; i < 3; i++) {
    rect(x + 17, y + 18 + i * 3, 8, 1, C.fur2);
    rect(x + 28, y + 18 + i * 3, 5, 1, '#f0b47d');
    rect(x + 36, y + 18 + i * 3, 10 - i * 2, 1, C.mint);
  }
};

async function scene() {
  const wallColor = '#cdeee1';
  wall(wallColor);
  disc(168, 52, 66, '#dbf5ea');
  sparkles([[104, 14], [228, 30], [98, 46], [232, 66], [112, 70]]);
  shelf(12, 24);
  desk();
  deskShadow(14, 76);
  deskShadow(112, 90);
  deskShadow(209, 18);
  printer(113, 25);
  mug(210, wallColor);
  await chinchilla(2);
}

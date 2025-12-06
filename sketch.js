let O;           // хвост (центр окружности)
let r = 140;     // радиус AO
let d2 = 100;    // половина диагонали BD
let offset = 0.25; // смещение "живого фокуса" вдоль AO (0..0.5)

function setup() {
  createCanvas(windowWidth, windowHeight); // рабочая область = экран устройства
  O = createVector(width / 2, height / 2); // хвост в центре экрана
}

function draw() {
  background(20);

  // Курсор C
  let C = createVector(mouseX, mouseY);

  // Направление от O к C
  let u = p5.Vector.sub(C, O);
  let L = u.mag();
  if (L < 1e-6) u.set(1, 0); else u.div(L);

  // Остриё A — на окружности
  let A = p5.Vector.add(O, p5.Vector.mult(u, r));

  // Середина AO
  let M = p5.Vector.add(O, p5.Vector.mult(p5.Vector.sub(A, O), 0.5));

  // "Живой фокус" X — только между O и M
  let X = p5.Vector.add(O, p5.Vector.mult(p5.Vector.sub(M, O), offset));

  // Перпендикуляр к AO
  let v = createVector(-u.y, u.x);

  // Вершины B и D по диагонали BD
  let B = p5.Vector.add(X, p5.Vector.mult(v, d2));
  let D = p5.Vector.sub(X, p5.Vector.mult(v, d2));

  // Ограничение: точки B и D должны оставаться внутри окружности
  if (p5.Vector.dist(O, B) > r || p5.Vector.dist(O, D) > r) {
    let maxLen = min(p5.Vector.dist(O, X), r - 2); 
    d2 = maxLen;
    B = p5.Vector.add(X, p5.Vector.mult(v, d2));
    D = p5.Vector.sub(X, p5.Vector.mult(v, d2));
  }

  // Вершины изоромба: A, B, O, D
  let V = [A, B, O, D];

  // Мобильная область
  stroke(60, 180, 200);
  noFill();
  ellipse(O.x, O.y, r * 2, r * 2);

  // Изоромб
  fill(40, 140, 255, 90);
  stroke(230);
  strokeWeight(2);
  beginShape();
  for (let p of V) vertex(p.x, p.y);
  endShape(CLOSE);

  // Диагонали
  stroke(255, 255, 255, 150);
  line(A.x, A.y, O.x, O.y); // AO
  line(B.x, B.y, D.x, D.y); // BD

  // Точки
  noStroke();
  fill(255);
  circle(O.x, O.y, 8); // O — хвост
  circle(A.x, A.y, 8); // A — остриё
  fill(255, 120, 120);
  circle(X.x, X.y, 6); // X — живой фокус
  fill(255, 200, 0);
  circle(C.x, C.y, 6); // курсор

  // Подписи
  fill(220);
  textSize(12);
  text('O — хвост', O.x + 10, O.y - 10);
  text('A — остриё', A.x + 10, A.y - 10);
  text('X — живой фокус', X.x + 10, X.y - 10);
  text('Мобильная область', O.x + r + 10, O.y);
}

function mousePressed() {
  // При клике меняем положение "живого фокуса" и длину BD
  offset = random(0.1, 0.5); // диапазон только от O до середины AO
  d2 = random(60, 160);
}

// Автоматическая адаптация при изменении размера окна
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  O = createVector(width / 2, height / 2); // хвост всегда остаётся в центре экрана
}
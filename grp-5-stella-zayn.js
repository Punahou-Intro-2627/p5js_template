// Group 5: Stella and Zayn

// ==========================================
// 1. CONTROL PANEL (All RGB Numbers!)
// ==========================================
let tileSize = 150; // Change to 100 or 200 to change how many tiles fit!
let bgColor;

// --- Tile A Colors (Pink Star & Diamond Web) ---
let tileABg;
let webPink;
let centerStarRed;
let webStroke = 1.8;

// --- Tile B Colors (3x3 Blue Grid with Green & Purple Circles) ---
let tileBBg;
let gridLinePink;
let circleGreen;
let circlePurple;

// ==========================================
// 2. SETUP & MAIN GRID LOOP
// ==========================================
function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES); // Note: For sin() pulsing, use sin(frameCount * 3)

  // Main Canvas Background
  bgColor       = color(255, 255, 255); // White

  // Tile A Colors (RGB)
  tileABg       = color(252, 252, 252);
  webPink       = color(230, 95, 130);
  centerStarRed = color(215, 55, 85);

  // Tile B Colors (RGB)
  tileBBg       = color(120, 185, 235); // Sky Blue
  gridLinePink  = color(235, 135, 165); // Soft Pink
  circleGreen   = color(75, 165, 55);   // Leaf Green
  circlePurple  = color(95, 65, 165);   // Deep Purple
}

function draw() {
  background(bgColor);

  let cols = width / tileSize;
  let rows = height / tileSize;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      let x = col * tileSize;
      let y = row * tileSize;

      // Checkerboard alternating logic (ABAB on even rows, BABA on odd rows)
      if ((row + col) % 2 === 0) {
        drawTileA(x, y, tileSize);
      } else {
        drawTileB(x, y, tileSize);
      }
    }
  }
}

// ==========================================
// 3. TILE A: PINK GEOMETRIC DIAMOND & STAR WEB
// ==========================================
function drawTileA(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background & border
  fill(tileABg);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);

  // Move origin to the exact center of the tile for symmetry
  translate(s * 0.5, s * 0.5);
  stroke(webPink);
  strokeWeight(webStroke);
  noFill();

  // --- Long Diagonal Rays & Outer Octagon ---
  for (let angle = 0; angle < 360; angle += 45) {
    push();
    rotate(angle);
    // Diagonal/straight beams radiating outward
    line(s * 0.14, 0, s * 0.48, s * 0.18);
    line(s * 0.14, 0, s * 0.48, -s * 0.18);
    pop();
  }

  // Octagon connecting the 4 diamonds
  beginShape();
  vertex(0, -s * 0.34);
  vertex(s * 0.24, -s * 0.24);
  vertex(s * 0.34, 0);
  vertex(s * 0.24, s * 0.24);
  vertex(0, s * 0.34);
  vertex(-s * 0.24, s * 0.24);
  vertex(-s * 0.34, 0);
  vertex(-s * 0.24, -s * 0.24);
  endShape(CLOSE);

  // --- Four Outer Diamonds (Top, Right, Bottom, Left) ---
  for (let angle = 0; angle < 360; angle += 90) {
    push();
    rotate(angle);
    // Diamond shape centered at (0, -s * 0.34)
    fill(tileABg);
    stroke(webPink);
    quad(
      0, -s * 0.44,
      s * 0.08, -s * 0.34,
      0, -s * 0.24,
      -s * 0.08, -s * 0.34
    );
    // Little rays bursting off the top of each diamond
    line(0, -s * 0.44, 0, -s * 0.50);
    line(s * 0.05, -s * 0.39, s * 0.11, -s * 0.45);
    line(-s * 0.05, -s * 0.39, -s * 0.11, -s * 0.45);
    pop();
  }

  // --- Center Circle & Star Cross-Hatching ---
  fill(tileABg);
  stroke(webPink);
  circle(0, 0, s * 0.28);

  // Crossed lines inside center circle
  stroke(centerStarRed);
  for (let angle = 0; angle < 180; angle += 30) {
    push();
    rotate(angle);
    line(-s * 0.11, 0, s * 0.11, 0);
    pop();
  }

  // Crosshair arrows pointing toward the 4 diamonds
  stroke(webPink);
  line(-s * 0.22, 0, s * 0.22, 0);
  line(0, -s * 0.22, 0, s * 0.22);

  pop();
}

// ==========================================
// 4. TILE B: 3x3 BLUE GRID WITH GREEN & PURPLE CIRCLES
// ==========================================
function drawTileB(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Sky-blue background & black outer border
  fill(tileBBg);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);

  let cell = s / 3; // Each mini-square is 1/3 of the tile

  // --- Draw 3x3 Pink Grid Lines ---
  stroke(gridLinePink);
  strokeWeight(2);
  for (let i = 1; i < 3; i++) {
    line(cell * i, 0, cell * i, s); // Vertical pink lines
    line(0, cell * i, s, cell * i); // Horizontal pink lines
  }

  // --- Draw Alternating Green & Purple Circles in Outer Ring ---
  noStroke();
  let dotSize = cell * 0.62;

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      // Skip the exact center square (row 1, col 1)
      if (r === 1 && c === 1) {
        continue;
      }

      // Alternate green and purple around the ring
      if ((r + c) % 2 === 0) {
        fill(circleGreen);
      } else {
        fill(circlePurple);
      }

      let cx = c * cell + cell * 0.5;
      let cy = r * cell + cell * 0.5;
      circle(cx, cy, dotSize);
    }
  }

  pop();
}
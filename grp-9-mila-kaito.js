// Group 9: Mila and Kaito
// ==========================================
// 1. CONTROL PANEL (All RGB Numbers!)
// ==========================================
let tileSize = 150; // Change to 100 or 200 to change how many tiles fit!
let bgColor;

// --- Tile A Colors (Diagonal Rainbow Lines & Center Dots) ---
let tileABg;
let linePurple;
let lineOrange;
let linePink;
let lineYellow;
let centerDotOrange;

// --- Tile B Colors (4-Quadrant Green & Purple Boxes) ---
let quadGreen;
let quadPurple;
let outlineBlue;
let outlineOrange;

// ==========================================
// 2. SETUP & MAIN GRID LOOP
// ==========================================
function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES); // Note: For sin() pulsing, use sin(frameCount * 3)

  // Main Canvas Background
  bgColor         = color(255, 255, 255); // White

  // Tile A Colors (RGB)
  tileABg         = color(252, 252, 252);
  linePurple      = color(115, 75, 185);
  lineOrange      = color(230, 105, 55);
  linePink        = color(235, 145, 175);
  lineYellow      = color(235, 210, 65);
  centerDotOrange = color(215, 85, 45);

  // Tile B Colors (RGB)
  quadGreen       = color(85, 155, 75);
  quadPurple      = color(210, 200, 230);
  outlineBlue     = color(55, 105, 185);
  outlineOrange   = color(220, 115, 65);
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
// 3. TILE A: DIAGONAL RAINBOW GRID & 5 DOTS
// ==========================================
function drawTileA(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background
  fill(tileABg);
  noStroke();
  rect(0, 0, s, s);

  // --- Diagonal Lines Slanting Up-Right ( / ) ---
  strokeWeight(1.8);

  stroke(linePink);
  line(0, s * 0.25, s * 0.25, 0);
  line(0, s * 0.50, s * 0.50, 0);

  stroke(linePurple);
  line(0, s * 0.75, s * 0.75, 0);
  line(0, s, s, 0); // Main diagonal corner-to-corner

  stroke(lineOrange);
  line(s * 0.25, s, s, s * 0.25);

  stroke(linePink);
  line(s * 0.50, s, s, s * 0.50);
  line(s * 0.75, s, s, s * 0.75);

  // --- Diagonal Lines Slanting Down-Right ( \ ) ---
  stroke(lineOrange);
  line(s * 0.65, 0, s, s * 0.35);
  line(s * 0.35, 0, s, s * 0.65);

  stroke(lineYellow);
  line(s * 0.15, 0, s, s * 0.85);

  stroke(linePink);
  line(0, s * 0.15, s * 0.85, s);

  stroke(lineOrange);
  line(0, s * 0.38, s * 0.62, s);

  stroke(lineYellow);
  line(0, s * 0.65, s * 0.35, s);

  // --- Five Orange-Red Dots in the Center ---
  noStroke();
  fill(centerDotOrange);
  let dotSize = s * 0.065;

  circle(s * 0.50, s * 0.50, dotSize * 0.9); // Center dot
  circle(s * 0.46, s * 0.34, dotSize * 1.3); // Top dot (slightly larger)
  circle(s * 0.50, s * 0.65, dotSize * 1.1); // Bottom dot
  circle(s * 0.34, s * 0.52, dotSize);       // Left dot
  circle(s * 0.65, s * 0.50, dotSize);       // Right dot

  // Thin black border around tile
  noFill();
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);
  pop();
}

// ==========================================
// 4. TILE B: 4-QUADRANT NESTED CORNER BOXES
// ==========================================
function drawTileB(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  let half = s * 0.5; // Size of each of the 4 quadrants

  // --- Draw All 4 Quadrants Using Our Helper ---
  // Top-Left Quadrant (Green with Blue lines)
  drawCornerBox(0, 0, half, quadGreen, outlineBlue);

  // Top-Right Quadrant (Purple with Orange lines)
  drawCornerBox(half, 0, half, quadPurple, outlineOrange);

  // Bottom-Left Quadrant (Purple with Orange lines)
  drawCornerBox(0, half, half, quadPurple, outlineOrange);

  // Bottom-Right Quadrant (Green with Blue lines)
  drawCornerBox(half, half, half, quadGreen, outlineBlue);

  // Thin black outer border around the whole tile
  noFill();
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);
  pop();
}

// Simple helper that draws one quadrant with nested bottom-left corner squares & a diagonal
function drawCornerBox(qx, qy, qSize, fillCol, lineCol) {
  push();
  translate(qx, qy);

  // Quadrant background fill
  fill(fillCol);
  stroke(lineCol);
  strokeWeight(1.5);
  rect(0, 0, qSize, qSize);

  // Nested squares anchored in the bottom-left corner of the quadrant
  noFill();
  rect(0, qSize * 0.33, qSize * 0.67, qSize * 0.67); // Medium box
  rect(0, qSize * 0.66, qSize * 0.34, qSize * 0.34); // Small corner box

  // Diagonal line from bottom-left corner to top-right corner
  line(0, qSize, qSize, 0);

  pop();
}
// Group 7: River and Abby

// ==========================================
// 1. CONTROL PANEL (All RGB Numbers!)
// ==========================================
let tileSize = 150; // Change to 100 or 200 to change how many tiles fit!
let bgColor;

// --- Tile A Colors (Green Ring, Blue X & Red Bumps) ---
let tileABg;
let ringGreen;
let crossBlue;
let bumpRed;
let innerTrianglePurple;

// --- Tile B Colors (4-Quadrant Colored Dots) ---
let tileBBg;
let topLeftBlue;
let topRightPurple;
let botLeftGreen;
let botRightOrange;

// ==========================================
// 2. SETUP & MAIN GRID LOOP
// ==========================================
function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES); // Note: For sin() pulsing, use sin(frameCount * 3)

  // Main Canvas Background
  bgColor             = color(255, 255, 255); // White

  // Tile A Colors (RGB)
  tileABg             = color(252, 252, 252);
  ringGreen           = color(115, 175, 65);
  crossBlue           = color(95, 165, 225);
  bumpRed             = color(210, 75, 85);
  innerTrianglePurple = color(120, 95, 175);

  // Tile B Colors (RGB)
  tileBBg             = color(250, 250, 250);
  topLeftBlue         = color(55, 145, 220);
  topRightPurple      = color(135, 95, 200);
  botLeftGreen        = color(45, 135, 75);
  botRightOrange      = color(235, 125, 75);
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
// 3. TILE A: LAYERED CIRCLES & LINES (NO ARCS!)
// ==========================================
function drawTileA(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background & border
  fill(tileABg);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);

  let cx = s * 0.5; // Center X of tile
  let cy = s * 0.5; // Center Y of tile

  // STEP 1: Draw 4 full red circles in the back (the green ring will cover half of them!)
  fill(bumpRed);
  stroke(0, 0, 0);
  strokeWeight(1.2);
  let bumpDist = s * 0.22;
  let bumpSize = s * 0.15;
  circle(cx - bumpDist, cy - bumpDist, bumpSize); // Top-left red circle
  circle(cx + bumpDist, cy - bumpDist, bumpSize); // Top-right red circle
  circle(cx - bumpDist, cy + bumpDist, bumpSize); // Bottom-left red circle
  circle(cx + bumpDist, cy + bumpDist, bumpSize); // Bottom-right red circle

  // STEP 2: Draw the big green circle on top
  fill(ringGreen);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  circle(cx, cy, s * 0.54);

  // STEP 3: Draw the white inner circle on top to make it look like a ring
  fill(tileABg);
  circle(cx, cy, s * 0.36);

  // STEP 4: Draw 4 small purple triangles inside the white circle (Top, Bottom, Left, Right)
  fill(innerTrianglePurple);
  stroke(0, 0, 0);
  strokeWeight(1);
  // Top triangle
  triangle(cx, cy - s * 0.18, cx - s * 0.035, cy - s * 0.12, cx + s * 0.035, cy - s * 0.12);
  // Bottom triangle
  triangle(cx, cy + s * 0.18, cx - s * 0.035, cy + s * 0.12, cx + s * 0.035, cy + s * 0.12);
  // Left triangle
  triangle(cx - s * 0.18, cy, cx - s * 0.12, cy - s * 0.035, cx - s * 0.12, cy + s * 0.035);
  // Right triangle
  triangle(cx + s * 0.18, cy, cx + s * 0.12, cy - s * 0.035, cx + s * 0.12, cy + s * 0.035);

  // STEP 5: Draw the thick light-blue X across the center
  stroke(crossBlue);
  strokeWeight(s * 0.055);
  line(cx - s * 0.12, cy - s * 0.12, cx + s * 0.12, cy + s * 0.12);
  line(cx + s * 0.12, cy - s * 0.12, cx - s * 0.12, cy + s * 0.12);

  // Redraw thin inner ring outline so the blue X edges stay tucked neatly inside
  noFill();
  stroke(0, 0, 0);
  strokeWeight(1.2);
  circle(cx, cy, s * 0.36);

  pop();
}

// ==========================================
// 4. TILE B: FOUR-QUADRANT COLORED CIRCLES
// ==========================================
function drawTileB(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background & black outer border
  fill(tileBBg);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);

  // Center cross divider lines
  stroke(60, 60, 60);
  strokeWeight(1.5);
  line(s * 0.5, 0, s * 0.5, s); // Vertical line
  line(0, s * 0.5, s, s * 0.5); // Horizontal line

  // Four colored circles (one in each quadrant)
  noStroke();
  let dotSize = s * 0.24;

  // Top-Left (Blue)
  fill(topLeftBlue);
  circle(s * 0.26, s * 0.26, dotSize * 1.1);

  // Top-Right (Purple)
  fill(topRightPurple);
  circle(s * 0.74, s * 0.26, dotSize);

  // Bottom-Left (Green)
  fill(botLeftGreen);
  circle(s * 0.26, s * 0.74, dotSize);

  // Bottom-Right (Orange)
  fill(botRightOrange);
  circle(s * 0.74, s * 0.74, dotSize * 0.9);

  pop();
}
// Group 11: Parker and Alexander

// ==========================================
// 1. CONTROL PANEL
// ==========================================
let tileSize = 150; // Change to 100 or 200 to change how many tiles fit!
let bgColor;

// --- Tile A Colors (Sun, Crescents & Corner Pencils) ---
let tileABg;
let sunYellow;
let crescentOrange;
let cornerBlue;
let pencilGreen;
let pencilWood;
let flowerPurple;

// --- Tile B Colors (Off-Center X & Scattered Dots) ---
let tileBBg;
let lineGray;
let bigBlue;
let mediumBlue;
let dotOrange;
let dotPink;

// ==========================================
// 2. SETUP & MAIN GRID LOOP
// ==========================================
function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES); // Note: For sin() pulsing, use sin(frameCount * 3)

  // Main Canvas Background
  bgColor        = color(255, 255, 255); // White

  // Tile A Colors (RGB)
  tileABg        = color(252, 252, 252);
  sunYellow      = color(245, 225, 75);
  crescentOrange = color(230, 125, 70);
  cornerBlue     = color(85, 165, 225);
  pencilGreen    = color(115, 175, 115);
  pencilWood     = color(185, 150, 115);
  flowerPurple   = color(145, 105, 195);

  // Tile B Colors (RGB)
  tileBBg        = color(250, 250, 250);
  lineGray       = color(110, 110, 110);
  bigBlue        = color(45, 75, 185);
  mediumBlue     = color(105, 125, 215);
  dotOrange      = color(235, 115, 55);
  dotPink        = color(235, 130, 160);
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
// 3. TILE A: SUN, CRESCENTS & CORNER FLOWERS
// ==========================================
function drawTileA(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background
  fill(tileABg);
  noStroke();
  rect(0, 0, s, s);

  let cx = s * 0.5;
  let cy = s * 0.5;

  // --- Blue Corner Triangles ---
  fill(cornerBlue);
  triangle(0, 0, s * 0.22, 0, 0, s * 0.22);       // Top-left
  triangle(s, 0, s * 0.78, 0, s, s * 0.22);       // Top-right
  triangle(0, s, s * 0.22, s, 0, s * 0.78);       // Bottom-left
  triangle(s, s, s * 0.78, s, s, s * 0.78);       // Bottom-right

  // --- Four Simplified Corner Pencil-Flowers (Using 45-degree rotation) ---
  for (let angle = 45; angle < 360; angle += 90) {
    push();
    translate(cx, cy);
    rotate(angle);

    // Green body pointing inward from corner
    fill(pencilGreen);
    stroke(60, 100, 60);
    strokeWeight(1.2);
    rectMode(CENTER);
    rect(s * 0.34, 0, s * 0.14, s * 0.11);

    // Tan wooden cone tip
    fill(pencilWood);
    triangle(s * 0.27, -s * 0.055, s * 0.27, s * 0.055, s * 0.19, 0);

    // Purple flower burst at the tip
    noStroke();
    fill(flowerPurple);
    circle(s * 0.16, 0, s * 0.08);
    circle(s * 0.18, -s * 0.03, s * 0.05);
    circle(s * 0.18, s * 0.03, s * 0.05);
    pop();
  }

  // --- Four Outer Orange Flame / Leaf Shapes (Top, Bottom, Left, Right) ---
  fill(crescentOrange);
  noStroke();
  ellipse(cx, s * 0.08, s * 0.16, s * 0.14); // Top
  ellipse(cx, s * 0.92, s * 0.16, s * 0.14); // Bottom
  ellipse(s * 0.08, cy, s * 0.14, s * 0.16); // Left
  ellipse(s * 0.92, cy, s * 0.14, s * 0.16); // Right

  // --- Four Inner Orange Crescents (Layered Circles Trick!) ---
  let moonDist = s * 0.18;
  let moonSize = s * 0.10;

  // Step 1: Draw 4 full orange circles
  fill(crescentOrange);
  circle(cx, cy - moonDist, moonSize); // Top
  circle(cx, cy + moonDist, moonSize); // Bottom
  circle(cx - moonDist, cy, moonSize); // Left
  circle(cx + moonDist, cy, moonSize); // Right

  // Step 2: Cover half of each with a background-colored circle to make crescents!
  fill(tileABg);
  circle(cx + s * 0.025, cy - moonDist, moonSize * 0.85);
  circle(cx - s * 0.025, cy + moonDist, moonSize * 0.85);
  circle(cx - moonDist, cy - s * 0.025, moonSize * 0.85);
  circle(cx + moonDist, cy + s * 0.025, moonSize * 0.85);

  // --- Center Yellow Sun ---
  fill(sunYellow);
  noStroke();
  circle(cx, cy, s * 0.22);

  // Thin black border around tile
  noFill();
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);
  pop();
}

// ==========================================
// 4. TILE B: OFF-CENTER X-CROSS & DOTS
// ==========================================
function drawTileB(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background & black outer border
  fill(tileBBg);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);

  // --- Off-Center Diagonal X-Cross Lines ---
  stroke(lineGray);
  strokeWeight(1.8);
  line(0, s * 0.10, s * 0.82, s); // Top-left down to bottom-right
  line(s * 0.68, 0, 0, s * 0.72); // Top-right down to bottom-left

  // --- Five Scattered Colored Circles ---
  noStroke();

  // Large dark-blue circle on the lower-left
  fill(bigBlue);
  circle(s * 0.25, s * 0.76, s * 0.19);

  // Medium periwinkle-blue circle on the right
  fill(mediumBlue);
  circle(s * 0.70, s * 0.42, s * 0.14);

  // Orange dot in the upper triangle
  fill(dotOrange);
  circle(s * 0.25, s * 0.24, s * 0.08);

  // Two small pink dots in the bottom-right corner
  fill(dotPink);
  circle(s * 0.72, s * 0.76, s * 0.075);
  circle(s * 0.86, s * 0.68, s * 0.075);

  pop();
}
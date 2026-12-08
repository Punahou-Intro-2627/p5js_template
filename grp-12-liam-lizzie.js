// Group 12: Liam and Lizzie

// ==========================================
// 1. CONTROL PANEL
// ==========================================
let tileSize = 150; // Change to 100 or 200 to change how many tiles fit!
let bgColor;

// --- Tile A Colors (Red Geometric X & Center Jewel) ---
let tileABg;
let webRed;
let jewelBlue;

// --- Tile B Colors (Diagonal Band, Green Square & Corner Dots) ---
let tileBBg;
let frameGray;
let squareGreen;
let centerPurple;
let cornerRed;

// ==========================================
// 2. SETUP & MAIN GRID LOOP
// ==========================================
function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES); // Note: For sin() pulsing, use sin(frameCount * 3)

  // Main Canvas Background
  bgColor      = color(255, 255, 255); // White

  // Tile A Colors (RGB)
  tileABg      = color(252, 252, 252);
  webRed       = color(215, 65, 85);
  jewelBlue    = color(85, 160, 225);

  // Tile B Colors (RGB)
  tileBBg      = color(250, 250, 250);
  frameGray    = color(95, 95, 95);
  squareGreen  = color(120, 180, 95);
  centerPurple = color(110, 75, 175);
  cornerRed    = color(205, 65, 75);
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
// 3. TILE A: RED GEOMETRIC X-FRAME & DETAILED JEWEL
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

  // --- Red Outer Border & Diagonal X-Bands ---
  stroke(webRed);
  strokeWeight(1.8);
  noFill();
  rect(s * 0.03, s * 0.03, s * 0.94, s * 0.94);

  // Main diagonal lines & parallel X-ribbon edges
  line(0, 0, s, s);
  line(s, 0, 0, s);
  line(s * 0.14, 0, s, s * 0.86);
  line(0, s * 0.14, s * 0.86, s);
  line(s * 0.86, 0, 0, s * 0.86);
  line(s, s * 0.14, s * 0.14, s);

  // --- Nested Side Triangles & Stem Lines to Center Diamond ---
  // Top nested triangle + stem line
  triangle(s * 0.24, s * 0.03, s * 0.76, s * 0.03, cx, s * 0.27);
  triangle(s * 0.34, s * 0.03, s * 0.66, s * 0.03, cx, s * 0.18);
  line(cx, s * 0.27, cx, cy - s * 0.16);

  // Bottom nested triangle + stem line
  triangle(s * 0.24, s * 0.97, s * 0.76, s * 0.97, cx, s * 0.73);
  triangle(s * 0.34, s * 0.97, s * 0.66, s * 0.97, cx, s * 0.82);
  line(cx, s * 0.73, cx, cy + s * 0.16);

  // Left nested triangle + stem line
  triangle(s * 0.03, s * 0.24, s * 0.03, s * 0.76, s * 0.27, cy);
  triangle(s * 0.03, s * 0.34, s * 0.03, s * 0.66, s * 0.18, cy);
  line(s * 0.27, cy, cx - s * 0.16, cy);

  // Right nested triangle + stem line
  triangle(s * 0.97, s * 0.24, s * 0.97, s * 0.76, s * 0.73, cy);
  triangle(s * 0.97, s * 0.34, s * 0.97, s * 0.66, s * 0.82, cy);
  line(s * 0.73, cy, cx + s * 0.16, cy);

  // --- Center Red Diamond, Crosshair Lines & Blue-and-White Jewel ---
  // White diamond clearing the center
  fill(tileABg);
  stroke(webRed);
  strokeWeight(1.8);
  quad(cx, cy - s * 0.16, cx + s * 0.16, cy, cx, cy + s * 0.16, cx - s * 0.16, cy);

  // Vertical & horizontal red lines crossing through the center diamond
  line(cx, cy - s * 0.16, cx, cy + s * 0.16);
  line(cx - s * 0.16, cy, cx + s * 0.16, cy);

  // Blue square in the center
  rectMode(CENTER);
  fill(jewelBlue);
  stroke(webRed);
  strokeWeight(1.5);
  rect(cx, cy, s * 0.11, s * 0.11);
  rectMode(CORNER);

  // White diamond inside the blue square (creates the 4 blue corner triangles!)
  fill(tileABg);
  stroke(webRed);
  strokeWeight(1.2);
  quad(
    cx, cy - s * 0.055,
    cx + s * 0.055, cy,
    cx, cy + s * 0.055,
    cx - s * 0.055, cy
  );

  // Thin black border around tile
  noFill();
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);
  pop();
}

// ==========================================
// 4. TILE B: GREEN SQUARE LAYERED BEHIND WHITE BAND
// ==========================================
function drawTileB(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background
  fill(tileBBg);
  noStroke();
  rect(0, 0, s, s);

  // STEP 1: Draw the two corner red circles (Top-Left & Bottom-Right)
  fill(cornerRed);
  noStroke();
  circle(s * 0.12, s * 0.12, s * 0.22); // Top-left red corner circle
  circle(s * 0.88, s * 0.88, s * 0.22); // Bottom-right red corner circle

  // STEP 2: Draw the large gray diamond outline
  noFill();
  stroke(frameGray);
  strokeWeight(1.8);
  quad(s * 0.50, 0, s, s * 0.50, s * 0.50, s, 0, s * 0.50);

  // STEP 3: Draw a tilted GREEN SQUARE in the center (two corners will peek out as green triangles!)

  push();
  translate(s * 0.50, s * 0.50);
  rectMode(CENTER);
  fill(squareGreen);
  noStroke();
  rect(0, 0, s * 0.44, s * 0.44);
  pop();

  // STEP 4: Draw the white diagonal band on top (covers the middle of the green square!)
  fill(tileBBg);
  stroke(frameGray);
  strokeWeight(1.8);
  quad(
    s * 0.34, 0,       // Top edge (left of center)
    s, s * 0.66,       // Right edge (below center)
    s * 0.66, s,       // Bottom edge (right of center)
    0, s * 0.34        // Left edge (above center)
  );

  // STEP 5: Draw the purple circle inside the diagonal band
  noStroke();
  fill(centerPurple);
  circle(s/2, s/2, s/6);

  // Thin black outer border around the whole tile
  noFill();
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);
  pop();
}
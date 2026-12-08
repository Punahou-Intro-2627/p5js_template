// Group 6: Isla and Scotty

// ==========================================
// 1. CONTROL PANEL (All RGB Numbers!)
// ==========================================
let tileSize = 150; // Change to 100 or 200 to change how many tiles fit!
let bgColor;

// --- Tile A Colors (8-Slice Wheel with Squares & Dots) ---
let tileABg;
let spokeBlack;
let slicePurple;
let sliceBlue;
let innerRingPink;

// --- Tile B Colors (Pink Diamond & Blue Corner Dots) ---
let tileBBg;
let gridPink;
let centerDiamondPink;
let cornerBlue;

// ==========================================
// 2. SETUP & MAIN GRID LOOP
// ==========================================
function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES); // Note: For sin() pulsing, use sin(frameCount * 3)

  // Main Canvas Background
  bgColor           = color(255, 255, 255); // White

  // Tile A Colors (RGB)
  tileABg           = color(252, 252, 252);
  spokeBlack        = color(30, 30, 30);
  slicePurple       = color(115, 85, 185);
  sliceBlue         = color(75, 155, 225);
  innerRingPink     = color(235, 130, 155);

  // Tile B Colors (RGB)
  tileBBg           = color(250, 250, 250);
  gridPink          = color(235, 135, 160);
  centerDiamondPink = color(235, 110, 140);
  cornerBlue        = color(65, 145, 220);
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
// 3. TILE A: 8-SLICE WHEEL WITH SQUARES & CIRCLES
// ==========================================
function drawTileA(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background
  fill(tileABg);
  noStroke();
  rect(0, 0, s, s);

  // --- Four Corner Quarter-Circles (Blue & Purple) ---
  fill(sliceBlue);
  arc(0, 0, s * 0.24, s * 0.24, 0, 90);         // Top-left
  arc(s, s, s * 0.24, s * 0.24, 180, 270);      // Bottom-right

  fill(slicePurple);
  arc(s, 0, s * 0.24, s * 0.24, 90, 180);       // Top-right
  arc(0, s, s * 0.24, s * 0.24, 270, 360);      // Bottom-left

  // --- 8-Slice Divider Lines (Cross + Diagonals) ---
  stroke(spokeBlack);
  strokeWeight(1.5);
  line(s * 0.5, 0, s * 0.5, s); // Vertical line
  line(0, s * 0.5, s, s * 0.5); // Horizontal line
  line(0, 0, s, s);             // Diagonal 1
  line(s, 0, 0, s);             // Diagonal 2

  // --- Ring of 8 Small Pink Dots Around Center ---
  noStroke();
  fill(innerRingPink);
  let ringDotSize = s * 0.085;
  for (let angle = 0; angle < 360; angle += 45) {
    let px = s * 0.5 + cos(angle) * (s * 0.22);
    let py = s * 0.5 + sin(angle) * (s * 0.22);
    circle(px, py, ringDotSize);
  }

  // --- Outer Shapes in Each of the 8 Slices ---
  rectMode(CENTER);

  // Top two purple squares
  fill(slicePurple);
  rect(s * 0.36, s * 0.14, s * 0.15, s * 0.15);
  rect(s * 0.64, s * 0.14, s * 0.15, s * 0.15);

  // Side two blue squares (left & right)
  fill(sliceBlue);
  rect(s * 0.14, s * 0.64, s * 0.15, s * 0.15);
  rect(s * 0.86, s * 0.64, s * 0.15, s * 0.15);

  // Upper-left & upper-right blue circles
  fill(sliceBlue);
  circle(s * 0.16, s * 0.34, s * 0.15);
  circle(s * 0.84, s * 0.34, s * 0.15);

  // Bottom two purple circles
  fill(slicePurple);
  circle(s * 0.32, s * 0.84, s * 0.16);
  circle(s * 0.68, s * 0.84, s * 0.16);

  rectMode(CORNER);

  // --- Center Purple Circle ---
  fill(slicePurple);
  stroke(spokeBlack);
  strokeWeight(1.5);
  circle(s * 0.5, s * 0.5, s * 0.15);

  // Thin black border around tile
  noFill();
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);
  pop();
}

// ==========================================
// 4. TILE B: PINK DIAMOND & BLUE CORNER DOTS
// ==========================================
function drawTileB(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background & black outer border
  fill(tileBBg);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);

  // --- Soft Pink Outer Frame & Grid Lines ---
  stroke(gridPink);
  strokeWeight(1.5);
  noFill();

  // Inner pink frame & diagonal corner connectors
  rect(s * 0.08, s * 0.08, s * 0.84, s * 0.84);
  line(0, 0, s * 0.32, s * 0.32);
  line(s, 0, s * 0.68, s * 0.32);
  line(0, s, s * 0.32, s * 0.68);
  line(s, s, s * 0.68, s * 0.68);

  // Pink cross & horizontal grid lines
  line(s * 0.5, 0, s * 0.5, s);
  line(0, s * 0.5, s, s * 0.5);
  line(0, s * 0.34, s, s * 0.34);
  line(0, s * 0.66, s, s * 0.66);
  line(s * 0.32, s * 0.08, s * 0.32, s * 0.92);
  line(s * 0.68, s * 0.08, s * 0.68, s * 0.92);

  // --- Solid Pink Center Diamond ---
  fill(centerDiamondPink);
  noStroke();
  quad(
    s * 0.50, s * 0.32, // Top point
    s * 0.60, s * 0.50, // Right point
    s * 0.50, s * 0.68, // Bottom point
    s * 0.40, s * 0.50  // Left point
  );

  // --- Four Inner Pink Dots & Four Outer Blue Dots ---
  let innerDotSize = s * 0.09;
  let outerDotSize = s * 0.13;

  // Inner pink dots along the diagonals
  fill(centerDiamondPink);
  circle(s * 0.34, s * 0.34, innerDotSize); // Top-left
  circle(s * 0.66, s * 0.34, innerDotSize); // Top-right
  circle(s * 0.36, s * 0.66, innerDotSize); // Bottom-left
  circle(s * 0.62, s * 0.64, innerDotSize); // Bottom-right

  // Outer blue dots in the 4 corners
  fill(cornerBlue);
  circle(s * 0.22, s * 0.22, outerDotSize); // Top-left
  circle(s * 0.75, s * 0.22, outerDotSize); // Top-right
  circle(s * 0.24, s * 0.78, outerDotSize); // Bottom-left
  circle(s * 0.75, s * 0.76, outerDotSize); // Bottom-right

  pop();
}
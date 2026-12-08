// Group 9: Addison and Kash

// ==========================================
// 1. CONTROL PANEL (All RGB Numbers!)
// ==========================================
let tileSize = 150; // Change to 100 or 200 to change how many tiles fit!
let bgColor;

// --- Tile A Colors (Diamond Frame, Green Center & Corner Dots) ---
let tileABg;
let frameGray;
let leftBlue;
let rightGreen;
let centerEmerald;
let centerGlowGreen;

// --- Tile B Colors (3x3 Grid with Red Circles, Blue Diamonds & Star) ---
let tileBBg;
let gridLineGray;
let cornerRed;
let edgeBlue;
let starSilver;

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
  frameGray       = color(155, 160, 175);
  leftBlue        = color(75, 115, 185);
  rightGreen      = color(75, 145, 75);
  centerEmerald   = color(35, 130, 75);
  centerGlowGreen = color(155, 205, 165);

  // Tile B Colors (RGB)
  tileBBg         = color(250, 250, 250);
  gridLineGray    = color(180, 165, 170);
  cornerRed       = color(220, 95, 105);
  edgeBlue        = color(85, 125, 195);
  starSilver      = color(195, 190, 175);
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
// 3. TILE A: DOUBLE DIAMOND & FOUR CORNER DOTS
// ==========================================
function drawTileA(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background & black outer border
  fill(tileABg);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);

  // --- Double-Lined Outer Gray Diamond ---
  noFill();
  stroke(frameGray);
  strokeWeight(2);
  // Outer diamond
  quad(s * 0.50, s * 0.04, s * 0.96, s * 0.50, s * 0.50, s * 0.96, s * 0.04, s * 0.50);
  // Inner parallel diamond
  strokeWeight(1.5);
  quad(s * 0.50, s * 0.14, s * 0.86, s * 0.50, s * 0.50, s * 0.86, s * 0.14, s * 0.50);

  // --- Four Corner Circles (Blue on Left, Green on Right) ---
  noStroke();
  let cornerDotSize = s * 0.18;

  // Left corners (Blue)
  fill(leftBlue);
  circle(s * 0.18, s * 0.16, cornerDotSize); // Top-left
  circle(s * 0.16, s * 0.82, cornerDotSize); // Bottom-left

  // Right corners (Green)
  fill(rightGreen);
  circle(s * 0.82, s * 0.16, cornerDotSize); // Top-right
  circle(s * 0.84, s * 0.82, cornerDotSize); // Bottom-right

  // --- Center Green Glow & Small Emerald Diamond ---
  // Soft green circle shading behind the center diamond
  fill(centerGlowGreen);
  circle(s * 0.50, s * 0.50, s * 0.28);

  // Crisp emerald-green diamond outline in the middle
  fill(centerGlowGreen);
  stroke(centerEmerald);
  strokeWeight(2.5);
  quad(
    s * 0.50, s * 0.40, // Top point
    s * 0.56, s * 0.50, // Right point
    s * 0.50, s * 0.60, // Bottom point
    s * 0.44, s * 0.50  // Left point
  );

  pop();
}

// ==========================================
// 4. TILE B: 3x3 GRID WITH RED CIRCLES, BLUE DIAMONDS & STAR
// ==========================================
function drawTileB(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background & black outer border
  fill(tileBBg);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);

  let cell = s / 3; // Each mini-square is 1/3 of the tile

  // --- 3x3 Grid Lines ---
  stroke(gridLineGray);
  strokeWeight(1.5);
  for (let i = 1; i < 3; i++) {
    line(cell * i, 0, cell * i, s); // Vertical lines
    line(0, cell * i, s, cell * i); // Horizontal lines
  }

  // --- Four Corner Red Circles ---
  noStroke();
  fill(cornerRed);
  let redDotSize = cell * 0.62;
  circle(cell * 0.5, cell * 0.5, redDotSize); // Top-left
  circle(cell * 2.5, cell * 0.5, redDotSize); // Top-right
  circle(cell * 0.5, cell * 2.5, redDotSize); // Bottom-left
  circle(cell * 2.5, cell * 2.5, redDotSize); // Bottom-right

  // --- Four Edge Blue Diamonds (Top, Bottom, Left, Right) ---
  fill(edgeBlue);
  let dW = cell * 0.36; // Diamond width
  let dH = cell * 0.64; // Diamond height
  drawTallDiamond(cell * 1.5, cell * 0.5, dW, dH); // Top-middle
  drawTallDiamond(cell * 1.5, cell * 2.5, dW, dH); // Bottom-middle
  drawTallDiamond(cell * 0.5, cell * 1.5, dW, dH); // Middle-left
  drawTallDiamond(cell * 2.5, cell * 1.5, dW, dH); // Middle-right

  // --- Center 5-Point Star ---
  fill(starSilver);
  stroke(90, 90, 90);
  strokeWeight(1.5);
  drawFivePointStar(s * 0.50, s * 0.50, cell * 0.36, cell * 0.15);

  pop();
}

// Helper for the 4 blue diamonds in Tile B
function drawTallDiamond(cx, cy, w, h) {
  quad(
    cx, cy - h * 0.5, // Top point
    cx + w * 0.5, cy, // Right point
    cx, cy + h * 0.5, // Bottom point
    cx - w * 0.5, cy  // Left point
  );
}

// Helper for the center 5-point star in Tile B (works with angleMode(DEGREES))
function drawFivePointStar(cx, cy, outerR, innerR) {
  beginShape();
  for (let i = 0; i < 10; i++) {
    // Start pointing straight up (-90 degrees) and alternate outer/inner points
    let angle = -90 + i * 36;
    let r = (i % 2 === 0) ? outerR : innerR;
    vertex(cx + cos(angle) * r, cy + sin(angle) * r);
  }
  endShape(CLOSE);
}
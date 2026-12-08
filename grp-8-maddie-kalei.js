// Group 8: Maddie and Kalei

// ==========================================
// 1. CONTROL PANEL (All RGB Numbers!)
// ==========================================
let tileSize = 150; // Change to 100 or 200 to change how many tiles fit!
let bgColor;

// --- Tile A Colors (Purple Web & Red/Purple Dots) ---
let tileABg;
let linePurple;
let dotPurple;
let accentRed;

// --- Tile B Colors (Nested Diamonds) ---
let tileBBg;
let frameGray;
let centerPurple;
let innerRed;
let outerPink;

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
  linePurple   = color(105, 75, 175);
  dotPurple    = color(115, 85, 185);
  accentRed    = color(210, 65, 85);

  // Tile B Colors (RGB)
  tileBBg      = color(250, 250, 250);
  frameGray    = color(90, 90, 90);
  centerPurple = color(115, 85, 185);
  innerRed     = color(195, 55, 80);
  outerPink    = color(240, 155, 175);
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
// 3. TILE A: PURPLE DIAMOND WEB & DOTS
// ==========================================
function drawTileA(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background
  fill(tileABg);
  noStroke();
  rect(0, 0, s, s);

  // --- Corner Triangles (Red & Purple) ---
  // Top-left corner
  fill(accentRed);
  triangle(0, 0, s * 0.16, 0, 0, s * 0.16);

  // Top-right corner
  fill(dotPurple);
  triangle(s, 0, s * 0.84, 0, s, s * 0.16);

  // Bottom-left corner
  fill(dotPurple);
  triangle(0, s, s * 0.16, s, 0, s * 0.84);

  // Bottom-right corner
  fill(accentRed);
  triangle(s, s, s * 0.84, s, s, s * 0.84);

  // --- Purple Cross, Diagonals & Diamond Frame ---
  stroke(linePurple);
  strokeWeight(1.5);
  noFill();

  // Cross & diagonal X lines
  line(s * 0.5, 0, s * 0.5, s);
  line(0, s * 0.5, s, s * 0.5);
  line(0, 0, s, s);
  line(s, 0, 0, s);

  // Large diamond connecting midpoints of the 4 sides
  quad(s * 0.5, 0, s, s * 0.5, s * 0.5, s, 0, s * 0.5);

  // --- Center Purple Circle ---
  fill(dotPurple);
  stroke(linePurple);
  circle(s * 0.5, s * 0.5, s * 0.14);

  // --- Inner Ring of 4 Bullseye Circles (Purple outline + Red center) ---
  let ringDist = s * 0.20;
  fill(tileABg);
  stroke(linePurple);
  circle(s * 0.5 - ringDist, s * 0.5 - ringDist * 0.4, s * 0.10);
  circle(s * 0.5 + ringDist, s * 0.5 - ringDist * 0.4, s * 0.10);
  circle(s * 0.5 - ringDist, s * 0.5 + ringDist * 0.4, s * 0.10);
  circle(s * 0.5 + ringDist, s * 0.5 + ringDist * 0.4, s * 0.10);

  // Tiny red centers inside those 4 circles
  noStroke();
  fill(accentRed);
  circle(s * 0.5 - ringDist, s * 0.5 - ringDist * 0.4, s * 0.04);
  circle(s * 0.5 + ringDist, s * 0.5 - ringDist * 0.4, s * 0.04);
  circle(s * 0.5 - ringDist, s * 0.5 + ringDist * 0.4, s * 0.04);
  circle(s * 0.5 + ringDist, s * 0.5 + ringDist * 0.4, s * 0.04);

  // --- Outer Ring of 6 Purple & Red Dots ---
  fill(dotPurple);
  circle(s * 0.34, s * 0.14, s * 0.11); // Top-left
  circle(s * 0.66, s * 0.86, s * 0.11); // Bottom-right
  circle(s * 0.14, s * 0.66, s * 0.11); // Bottom-left
  circle(s * 0.86, s * 0.34, s * 0.11); // Top-right

  fill(accentRed);
  circle(s * 0.66, s * 0.14, s * 0.11); // Top-right red dot
  circle(s * 0.34, s * 0.86, s * 0.11); // Bottom-left red dot

  // Thin black border around tile
  noFill();
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);
  pop();
}

// ==========================================
// 4. TILE B: NESTED DIAMOND & INNER SQUARE
// ==========================================
function drawTileB(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background & black outer border
  fill(tileBBg);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);

  // --- Large Outer Gray Diamond ---
  stroke(frameGray);
  strokeWeight(1.8);
  noFill();
  quad(s * 0.5, 0, s, s * 0.5, s * 0.5, s, 0, s * 0.5);

  // --- Inner Square Sitting Inside the Diamond ---
  rect(s * 0.25, s * 0.25, s * 0.50, s * 0.50);

  // --- Center Purple Diamond ---
  noStroke();
  fill(centerPurple);
  drawMiniDiamond(s * 0.50, s * 0.50, s * 0.16, s * 0.12);

  // --- Four Dark-Red Diamonds (Top, Bottom, Left, Right Pockets) ---
  fill(innerRed);
  drawMiniDiamond(s * 0.50, s * 0.14, s * 0.14, s * 0.09); // Top
  drawMiniDiamond(s * 0.50, s * 0.86, s * 0.14, s * 0.09); // Bottom
  drawMiniDiamond(s * 0.14, s * 0.50, s * 0.09, s * 0.14); // Left
  drawMiniDiamond(s * 0.86, s * 0.50, s * 0.09, s * 0.14); // Right

  // --- Four Soft-Pink Diamonds in the Outer Corners ---
  fill(outerPink);
  drawMiniDiamond(s * 0.14, s * 0.14, s * 0.12, s * 0.09); // Top-left
  drawMiniDiamond(s * 0.86, s * 0.14, s * 0.12, s * 0.09); // Top-right
  drawMiniDiamond(s * 0.14, s * 0.86, s * 0.12, s * 0.09); // Bottom-left
  drawMiniDiamond(s * 0.86, s * 0.86, s * 0.12, s * 0.09); // Bottom-right

  pop();
}

// Simple helper so we don't have to type 4 corner points for every small diamond!
function drawMiniDiamond(cx, cy, w, h) {
  quad(
    cx, cy - h * 0.5, // Top point
    cx + w * 0.5, cy, // Right point
    cx, cy + h * 0.5, // Bottom point
    cx - w * 0.5, cy  // Left point
  );
}
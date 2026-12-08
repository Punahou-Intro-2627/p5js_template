// Group 1: Ada and June

// ==========================================
// 1. CONTROL PANEL (All RGB Numbers!)
// ==========================================
let tileSize = 150; // Change to 100 or 200 to change how many tiles fit!
let bgColor;

// --- Tile A Colors (Diagonal Rainbow in RGB) ---
let redColor;
let orangeColor;
let yellowColor;
let greenColor;
let blueColor;
let purpleColor;

// --- Tile B Colors (Blue & Purple Pattern in RGB) ---
let tileBBg;
let lightBlue;
let darkPurple;
let lineWeight = 2;

// ==========================================
// 2. SETUP & MAIN GRID LOOP
// ==========================================
function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES); // Note: For sin() pulsing, use sin(frameCount * 3)

  // Define all colors using RGB (Red, Green, Blue from 0 to 255)
  bgColor     = color(255, 255, 255); // White

  // Tile A Rainbow Colors
  redColor    = color(230, 57, 70);
  orangeColor = color(244, 140, 6);
  yellowColor = color(249, 199, 79);
  greenColor  = color(82, 183, 136);
  blueColor   = color(58, 134, 255);
  purpleColor = color(74, 37, 170);

  // Tile B Theme Colors
  tileBBg     = color(250, 250, 250); // Off-white
  lightBlue   = color(78, 168, 222);
  darkPurple  = color(94, 53, 177);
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
// 3. TILE A: DIAGONAL RAINBOW STRIPES
// ==========================================
function drawTileA(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile
  noStroke();

  // Fill entire tile with purple first (RGB: 74, 37, 170)
  fill(purpleColor);
  rect(0, 0, s, s);

  // --- Top-Left Corner Bands ---
  fill(blueColor);
  triangle(0, 0, s * 0.72, 0, 0, s * 0.72);

  fill(greenColor);
  triangle(0, 0, s * 0.56, 0, 0, s * 0.56);

  fill(yellowColor);
  triangle(0, 0, s * 0.40, 0, 0, s * 0.40);

  fill(orangeColor);
  triangle(0, 0, s * 0.25, 0, 0, s * 0.25);

  fill(redColor);
  triangle(0, 0, s * 0.12, 0, 0, s * 0.12);

  // --- Bottom-Right Corner Bands (Mirrored) ---
  fill(blueColor);
  triangle(s, s, s * 0.28, s, s, s * 0.28);

  fill(greenColor);
  triangle(s, s, s * 0.44, s, s, s * 0.44);

  fill(yellowColor);
  triangle(s, s, s * 0.60, s, s, s * 0.60);

  fill(orangeColor);
  triangle(s, s, s * 0.75, s, s, s * 0.75);

  fill(redColor);
  triangle(s, s, s * 0.88, s, s, s * 0.88);

  // Thin black border around tile (RGB: 0, 0, 0)
  noFill();
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);
  pop();
}

// ==========================================
// 4. TILE B: WAVES, DOTS, SQUARES & GRID BAND
// ==========================================
function drawTileB(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background & border
  fill(tileBBg);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);

  strokeWeight(lineWeight);

  // --- Center Vertical Divider Line ---
  stroke(darkPurple);
  line(s * 0.5, 0, s * 0.5, s);

  // --- Middle Horizontal Ladder / Grid Band ---
  let bandTop = s * 0.44;
  let bandMid = s * 0.50;
  let bandBot = s * 0.56;

  stroke(darkPurple);
  line(0, bandTop, s, bandTop);
  line(0, bandBot, s, bandBot);
  stroke(lightBlue);
  line(0, bandMid, s, bandMid);

  // Vertical rungs inside the middle band
  for (let i = 1; i < 8; i++) {
    let rungX = (s / 8) * i;
    if (i % 2 === 0) {
      stroke(darkPurple);
    } else {
      stroke(lightBlue);
    }
    line(rungX, bandTop, rungX, bandBot);
  }

  // --- Top-Left Quadrant: Waves + Blue/Purple Dots ---
  noStroke();
  fill(lightBlue);
  circle(s * 0.25, s * 0.11, s * 0.08);
  fill(darkPurple);
  circle(s * 0.25, s * 0.33, s * 0.09);

  drawDoubleWave(s * 0.04, s * 0.21, s * 0.42);

  // --- Bottom-Right Quadrant: Waves + Flipped Dots ---
  noStroke();
  fill(darkPurple);
  circle(s * 0.75, s * 0.67, s * 0.09);
  fill(lightBlue);
  circle(s * 0.75, s * 0.89, s * 0.08);

  drawDoubleWave(s * 0.54, s * 0.77, s * 0.42);

  // --- Top-Right Quadrant: Stacked Squares + Curly Brackets ---
  noStroke();
  rectMode(CENTER);
  fill(darkPurple);
  rect(s * 0.75, s * 0.12, s * 0.14, s * 0.12);
  fill(lightBlue);
  rect(s * 0.75, s * 0.32, s * 0.16, s * 0.13);
  rectMode(CORNER);

  drawCurlyBracket(s * 0.58, s * 0.06, s * 0.32, darkPurple, -1);
  drawCurlyBracket(s * 0.92, s * 0.06, s * 0.32, lightBlue, 1);

  // --- Bottom-Left Quadrant: Flipped Squares + Curly Brackets ---
  noStroke();
  rectMode(CENTER);
  fill(lightBlue);
  rect(s * 0.25, s * 0.68, s * 0.14, s * 0.12);
  fill(darkPurple);
  rect(s * 0.25, s * 0.88, s * 0.16, s * 0.13);
  rectMode(CORNER);

  drawCurlyBracket(s * 0.10, s * 0.62, s * 0.32, lightBlue, -1);
  drawCurlyBracket(s * 0.42, s * 0.62, s * 0.32, darkPurple, 1);

  pop();
}

// Helper for the two wavy lines in Tile B
function drawDoubleWave(startX, startY, w) {
  noFill();
  strokeWeight(lineWeight);

  // Top light-blue wave
  stroke(lightBlue);
  beginShape();
  for (let i = 0; i <= w; i += 4) {
    let waveY = startY + sin(i * 12) * 3;
    vertex(startX + i, waveY);
  }
  endShape();

  // Bottom dark-purple wave
  stroke(darkPurple);
  beginShape();
  for (let i = 0; i <= w; i += 4) {
    let waveY = startY + 6 + sin(i * 12 + 40) * 3;
    vertex(startX + i, waveY);
  }
  endShape();
}

// Helper for the vertical curly lines flanking the squares in Tile B
function drawCurlyBracket(bx, by, h, col, dir) {
  noFill();
  stroke(col);
  strokeWeight(lineWeight);
  beginShape();
  for (let i = 0; i <= h; i += 3) {
    let offset = sin((i / h) * 360) * 4 * dir;
    vertex(bx + offset, by + i);
  }
  endShape();
}
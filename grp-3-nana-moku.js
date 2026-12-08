// Group 3: Nana and Moku

// ==========================================
// 1. CONTROL PANEL (All RGB Numbers!)
// ==========================================
let tileSize = 150; // Change to 100 or 200 to change how many tiles fit!
let bgColor;

// --- Tile A Colors (Geometric Red/Pink & Blue Lattice) ---
let tileABg;
let latticeBlue;
let latticePink;
let darkRedCircle;
let softPinkCircle;

// --- Tile B Colors (3 Columns of Dots & Striped Lines) ---
let tileBBg;
let col1Blue;
let col2LightBlue;
let col3Purple;
let lineGreen;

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
  latticeBlue    = color(85, 165, 225);
  latticePink    = color(240, 145, 165);
  darkRedCircle  = color(190, 50, 75);
  softPinkCircle = color(235, 115, 140);

  // Tile B Colors (RGB)
  tileBBg        = color(250, 250, 250);
  col1Blue       = color(30, 75, 175);
  col2LightBlue  = color(55, 155, 225);
  col3Purple     = color(115, 80, 195);
  lineGreen      = color(85, 175, 95);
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
// 3. TILE A: RED/PINK & BLUE GEOMETRIC LATTICE
// ==========================================
function drawTileA(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background
  fill(tileABg);
  noStroke();
  rect(0, 0, s, s);

  // --- Background Grid Lines (Pink & Blue) ---
  strokeWeight(1.5);
  for (let i = 1; i < 6; i++) {
    let pos = (s / 6) * i;
    // Alternate pink and blue grid lines
    if (i % 2 === 0) {
      stroke(latticeBlue);
    } else {
      stroke(latticePink);
    }
    line(pos, 0, pos, s); // Vertical grid line
    line(0, pos, s, pos); // Horizontal grid line
  }

  // --- Diagonal Blue X-Lines & Center Diamond ---
  stroke(latticeBlue);
  strokeWeight(1.5);
  line(0, 0, s, s);             // Main diagonal 1
  line(s, 0, 0, s);             // Main diagonal 2
  line(s * 0.5, 0, s, s * 0.5); // Upper-right diamond edge
  line(s, s * 0.5, s * 0.5, s); // Lower-right diamond edge
  line(s * 0.5, s, 0, s * 0.5); // Lower-left diamond edge
  line(0, s * 0.5, s * 0.5, 0); // Upper-left diamond edge

  // --- Center Small Blue Diamond & Dots ---
  fill(latticeBlue);
  noStroke();
  // Top & bottom small diamonds on center line
  quad(s * 0.5, s * 0.22, s * 0.55, s * 0.28, s * 0.5, s * 0.34, s * 0.45, s * 0.28);
  quad(s * 0.5, s * 0.66, s * 0.55, s * 0.72, s * 0.5, s * 0.78, s * 0.45, s * 0.72);

  // Small center dots
  circle(s * 0.5, s * 0.42, s * 0.04);
  circle(s * 0.5, s * 0.58, s * 0.04);
  fill(latticePink);
  circle(s * 0.42, s * 0.5, s * 0.035);
  circle(s * 0.58, s * 0.5, s * 0.035);

  // --- Four Outer Blue Triangles ---
  fill(latticeBlue);
  // Left pair
  triangle(s * 0.22, s * 0.32, s * 0.18, s * 0.44, s * 0.26, s * 0.44);
  triangle(s * 0.22, s * 0.56, s * 0.18, s * 0.68, s * 0.26, s * 0.68);
  // Right pair
  triangle(s * 0.78, s * 0.32, s * 0.74, s * 0.44, s * 0.82, s * 0.44);
  triangle(s * 0.78, s * 0.56, s * 0.74, s * 0.68, s * 0.82, s * 0.68);

  // --- Four Large Red & Pink Circles ---
  noStroke();
  fill(darkRedCircle);
  circle(s * 0.36, s * 0.16, s * 0.16); // Top-left
  circle(s * 0.64, s * 0.16, s * 0.16); // Top-right
  circle(s * 0.36, s * 0.82, s * 0.16); // Bottom-left

  fill(softPinkCircle);
  circle(s * 0.64, s * 0.82, s * 0.17); // Bottom-right (lighter pink)

  // Thin black border around tile
  noFill();
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);
  pop();
}

// ==========================================
// 4. TILE B: THREE COLUMNS OF DOTS & LINES
// ==========================================
function drawTileB(x, y, s) {
  push();
  translate(x, y); // Move (0, 0) to the top-left corner of this tile

  // Tile background & border
  fill(tileBBg);
  stroke(0, 0, 0);
  strokeWeight(1.5);
  rect(0, 0, s, s);

  // --- Two Multi-Color Vertical Divider Lines ---
  strokeWeight(2.5);
  // Left divider (blue + green lines side-by-side)
  stroke(col1Blue);
  line(s * 0.34, s * 0.10, s * 0.34, s * 0.90);
  stroke(lineGreen);
  line(s * 0.36, s * 0.10, s * 0.36, s * 0.90);

  // Right divider (light blue + purple lines side-by-side)
  stroke(col2LightBlue);
  line(s * 0.64, s * 0.10, s * 0.64, s * 0.90);
  stroke(col3Purple);
  line(s * 0.66, s * 0.10, s * 0.66, s * 0.90);

  // --- Three Columns of Colored Circles (3 dots per column) ---
  noStroke();
  let dotSize = s * 0.17;

  // Loop for top (0), middle (1), and bottom (2) rows of dots
  for (let i = 0; i < 3; i++) {
    let dotY = s * (0.22 + i * 0.28);

    // Column 1 (Left - Dark Blue)
    fill(col1Blue);
    circle(s * 0.18, dotY, dotSize);

    // Column 2 (Middle - Light Blue)
    fill(col2LightBlue);
    circle(s * 0.50, dotY, dotSize * 0.9);

    // Column 3 (Right - Purple)
    fill(col3Purple);
    circle(s * 0.82, dotY, dotSize);
  }

  pop();
}
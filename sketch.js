function setup() {
  createCanvas(400, 400);
}

function draw() {  
  background(220);
  textSize(36);
  textAlign(CENTER);
  text("Uh-oh!", width/2, height/6);
  text("This is the default sketch!", width/2, height/4);
  textSize(20)
  text("Find 'sketch.js' in index.html.", width/2, height/2);
  text("Replace it with the correct", width/2, 5 * height/8)
  text("file name for your group.", width/2, 3 * height/4);
  textSize(40);
  text(":)", width/2, 7 * height/8);
}

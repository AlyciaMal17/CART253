/**
 * ITEM 12: The heart (lives counter)
 * 2 circles + 1 triangle. full = pink, empty = see-through white.
 */
function setup() {
  createCanvas(400, 240);
}

function draw() {
  background(60, 100, 80);

  push();
  translate(120, 110);
  scale(6);
  drawHeart(0, 0, true);
  pop();

  push();
  translate(280, 110);
  scale(6);
  drawHeart(0, 0, false);
  pop();

  fill(255);
  noStroke();
  textAlign(CENTER);
  text("full", 120, 200);
  text("empty", 280, 200);
}

function drawHeart(x, y, full) {
  noStroke();
  fill(full ? color(255, 80, 100) : color(255, 255, 255, 60));
  ellipse(x - 5, y - 3, 11, 11);
  ellipse(x + 5, y - 3, 11, 11);
  triangle(x - 10, y - 1, x + 10, y - 1, x, y + 11);
}

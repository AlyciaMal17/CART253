/**
 * ITEM 9: The log (obstacle: jump over it)
 * Shadow ellipse, rounded rect body, dark stripe, and the cut end (2 ellipses).
 * Move the mouse up/down to change the scale s.
 */
function setup() {
  createCanvas(500, 300);
}

function draw() {
  background(150, 200, 130);
  let s = map(mouseY, 0, height, 1, 3.5, true);
  drawLog(250, 200, s);
  fill(255);
  noStroke();
  textAlign(CENTER);
  text("Move mouse up/down: scale", 250, 280);
}

function drawLog(x, y, s) {
  noStroke();
  fill(0, 0, 0, 50);
  ellipse(x, y, 110 * s, 16 * s);
  fill(110, 70, 40);
  rect(x - 55 * s, y - 36 * s, 110 * s, 36 * s, 14 * s);
  fill(85, 52, 30);
  rect(x - 45 * s, y - 26 * s, 90 * s, 4 * s);
  fill(200, 160, 110);
  ellipse(x + 55 * s, y - 18 * s, 18 * s, 34 * s);
  fill(150, 110, 70);
  ellipse(x + 55 * s, y - 18 * s, 8 * s, 18 * s);
}

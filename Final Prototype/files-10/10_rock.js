/**
 * ITEM 10: The rock (obstacle: jump over it)
 * Shadow, a big grey ellipse and a lighter ellipse as a highlight.
 * Move the mouse up/down to change the scale s.
 */
function setup() {
  createCanvas(500, 300);
}

function draw() {
  background(150, 200, 130);
  let s = map(mouseY, 0, height, 1, 3.5, true);
  drawRock(250, 200, s);
  fill(255);
  noStroke();
  textAlign(CENTER);
  text("Move mouse up/down: scale", 250, 280);
}

function drawRock(x, y, s) {
  noStroke();
  fill(0, 0, 0, 50);
  ellipse(x, y, 100 * s, 16 * s);
  fill(115, 120, 130);
  ellipse(x, y - 26 * s, 90 * s, 60 * s);
  fill(150, 155, 165);
  ellipse(x - 14 * s, y - 36 * s, 36 * s, 20 * s);
}

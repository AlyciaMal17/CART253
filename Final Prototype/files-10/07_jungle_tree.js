/**
 * ITEM 7: The jungle tree
 * Trunk = rect, leaves = 3 ellipses, hanging vine = a swaying line.
 * The game draws 16 of these, smaller (s) when they are farther away.
 * Move the mouse up/down to change the size (s).
 */
function setup() {
  createCanvas(400, 480);
}

function draw() {
  background(190, 240, 205);
  let s = map(mouseY, 0, height, 0.4, 1.2, true);
  noStroke();
  fill(90, 60, 40, 0);
  drawTree(200, 440, s);
  fill(60);
  noStroke();
  textAlign(CENTER);
  textSize(13);
  text("Move the mouse up/down: s = " + nf(s, 1, 2), 200, 470);
}

function drawTree(sx, sy, s) {
  noStroke();
  fill(90, 60, 40);
  rect(sx - 18 * s, sy - 300 * s, 36 * s, 300 * s);
  fill(20, 100, 60);
  ellipse(sx, sy - 310 * s, 170 * s, 110 * s);
  fill(30, 130, 75);
  ellipse(sx - 40 * s, sy - 290 * s, 110 * s, 80 * s);
  ellipse(sx + 45 * s, sy - 295 * s, 110 * s, 80 * s);

  stroke(50, 130, 60);
  strokeWeight(max(1, 4 * s));
  line(sx + 20 * s, sy - 300 * s, sx + 20 * s + sin(frameCount * 0.04) * 8 * s, sy - 180 * s);
}

/**
 * ITEM 8: The palm tree (beach, dialogue scene)
 * Trunk = thick line, fronds = 6 ellipses rotated around the top.
 * The whole thing sways with sin(frameCount).
 */
function setup() {
  createCanvas(300, 460);
}

function draw() {
  background(110, 200, 255);
  noStroke();
  fill(245, 215, 150);
  rect(0, 400, width, 60);

  push();
  translate(-300, 0); // moves the tree from x=590 to the middle of this small canvas
  drawPalmTree();
  pop();
}

function drawPalmTree() {
  let sway = sin(frameCount * 0.02) * 6;
  stroke(130, 85, 45);
  strokeWeight(14);
  line(590, 400, 575 + sway, 170);
  noStroke();
  fill(40, 170, 80);
  push();
  translate(575 + sway, 170);
  for (let i = 0; i < 6; i++) {
    push();
    rotate(map(i, 0, 5, -PI * 0.95, -PI * 0.05));
    ellipse(45, 0, 90, 18);
    pop();
  }
  pop();
}

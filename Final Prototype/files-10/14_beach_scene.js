/**
 * ITEM 14: The beach background (dialogue scene)
 * Sky gradient (a line per row), sun (2 ellipses), sea, animated waves,
 * sand, and the swaying palm tree.
 */
function setup() {
  createCanvas(640, 480);
}

function draw() {
  drawBeachScene();
}

function drawBeachScene() {
  let top = color(110, 200, 255);
  let bottom = color(255, 225, 170);
  for (let y = 0; y < 260; y++) {
    stroke(lerpColor(top, bottom, y / 260));
    line(0, y, width, y);
  }
  noStroke();
  fill(255, 240, 170, 60);
  ellipse(450, 110, 150);
  fill(255, 245, 190);
  ellipse(450, 110, 80);

  fill(40, 170, 200);
  rect(0, 250, width, 80);
  fill(255, 255, 255, 120);
  for (let x = 0; x < width; x += 40) {
    ellipse(x + sin(frameCount * 0.03 + x) * 6, 290, 28, 4);
  }
  fill(245, 215, 150);
  rect(0, 320, width, height - 320);

  // Palm tree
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

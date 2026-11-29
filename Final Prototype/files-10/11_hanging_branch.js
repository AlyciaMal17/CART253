/**
 * ITEM 11: The hanging branch (obstacle: slide under it)
 * A thick bezier() curve for the branch, then 9 vines (line + ellipse leaf)
 * that sway with sin(frameCount).
 */
function setup() {
  createCanvas(640, 300);
}

function draw() {
  background(190, 240, 205);
  drawBranch(width / 2, 250, 1.2);
}

function drawBranch(x, y, s) {
  // A thick branch with hanging vines stretches across the whole path
  let top = y - 100 * s;
  noFill();
  stroke(100, 65, 40);
  strokeWeight(16 * s);
  bezier(x - 260 * s, top - 10 * s, x - 120 * s, top + 14 * s, x + 120 * s, top + 14 * s, x + 260 * s, top - 10 * s);
  for (let i = -4; i <= 4; i++) {
    let vx = x + i * 55 * s + sin(frameCount * 0.05 + i) * 6 * s;
    let len = (40 + (abs(i) % 3) * 14) * s;
    stroke(50, 130, 60);
    strokeWeight(max(1, 4 * s));
    line(x + i * 55 * s, top + 8 * s, vx, top + 8 * s + len);
    noStroke();
    fill(60, 170, 80);
    ellipse(vx, top + 8 * s + len, 16 * s, 24 * s);
  }
}

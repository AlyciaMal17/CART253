/**
 * ITEM 6: The five pieces of jewelry
 * One function, drawJewelry(type, x, y, scale), draws every piece.
 * In the game each one sits on a pulsing yellow glow and bounces.
 */
const ALL_JEWELS = ["necklace", "bracelet", "earrings", "ring", "crown"];

function setup() {
  createCanvas(640, 260);
}

function draw() {
  background(60, 60, 70);
  for (let i = 0; i < ALL_JEWELS.length; i++) {
    let x = 64 + i * 128;
    let y = 120 + sin(frameCount * 0.08 + i) * 8; // little floating motion

    // Glow behind the jewel
    noStroke();
    fill(255, 230, 120, 60 + sin(frameCount * 0.15 + i) * 30);
    ellipse(x, y, 56 * 2.3);

    drawJewelry(ALL_JEWELS[i], x, y, 3);

    fill(255);
    textAlign(CENTER);
    textSize(14);
    text(ALL_JEWELS[i], x, 230);
  }
}

function drawJewelry(type, x, y, sc) {
  push();
  translate(x, y);
  scale(sc);
  if (type === "necklace") {
    noFill();
    stroke(255, 215, 0);
    strokeWeight(3);
    arc(0, -4, 34, 34, PI * 0.1, PI * 0.9);
    noStroke();
    fill(220, 40, 80);
    ellipse(0, 16, 10, 13);
  } else if (type === "bracelet") {
    noFill();
    stroke(255, 215, 0);
    strokeWeight(5);
    ellipse(0, 0, 34, 20);
    noStroke();
    fill(220, 40, 80);
    ellipse(-15, 0, 6);
    fill(60, 160, 255);
    ellipse(0, 10, 6);
    fill(80, 220, 120);
    ellipse(15, 0, 6);
  } else if (type === "earrings") {
    for (let dx = -9; dx <= 9; dx += 18) {
      stroke(255, 215, 0);
      strokeWeight(2);
      line(dx, -14, dx, -6);
      noStroke();
      fill(80, 200, 255);
      ellipse(dx, 2, 9, 13);
    }
  } else if (type === "ring") {
    noFill();
    stroke(255, 215, 0);
    strokeWeight(4);
    ellipse(0, 4, 22, 22);
    noStroke();
    fill(200, 240, 255);
    quad(0, -18, 7, -10, 0, -2, -7, -10);
  } else if (type === "crown") {
    noStroke();
    fill(255, 210, 40);
    beginShape();
    vertex(-18, 10);
    vertex(-18, -6);
    vertex(-9, 2);
    vertex(0, -12);
    vertex(9, 2);
    vertex(18, -6);
    vertex(18, 10);
    endShape(CLOSE);
    fill(200, 150, 20);
    rect(-18, 8, 36, 6);
    fill(220, 40, 80);
    ellipse(0, 3, 6);
    fill(60, 160, 255);
    ellipse(-10, 5, 5);
    ellipse(10, 5, 5);
  }
  pop();
}

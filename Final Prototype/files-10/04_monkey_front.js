/**
 * ITEM 4: The monkey - FRONT VIEW (used in the dialogue scene)
 * hasPack = true draws the stolen backpack hugged against his belly.
 */
function setup() {
  createCanvas(640, 360);
}

function draw() {
  background(255, 235, 190);

  push();
  translate(190, 190);
  scale(3);
  drawMonkeyFront(false);
  pop();

  push();
  translate(440, 190);
  scale(3);
  drawMonkeyFront(true);
  pop();

  fill(60);
  noStroke();
  textAlign(CENTER);
  textSize(15);
  text("no backpack", 190, 330);
  text("with stolen backpack", 440, 330);
}

function drawMonkeyFront(hasPack) {
  noFill();
  stroke(120, 75, 40);
  strokeWeight(7);
  bezier(14, 28, 46, 46, 52, 6, 34, 0);

  noStroke();
  fill(130, 80, 45);
  ellipse(0, 12, 44, 54);
  ellipse(-11, 38, 13, 20);
  ellipse(11, 38, 13, 20);
  fill(220, 180, 130);
  ellipse(0, 16, 26, 32);

  stroke(130, 80, 45);
  strokeWeight(8);
  line(-18, 0, -26, 26);
  line(18, 0, 26, 26);

  noStroke();
  fill(130, 80, 45);
  ellipse(-21, -14, 15);
  ellipse(21, -14, 15);
  ellipse(0, -12, 40, 36);
  fill(230, 190, 150);
  ellipse(-21, -14, 8);
  ellipse(21, -14, 8);
  ellipse(0, -8, 28, 22);
  fill(30, 20, 15);
  ellipse(-6, -13, 5);
  ellipse(6, -13, 5);
  noFill();
  stroke(30, 20, 15);
  strokeWeight(1.5);
  arc(0, -6, 12, 8, 0, PI);

  // Hugging the stolen backpack
  if (hasPack) {
    noStroke();
    fill(230, 70, 60);
    rect(-20, 12, 40, 34, 8);
    fill(255, 200, 60);
    rect(-4, 26, 8, 6);
    fill(255, 230, 120);
    ellipse(-8, 12, 7);
    fill(120, 220, 255);
    ellipse(8, 11, 6);
  }
}

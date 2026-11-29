/**
 * ITEM 2: The tourist - FRONT VIEW (used in the dialogue scene)
 * One function, three moods: "happy", "shocked", "angry".
 * hasPack draws the red backpack behind the shoulders.
 */
function setup() {
  createCanvas(640, 360);
}

function draw() {
  background(255, 235, 190);

  push();
  translate(110, 175);
  scale(1.3);
  drawTouristFront("happy", true);
  pop();

  push();
  translate(320, 175);
  scale(1.3);
  drawTouristFront("shocked", false);
  pop();

  push();
  translate(530, 175);
  scale(1.3);
  drawTouristFront("angry", false);
  pop();

  fill(60);
  noStroke();
  textAlign(CENTER);
  textSize(15);
  text("happy + backpack", 110, 330);
  text("shocked", 320, 330);
  text("angry", 530, 330);
}

function drawTouristFront(mood, hasPack) {
  noStroke();

  // Backpack (behind the shoulders)
  if (hasPack) {
    fill(230, 70, 60);
    rect(-34, -48, 68, 86, 12);
    fill(200, 50, 45);
    rect(-34, -48, 68, 24, 12);
  }

  // Legs, shoes, shorts, shirt
  fill(235, 190, 150);
  rect(-18, 40, 13, 48, 4);
  rect(5, 40, 13, 48, 4);
  fill(245);
  ellipse(-12, 90, 20, 9);
  ellipse(12, 90, 20, 9);
  fill(50, 120, 200);
  rect(-24, 22, 48, 26, 6);
  fill(255, 150, 80);
  rect(-26, -40, 52, 66, 10);
  fill(255, 255, 255, 200);
  ellipse(-12, -22, 10);
  ellipse(8, -8, 9);
  fill(240, 70, 120);
  ellipse(10, -26, 9);
  ellipse(-8, -4, 8);

  // Arms go up when surprised or angry
  stroke(235, 190, 150);
  strokeWeight(11);
  if (mood === "shocked" || mood === "angry") {
    line(-26, -30, -48, -62);
    line(26, -30, 48, -62);
  } else {
    line(-26, -30, -34, 10);
    line(26, -30, 34, 10);
  }

  // Head and sun hat
  noStroke();
  fill(235, 190, 150);
  ellipse(0, -62, 46, 46);
  fill(240, 210, 110);
  ellipse(0, -76, 82, 18);
  ellipse(0, -86, 44, 30);
  fill(220, 60, 60);
  rect(-22, -82, 44, 6);

  // Face
  if (mood === "happy") {
    fill(20);
    rect(-17, -68, 15, 9, 3);
    rect(2, -68, 15, 9, 3);
    noFill();
    stroke(120, 50, 40);
    strokeWeight(2);
    arc(0, -56, 18, 12, 0, PI);
  } else if (mood === "shocked") {
    fill(255);
    ellipse(-8, -64, 12);
    ellipse(8, -64, 12);
    fill(0);
    ellipse(-8, -64, 4);
    ellipse(8, -64, 4);
    fill(120, 40, 40);
    ellipse(0, -48, 10, 14);
  } else {
    fill(0);
    ellipse(-8, -62, 5);
    ellipse(8, -62, 5);
    stroke(60, 30, 20);
    strokeWeight(3);
    line(-14, -72, -3, -66);
    line(14, -72, 3, -66);
    noFill();
    strokeWeight(2);
    arc(0, -46, 16, 10, PI, TWO_PI);
  }
}

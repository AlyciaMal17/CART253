/**
 * ITEM 1: The tourist - BACK VIEW (the one you control while running)
 * Built only from rect() and ellipse() shapes, drawn from the feet upward.
 * (0, 0) is the bottom of the feet, so everything has a negative y.
 *
 * Click = jump pose (legs tuck in)   |   Hold DOWN arrow = slide squash
 */
let h = 0; // stands in for player.h (height above the ground)

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(235, 240, 230);

  // Shadow on the ground
  noStroke();
  fill(0, 0, 0, 50);
  ellipse(200, 332, 60 * 2 - h * 0.3, 16 * 2);

  push();
  translate(200, 330 - h);
  scale(2);
  if (keyIsDown(DOWN_ARROW)) {
    scale(1.15, 0.55); // squash down to slide under branches
  }
  drawTouristBack();
  pop();

  fill(60);
  textAlign(CENTER);
  textSize(14);
  text("Click: jump pose   |   Hold DOWN: slide", width / 2, 380);
}

function mousePressed() {
  h = h > 0 ? 0 : 40;
}

function drawTouristBack() {
  let phase = frameCount * 0.3;
  let liftL = h > 0 ? 8 : max(0, sin(phase)) * 14;
  let liftR = h > 0 ? 8 : max(0, -sin(phase)) * 14;
  noStroke();

  // Legs and shoes (running animation)
  fill(235, 190, 150);
  rect(-20, -50, 14, 50 - liftL, 4);
  rect(6, -50, 14, 50 - liftR, 4);
  fill(245);
  ellipse(-13, -liftL, 18, 9);
  ellipse(13, -liftR, 18, 9);

  // Shorts and Hawaiian shirt
  fill(50, 120, 200);
  rect(-24, -72, 48, 28, 6);
  fill(255, 150, 80);
  rect(-26, -122, 52, 56, 10);
  fill(255, 255, 255, 200);
  ellipse(-10, -105, 10);
  ellipse(8, -95, 8);
  ellipse(-2, -78, 9);
  fill(240, 70, 120);
  ellipse(10, -108, 9);
  ellipse(-8, -90, 8);

  // Swinging arms
  push();
  translate(-27, -116);
  rotate(sin(phase) * 0.5);
  fill(255, 150, 80);
  rect(-6, 0, 12, 26, 5);
  fill(235, 190, 150);
  rect(-5, 24, 10, 18, 5);
  pop();
  push();
  translate(27, -116);
  rotate(-sin(phase) * 0.5);
  fill(255, 150, 80);
  rect(-6, 0, 12, 26, 5);
  fill(235, 190, 150);
  rect(-5, 24, 10, 18, 5);
  pop();

  // Back of the head and sun hat
  fill(110, 70, 40);
  ellipse(0, -136, 34, 32);
  fill(240, 210, 110);
  ellipse(0, -144, 70, 16);
  ellipse(0, -152, 38, 26);
  fill(220, 60, 60);
  rect(-19, -150, 38, 6);
}

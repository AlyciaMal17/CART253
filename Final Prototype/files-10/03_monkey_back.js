/**
 * ITEM 3: The monkey - BACK VIEW (the thief you chase, swinging on a vine)
 * He leans (rotate) as he swings. Backpack is drawn on his back.
 */
function setup() {
  createCanvas(400, 420);
}

function draw() {
  background(190, 235, 205);

  let lean = sin(frameCount * 0.04) * 0.3;
  let mx = 200 + sin(frameCount * 0.04) * 40;
  let my = 230;
  let sc = 4;

  // The vine he's swinging on
  stroke(70, 130, 50);
  strokeWeight(8);
  noFill();
  bezier(200, -20, 200, my * 0.4, mx - lean * 60 * sc, my * 0.8, mx, my - 44 * sc);

  push();
  translate(mx, my);
  scale(sc);
  rotate(lean);
  drawMonkeyBack();
  pop();
}

function drawMonkeyBack() {
  // Tail
  noFill();
  stroke(120, 75, 40);
  strokeWeight(7);
  bezier(0, 26, 14, 50, 40, 45, 36, 22);

  // Arms up to the vine
  line(-14, -8, -4, -44);
  line(14, -8, 4, -44);

  // Body and legs
  noStroke();
  fill(130, 80, 45);
  ellipse(0, 10, 44, 54);
  ellipse(-10, 38, 13, 20);
  ellipse(10, 38, 13, 20);

  // The stolen backpack, with jewelry peeking out
  fill(230, 70, 60);
  rect(-17, -4, 34, 38, 8);
  fill(200, 50, 45);
  rect(-17, -4, 34, 12, 8);
  fill(255, 200, 60);
  rect(-4, 14, 8, 6);
  fill(255, 230, 120);
  ellipse(-6, -6, 7);
  fill(120, 220, 255);
  ellipse(6, -5, 6);

  // Back of the head
  fill(130, 80, 45);
  ellipse(-20, -22, 15);
  ellipse(20, -22, 15);
  ellipse(0, -22, 38, 34);
  fill(100, 60, 35);
  ellipse(0, -24, 24, 18);

  // Hands
  fill(100, 60, 35);
  ellipse(0, -44, 10);
}

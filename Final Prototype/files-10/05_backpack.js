/**
 * ITEM 5: The backpack - the 3 ways it appears in the game.
 * In the game it is drawn inside the tourist/monkey functions;
 * here the exact same shapes are pulled out so you can show it alone.
 */
function setup() {
  createCanvas(640, 340);
}

function draw() {
  background(255, 235, 190);

  push();
  translate(120, 170);
  scale(2);
  drawBackpackTourist();
  pop();

  push();
  translate(320, 150);
  scale(3.5);
  drawBackpackOnMonkeyBack();
  pop();

  push();
  translate(520, 150);
  scale(3.5);
  drawBackpackHugged();
  pop();

  fill(60);
  noStroke();
  textAlign(CENTER);
  textSize(14);
  text("tourist's backpack", 120, 300);
  text("on the monkey's back", 320, 300);
  text("hugged by the monkey", 520, 300);
}

// Tourist's backpack (drawn behind the shoulders in the dialogue)
function drawBackpackTourist() {
  noStroke();
  fill(230, 70, 60);
  rect(-34, -48, 68, 86, 12);
  fill(200, 50, 45);
  rect(-34, -48, 68, 24, 12);
}

// On the monkey's back (chase), with jewelry peeking out
function drawBackpackOnMonkeyBack() {
  noStroke();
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
}

// Hugged in front of the monkey (dialogue)
function drawBackpackHugged() {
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

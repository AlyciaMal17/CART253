/**
 * Redo Final Project - Feed the monkey (don't let him eat the jewelry!) 
 * Alycia Malonga
 * 
 */

"use strict";

let jungle;
let bananaLanes = [];
let monkeyLane = 1;
let monkeyY = 500;
let bananas = [];
let nextBananaAt = 0;
let diamonds = [];
let nextDiamondAt = 0;
const minBananaDelay = 2500;
const maxBananaDelay = 4000;
const maxBananasAtOnce = 2;
const minDiamondDelay = 3500;
const maxDiamondDelay = 5500;

async function setup() {
// Create a canvas to draw on
createCanvas(640, 540);
bananaLanes = [width / 6, width / 2, 5 * width / 6];
jungle = await loadImage("assets/images/ImageBackground.jpg");
nextBananaAt = millis() + random(minBananaDelay, maxBananaDelay);
nextDiamondAt = millis() + random(1000, 2500);
}

/**
 * Draws the background and needed shape for the project example 2
 */
function draw() {
  image(jungle, 0, 0, width, height);

  if (millis() >= nextBananaAt) {
    if (bananas.length < maxBananasAtOnce) {
      bananas.push({
        x: random(bananaLanes),
        y: -20,
        speed: random(2, 4),
        size: random(0.8, 1.2)
      });
    }
    nextBananaAt = millis() + random(minBananaDelay, maxBananaDelay);
  }

  if (millis() >= nextDiamondAt) {
    const availableLanes = bananaLanes.filter(
      lane => !bananas.some(banana => banana.x === lane)
    );
    diamonds.push({
      x: random(availableLanes.length ? availableLanes : bananaLanes),
      y: -30,
      speed: random(2, 4),
      size: random(0.8, 1.2)
    });
    nextDiamondAt = millis() + random(minDiamondDelay, maxDiamondDelay);
  }

  for (const banana of bananas) {
    banana.y += banana.speed;
    drawBanana(banana);
  }
  bananas = bananas.filter(banana => banana.y < height + 30);

  for (const diamond of diamonds) {
    diamond.y += diamond.speed;
    drawDiamond(diamond);
  }
  diamonds = diamonds.filter(diamond => diamond.y < height + 40);

  push();
  translate(bananaLanes[monkeyLane], monkeyY);
  scale(0.3);
  translate(-320, -580);

//Character Design - Monkey;
//Create a brown oval for the body of the character
fill(150, 75, 0);
ellipse(320, 320, 300, 500);

// Ears - farther outward and lower
  fill(150, 75, 0);
  stroke(0);
  strokeWeight(7);
  circle(175, 210, 105);
  circle(465, 210, 105);

// Inner ears
  fill(193, 154, 107);
  stroke(0);
  strokeWeight(4);
  circle(175, 210, 55);
  circle(465, 210, 55);

// Monkey's body and head with black outline
  fill(150, 75, 0);
  stroke(0);
  strokeWeight(7);
  ellipse(320, 320, 300, 500);

// Smile - a curved arc for the mouth
noFill();
stroke(0);
strokeWeight(5);
// smile curve
arc(320, 250, 100, 60, 0, PI); 

  // eye circle 1
fill (0, 0, 0)
circle (365, 150, 50)

// eye circle 2
fill (0, 0, 0)
circle (265,150, 50)

// eye circle 1
fill (255, 255, 255)
circle (280, 140, 20)

// eye circle 2
fill (255, 255, 255)
circle (380,140, 20)


// Monkey's muzzle
  fill(220, 185, 145);
  stroke(0);
  strokeWeight(4);
  ellipse(320, 250, 145, 75);

// Nose
  fill(0);
  noStroke();
  ellipse(320, 235, 45, 25);

// Mouth
  noFill();
  stroke(0);
  strokeWeight(5);
  arc(320, 260, 75, 45, 0, PI);

// Overalls
  fill(210, 4, 45);
  stroke(0);
  strokeWeight(7);
  rect(190, 380, 260, 200);

// Inner overalls
  fill(80, 130, 220);
  stroke(0);
  strokeWeight(5);
  rect(220, 410, 200, 110);

//The backpack
// Create a blue rectangle for the overalls of the character;
// Outer rectangle - darker blue, bigger, overlapping the minion's body
noStroke();
// cherry red 
fill(210, 4, 45); 
rect(190, 380, 260, 200);
  
// Create a blue rectangle for the overalls of the character
// Outer rectangle - darker blue, bigger, overlapping the minion's body
noStroke();
// dark navy blue
fill(210, 4, 45); 
rect(190, 380, 260, 200);

// Inner rectangle - lighter blue, smaller, centered on top of the darker one
// lighter blue
fill(80, 130, 220); 
rect(220, 410, 200, 110);

// Backpack straps and carry handle
strokeCap(ROUND);

stroke(0);
strokeWeight(5);
fill(150, 0, 30);
rect(190, 410, 30, 100, 12);
rect(420, 410, 30, 100, 12);

noFill();
stroke(0);
strokeWeight(16);
arc(320, 380, 100, 70, PI, TWO_PI);

stroke(150, 0, 30);
strokeWeight(9);
arc(320, 380, 100, 70, PI, TWO_PI);

pop();
  
  
}

function keyPressed() {
const step = 20;

if (key === RIGHT_ARROW) {
  monkeyLane = constrain(monkeyLane + 1, 0, bananaLanes.length - 1);
} else if (key === LEFT_ARROW) {
  monkeyLane = constrain(monkeyLane - 1, 0, bananaLanes.length - 1);
} else if (key === UP_ARROW) {
  monkeyY = constrain(monkeyY - step, 230, height);
} else if (key === DOWN_ARROW) {
  monkeyY = constrain(monkeyY + step, 230, height);
} else {
  return;
}

return false;
}

function drawBanana(banana) {
  push();
  translate(banana.x, banana.y);
  scale(banana.size);
  noFill();
  strokeCap(ROUND);

  stroke(250, 220, 50);
  strokeWeight(14);
  arc(0, 0, 50, 50, 0.3, PI - 0.3);

  stroke(235, 190, 30);
  strokeWeight(3);
  arc(0, 0, 36, 36, 0.5, PI - 0.5);

  stroke(90, 60, 20);
  strokeWeight(5);
  point(-23, 6);
  line(23, 6, 26, 0);
  pop();
}

function drawDiamond(diamond) {
  push();
  translate(diamond.x, diamond.y);
  scale(diamond.size);
  noFill();
  stroke(255, 215, 0);
  strokeWeight(6);
  ellipse(0, 4, 42, 42);

  stroke(40, 100, 160);
  strokeWeight(2);
  fill(170, 230, 255);
  triangle(-12, -24, 12, -24, 0, -8);
  pop();
}


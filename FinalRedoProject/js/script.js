/**
 * Redo Final Project - Feed the monkey (don't let him eat the jewelry!) 
 * Alycia Malonga
 * 
 */



"use strict";

let jungle;
let jungleSound;
let jungleSoundStarted = false;
let bananaLanes = [];
let monkeyLane = 1;
let monkeyY = 500;
let fallingItems = [];
let nextWaveAt = 0;
const monkeySpeech = ["Yummy!", "Ouu!", "BANANA!", "MINE"];
let currentSpeech;
const initialWaveDelay = 3000;
const fasterWaveDelay = 600;
const fastestWaveDelay = 300;
const maximumItemSpeed = 14;
const firstDifficultyIncrease = 30 * 1000;
const secondDifficultyIncrease = 60 * 1000;

// Current score (number of bananas collected)
let score = 0;

// How long is the game (in milliseconds)
let gameTime = 90 * 1000; // 90 seconds
// When the game started, used to show the countdown
let gameStartTime;
// Is the game over yet?
let gameOver = false;


async function setup() {
// Create a canvas to draw on
createCanvas(640, 540);
bananaLanes = [width / 6, width / 2, 5 * width / 6];
jungleSound = new Audio("assets/sounds/JungleSound2.1_web.wav");
jungleSound.loop = false;
jungle = await loadImage("assets/images/ImageBackground.jpg");
nextWaveAt = millis() + 1500;
randomizeSpeech();


 // Start the timer for the game to be over
  gameStartTime = millis();
  startGameOverTimer();
}

/**
 * Starts a timer that will end the game
 */
function startGameOverTimer() {
  setTimeout(endGame, gameTime);
}

/**
 * Ends the game
 */
function endGame() {
  gameOver = true;
}


/**
 * Draws the background and needed shape for the project example 2
 */
function draw() {
  if (!jungle) {
    return;
  }

  image(jungle, 0, 0, width, height);

  if (fallingItems.length === 0 && millis() >= nextWaveAt) {
    spawnWave();
  }

  for (const item of fallingItems) {
    item.y += item.speed;
    if (caughtByMonkey(item)) {
      item.caught = true;
      continue;
    }
    drawFallingItem(item);
  }
  const remainingItems = fallingItems.filter(
    item => !item.caught && item.y < height + 40
  );
  if (fallingItems.length > 0 && remainingItems.length === 0) {
    nextWaveAt = millis() + getWaveDelay();
  }
  fallingItems = remainingItems;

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

const labelX = monkeyLane === 2
  ? bananaLanes[monkeyLane] - 64
  : bananaLanes[monkeyLane] + 64;

push();
textSize(14);
textAlign(monkeyLane === 2 ? RIGHT : LEFT, CENTER);
stroke(0);
strokeWeight(2);
fill(255);
text(currentSpeech, labelX, monkeyY - 78);
pop();

push();
noStroke();
fill(0, 0, 0, 150);
rect(0, 0, width, 40);
textSize(20);
textAlign(CENTER, TOP);
stroke(0);
strokeWeight(2);
fill(255);
text("Feed the monkey! Don't let him eat the jewelry!", width / 2, 8);
pop();

// Always display the score and the timer
  drawScore();

  // If the game is over, show the game over message
  if (gameOver) {
    drawGameOver();
  }
}

function drawScore() {
  const secondsRemaining = Math.ceil(
    Math.max(0, gameTime - (millis() - gameStartTime)) / 1000
  );

  push();
  noStroke();
  fill(0, 0, 0, 170);
  rect(10, 50, 110, 46, 5);
  textAlign(LEFT, TOP);
  textSize(14);
  stroke(0);
  strokeWeight(2);
  fill(255);
  text(`Score: ${score}`, 18, 54);
  text(`Time: ${secondsRemaining}`, 18, 74);
  pop();
}

function drawGameOver() {
  push();
  noStroke();
  fill(0, 0, 0, 180);
  rect(0, 0, width, height);
  textAlign(CENTER, CENTER);
  textSize(30);
  stroke(0);
  strokeWeight(3);
  fill(255);
  text("Time's up!", width / 2, height / 2 - 18);
  textSize(18);
  text(`Final score: ${score}`, width / 2, height / 2 + 20);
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

startJungleSound();

return false;
}

function mousePressed() {
  startJungleSound();
}

function startJungleSound() {
  if (jungleSoundStarted) {
    return;
  }

  jungleSoundStarted = true;
  jungleSound.play().catch(error => {
    jungleSoundStarted = false;
    console.error("Could not play jungle sound:", error);
  });
}

function randomizeSpeech() {
  const choices = monkeySpeech.filter(message => message !== currentSpeech);
  currentSpeech = random(choices);
}

function spawnWave() {
  const lanes = [...bananaLanes];
  for (let index = lanes.length - 1; index > 0; index--) {
    const swapIndex = floor(random(index + 1));
    [lanes[index], lanes[swapIndex]] = [lanes[swapIndex], lanes[index]];
  }

  const types = ["banana", "diamond", "necklace"];
  const slowItemIndex = floor(random(types.length));
  const speed = getItemSpeed();

  fallingItems = types.map((type, index) => ({
    type,
    x: lanes[index],
    y: -30,
    speed: index === slowItemIndex ? speed * 0.8 : speed,
    size: random(0.8, 1.2)
  }));
}

function getWaveDelay() {
  const elapsedTime = millis() - gameStartTime;

  if (elapsedTime < firstDifficultyIncrease) {
    return initialWaveDelay;
  }

  if (elapsedTime < secondDifficultyIncrease) {
    const progress = (elapsedTime - firstDifficultyIncrease)
      / (secondDifficultyIncrease - firstDifficultyIncrease);
    return lerp(initialWaveDelay, fasterWaveDelay, progress);
  }

  const progress = constrain(
    (elapsedTime - secondDifficultyIncrease)
      / (gameTime - secondDifficultyIncrease),
    0,
    1
  );
  return lerp(fasterWaveDelay, fastestWaveDelay, progress);
}

function getItemSpeed() {
  const elapsedTime = millis() - gameStartTime;

  if (elapsedTime < firstDifficultyIncrease) {
    return 2.5;
  }

  if (elapsedTime < secondDifficultyIncrease) {
    const progress = (elapsedTime - firstDifficultyIncrease)
      / (secondDifficultyIncrease - firstDifficultyIncrease);
    return lerp(2.5, 6, progress);
  }

  const progress = constrain(
    (elapsedTime - secondDifficultyIncrease)
      / (gameTime - secondDifficultyIncrease),
    0,
    1
  );
  return lerp(6, maximumItemSpeed, progress);
}

function drawFallingItem(item) {
  if (item.type === "banana") {
    drawBanana(item);
  } else if (item.type === "diamond") {
    drawDiamond(item);
  } else {
    drawNecklace(item);
  }
}

function caughtByMonkey(item) {
  const monkeyX = bananaLanes[monkeyLane];
  const mouthY = monkeyY - 96;
  const horizontalOverlap = Math.abs(item.x - monkeyX) < 35;
  const verticalTolerance = item.type === "necklace" ? 40 : 30;
  const verticalOverlap = Math.abs(item.y - mouthY) < verticalTolerance;

  if (!horizontalOverlap || !verticalOverlap) {
    return false;
  }

  if (item.type === "banana") {
    score += 10;
    randomizeSpeech();
  } else {
    score -= 5;
    currentSpeech = "Yuck!";
  }
  return true;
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

function drawNecklace(necklace) {
  push();
  translate(necklace.x, necklace.y);
  scale(necklace.size);
  noFill();
  stroke(255, 215, 0);
  strokeWeight(6);
  arc(0, -14, 60, 60, PI * 0.1, PI * 0.9);

  noStroke();
  fill(220, 40, 80);
  ellipse(0, 22, 18, 24);

  fill(255, 150, 180);
  ellipse(0, 22, 8, 12);
  pop();

}


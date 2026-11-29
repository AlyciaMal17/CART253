/**
 * ITEM 13: Buttons (Start, Back, Pause, Music)
 * Every button is an object {x, y, w, h, label}. Hover to light them up.
 * Click the music button to see the speaker get crossed out.
 */
let musicOn = true;

const buttons = {
  start: { x: 220, y: 60, w: 200, h: 54, label: "Start the Game" },
  back: { x: 60, y: 160, w: 84, h: 32, label: "< Back" },
  pause: { x: 270, y: 160, w: 40, h: 32, label: "II" },
  music: { x: 460, y: 160, w: 40, h: 32, label: "" },
};

function setup() {
  createCanvas(640, 260);
}

function draw() {
  background(70, 130, 90);
  drawButton(buttons.start);
  drawButton(buttons.back);
  drawButton(buttons.pause);
  drawMusicButton();
}

function mousePressed() {
  if (isOver(buttons.music)) {
    musicOn = !musicOn;
  }
}

// Is the mouse on top of this button?
function isOver(button) {
  return (
    mouseX > button.x &&
    mouseX < button.x + button.w &&
    mouseY > button.y &&
    mouseY < button.y + button.h
  );
}

// Draws a button (it lights up when the mouse is over it)
function drawButton(button) {
  noStroke();
  fill(0, 0, 0, 70);
  rect(button.x + 3, button.y + 4, button.w, button.h, 12);

  if (isOver(button)) {
    fill(255, 205, 80);
  } else {
    fill(255, 150, 80);
  }
  rect(button.x, button.y, button.w, button.h, 12);

  if (button.label !== "") {
    fill(60, 30, 20);
    textAlign(CENTER, CENTER);
    textSize(button.h > 40 ? 20 : 15);
    text(button.label, button.x + button.w / 2, button.y + button.h / 2);
  }
}

// Draws the music button with a little speaker icon (crossed out when muted)
function drawMusicButton() {
  drawButton(buttons.music);
  const cx = buttons.music.x + buttons.music.w / 2;
  const cy = buttons.music.y + buttons.music.h / 2;

  push();
  noStroke();
  fill(60, 30, 20);
  rect(cx - 10, cy - 4, 6, 8);
  quad(cx - 5, cy - 4, cx + 2, cy - 9, cx + 2, cy + 9, cx - 5, cy + 4);
  if (musicOn) {
    noFill();
    stroke(60, 30, 20);
    strokeWeight(2);
    arc(cx + 3, cy, 10, 12, -HALF_PI * 0.8, HALF_PI * 0.8);
    arc(cx + 3, cy, 18, 20, -HALF_PI * 0.8, HALF_PI * 0.8);
  } else {
    stroke(200, 40, 40);
    strokeWeight(3);
    line(cx + 4, cy - 6, cx + 12, cy + 6);
    line(cx + 12, cy - 6, cx + 4, cy + 6);
  }
  pop();
}

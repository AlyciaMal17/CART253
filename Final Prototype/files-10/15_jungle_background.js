/**
 * ITEM 15: The jungle background, built in LAYERS
 * Press keys 1-6 to turn each layer on/off and show how it is stacked:
 *   1 sky + hills   2 ground + path   3 trees
 *   4 fog           5 leafy canopy    6 vignette (dark edges)
 * Move the mouse left/right: the hills shift like when you change lanes.
 */
const HORIZON_Y = 170;
const GROUND_Y = 400;
const FOCAL = 200;
const LANE_W = 150;
const FAR_Z = 1400;
let scrollZ = 0;
let trees = [];
let canopy = [];
let layers = [true, true, true, true, true, true];

function setup() {
  createCanvas(640, 480);

  for (let i = 0; i < 16; i++) {
    trees.push({
      z: (i * (FAR_Z + 100)) / 16,
      side: i % 2 === 0 ? -1 : 1,
      off: random(2.4, 3.6),
    });
  }
  for (let i = 0; i < 12; i++) {
    canopy.push({
      x: i * 60 + random(-10, 10),
      y: random(-20, 15),
      size: random(90, 140),
      phase: random(TWO_PI),
    });
  }
}

function draw() {
  background(30);
  let playerX = map(mouseX, 0, width, -1, 1, true);
  scrollJungle(4);

  if (layers[0]) drawSky(playerX);
  if (layers[1]) drawGround();
  if (layers[2]) drawTrees();
  if (layers[3]) drawFog();
  if (layers[4]) drawCanopyFrame();
  if (layers[5]) drawVignette();

  noStroke();
  fill(0, 0, 0, 150);
  rect(0, height - 24, width, 24);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(12);
  text("Keys 1-6 toggle: sky | ground | trees | fog | canopy | vignette", width / 2, height - 12);
}

function keyPressed() {
  let n = int(key) - 1;
  if (n >= 0 && n < 6) {
    layers[n] = !layers[n];
  }
}

// ---------- Perspective helpers ----------
function scaleAt(z) {
  return FOCAL / (FOCAL + z);
}
function groundY(s) {
  return HORIZON_Y + (GROUND_Y - HORIZON_Y) * s;
}
function laneScreenX(lane, s) {
  return width / 2 + lane * LANE_W * s;
}

function scrollJungle(amount) {
  scrollZ += amount;
  for (let tree of trees) {
    tree.z -= amount;
    if (tree.z < -100) {
      tree.z += FAR_Z + 100;
      tree.off = random(2.4, 3.6);
    }
  }
}

// ---------- Layers ----------
function drawSky(playerX) {
  let top = color(25, 100, 90);
  let bottom = color(190, 240, 205);
  for (let y = 0; y <= HORIZON_Y + 1; y++) {
    stroke(lerpColor(top, bottom, y / HORIZON_Y));
    line(0, y, width, y);
  }

  noStroke();
  // Sun glow and light rays
  fill(255, 250, 190, 50);
  ellipse(width * 0.62, 70, 160);
  for (let i = 0; i < 3; i++) {
    let x0 = width * (0.15 + i * 0.3) + sin(frameCount * 0.01 + i) * 20;
    fill(255, 250, 190, 14 + sin(frameCount * 0.02 + i * 2) * 8);
    triangle(x0, -10, x0 + 70, -10, x0 + 220, HORIZON_Y + 60);
  }

  // Two layers of distant hills
  drawHills(color(70, 150, 120, 220), HORIZON_Y - 35, -playerX * 6, 0.02);
  drawHills(color(40, 115, 85), HORIZON_Y - 15, -playerX * 12, 0.035);
}

function drawHills(col, baseY, shift, freq) {
  noStroke();
  fill(col);
  beginShape();
  vertex(0, HORIZON_Y + 2);
  for (let x = 0; x <= width; x += 10) {
    vertex(x, baseY - sin((x - shift) * freq) * 18 - sin((x - shift) * freq * 2.3) * 8);
  }
  vertex(width, HORIZON_Y + 2);
  endShape(CLOSE);
}

function drawGround() {
  // Jungle floor
  for (let y = HORIZON_Y; y <= height; y++) {
    stroke(lerpColor(color(90, 170, 100), color(35, 95, 55), (y - HORIZON_Y) / (height - HORIZON_Y)));
    line(0, y, width, y);
  }

  // Dirt path (a triangle fanning out from the vanishing point)
  let sBottom = (height - HORIZON_Y) / (GROUND_Y - HORIZON_Y);
  let half = 1.7 * LANE_W;
  noStroke();
  fill(196, 160, 110);
  quad(
    width / 2, HORIZON_Y,
    width / 2, HORIZON_Y,
    width / 2 + half * sBottom, height,
    width / 2 - half * sBottom, height
  );

  // Moving stripes and lane dashes give the feeling of running
  for (let zz = -(scrollZ % 400) - 400; zz < FAR_Z; zz += 400) {
    let z1 = max(zz, -100);
    let z2 = max(zz + 200, -100);
    let s1 = scaleAt(z1);
    let s2 = scaleAt(z2);
    noStroke();
    fill(0, 0, 0, 20);
    quad(
      width / 2 - half * s1, groundY(s1), width / 2 + half * s1, groundY(s1),
      width / 2 + half * s2, groundY(s2), width / 2 - half * s2, groundY(s2)
    );

    let d2 = max(zz + 100, -100);
    let sd = scaleAt(d2);
    stroke(255, 255, 255, 70);
    strokeWeight(max(1, 3 * s2));
    for (let side = -1; side <= 1; side += 2) {
      line(
        width / 2 + side * 0.5 * LANE_W * s1, groundY(s1),
        width / 2 + side * 0.5 * LANE_W * sd, groundY(sd)
      );
    }
  }

  // Path edges
  stroke(120, 90, 50);
  strokeWeight(3);
  line(width / 2, HORIZON_Y, width / 2 - half * sBottom, height);
  line(width / 2, HORIZON_Y, width / 2 + half * sBottom, height);
}

function drawTrees() {
  trees.sort((a, b) => b.z - a.z); // far trees first
  for (let t of trees) {
    if (t.z < -100) {
      continue;
    }
    let s = scaleAt(t.z);
    let sx = laneScreenX(t.side * t.off, s);
    let sy = groundY(s);
    drawingContext.globalAlpha = constrain(map(t.z, FAR_Z, FAR_Z - 300, 0, 1), 0, 1);

    noStroke();
    fill(90, 60, 40);
    rect(sx - 18 * s, sy - 300 * s, 36 * s, 300 * s);
    fill(20, 100, 60);
    ellipse(sx, sy - 310 * s, 170 * s, 110 * s);
    fill(30, 130, 75);
    ellipse(sx - 40 * s, sy - 290 * s, 110 * s, 80 * s);
    ellipse(sx + 45 * s, sy - 295 * s, 110 * s, 80 * s);

    stroke(50, 130, 60);
    strokeWeight(max(1, 4 * s));
    line(sx + 20 * s, sy - 300 * s, sx + 20 * s + sin(frameCount * 0.04 + t.z * 0.01) * 8 * s, sy - 180 * s);
    drawingContext.globalAlpha = 1;
  }
}

function drawFog() {
  // A soft mist where the path disappears into the distance
  for (let y = HORIZON_Y - 25; y < HORIZON_Y + 60; y++) {
    stroke(190, 240, 205, map(y, HORIZON_Y - 25, HORIZON_Y + 60, 220, 0));
    line(0, y, width, y);
  }
}

function drawCanopyFrame() {
  noStroke();
  for (let i = 0; i < canopy.length; i++) {
    let c = canopy[i];
    let sway = sin(frameCount * 0.02 + c.phase) * 4;
    noStroke();
    fill(15, 75, 50, 235);
    ellipse(c.x + sway, c.y, c.size, c.size * 0.6);
    fill(30, 115, 70, 200);
    ellipse(c.x + sway + 15, c.y + 12, c.size * 0.7, c.size * 0.4);
    if (i % 3 === 0) {
      stroke(40, 120, 55);
      strokeWeight(3);
      line(c.x + sway, c.y + 20, c.x + sway + sin(frameCount * 0.03 + c.phase) * 10, c.y + 80);
    }
  }
}

function drawVignette() {
  let g = drawingContext.createRadialGradient(
    width / 2, height / 2, height * 0.35,
    width / 2, height / 2, height * 0.8
  );
  g.addColorStop(0, "rgba(0, 0, 0, 0)");
  g.addColorStop(1, "rgba(0, 20, 15, 0.5)");
  drawingContext.fillStyle = g;
  drawingContext.fillRect(0, 0, width, height);
}

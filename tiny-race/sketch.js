// Store each racer's horizontal position and the shared track layout.
let racerXs = [10, 10, 10, 10,];
let startY = 50;
let yStep = 60;
let finishX = 560;

// Create a canvas wide enough for the finish line and tall enough for all racers.
function setup() {
  createCanvas(600, startY + yStep * racerXs.length);
}

// Redraw the track and advance every racer that has not reached the finish.
function draw() {
  background(240);
  // Draw the finish line from the top to the bottom of the canvas.
  line(finishX, 0, finishX, height);
  for (let i = 0; i < racerXs.length; i++) {
    // Give each racer its own horizontal lane.
    let y = startY + yStep * i;
    if (racerXs[i] < finishX) {
      // Move unfinished racers by a random amount each frame.
      racerXs[i] += random(1, 5);
      fill("gray") 
    } else {
      // Color the third racer blue once it has reached the finish.
      if (i == 2){
        fill("blue")
      }
    }
    // Draw this racer's marker at its current position.
    circle(racerXs[i], y, 25);
  }
}




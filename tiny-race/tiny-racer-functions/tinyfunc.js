// Draw a simple racer from a rectangular body and a circular wheel.
function drawRacer(x,y) {
    rect(x, y, 32, 12);
    circle(x + 8, y + 12, 10);
}

// Create the canvas and draw two sample racers at different positions.
function setup() {
    createCanvas(300,300);
    drawRacer(40, 50);
    drawRacer(100, 100);
}
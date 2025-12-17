var selectColor;

function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent("canvasWrapper");

  selectColor = document.getElementById("selectColor");
}

function draw() {
  background(selectColor.value);
}

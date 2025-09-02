function setup() {
    const canvas = document.getElementById('Falling-snow-canvas');
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    return {
        canvas,
        canvasContext: canvas.getContext('2d'),
        numberOfSnowBalls: 250
    }
}

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createSnowBalls(canvas, numberOfSnowBalls) {
   return [...Array(numberOfSnowBalls)].map(() => {
    return {
        x: random(0, canvas.width),
        y: random(0, canvas.height)
    }
   })
}

function drawSnowBall(canvasContext, snowBall) {
    canvasContext.beginPath();
    canvasContext.ard(snowBall.x, snowBall.y, 4, 0, Math.PI * 2);
    canvasContext.fillStyle = `rgb(255, 255, 255, 1)`;
    canvasContext.fill();
}

function run() {
  const { canvas, canvasContext, numberOfSnowBalls} = setup();
  createSnowBalls(canvas, numberOfSnowBalls);
  
}
run();
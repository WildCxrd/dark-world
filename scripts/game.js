let gameCanvas;
let context;
let world;

function init() {
    gameCanvas = document.getElementById("gameCanvas");
    context = gameCanvas.getContext("2d");
    world = new World(gameCanvas, new Character(0, 0), [new SkeletonWarrior(100, 0)], null);
}
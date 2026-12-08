class World {
    GAME_CANVAS_HEIGHT = 300;
    GAME_CANVAS_WIDTH = 480;

    BASE_LINE_Y_OFFSET = 100;

    gameCanvas;
    context;
    keyboard;

    character = new PlayerCharacter(0, this.BASE_LINE_Y_OFFSET, 65, 30);
    enemies = [new SkeletonWarrior(100, this.BASE_LINE_Y_OFFSET, this.character)];
    boss;
    backgroundObjects = [new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/sky.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/graves.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/crypt.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/wall.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/tree.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/ground.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(20, this.BASE_LINE_Y_OFFSET, "assets/img/background/Battleground4/Pale/bones.png", this.GAME_CANVAS_WIDTH - 200, this.GAME_CANVAS_HEIGHT - 200),
    new SingleImageEntity(150, this.BASE_LINE_Y_OFFSET + 80, "assets/img/background/Battleground4/Pale/bones.png", this.GAME_CANVAS_WIDTH - 200, this.GAME_CANVAS_HEIGHT - 200)];

    constructor(gameCanvas, keyboard) {
        this.gameCanvas = gameCanvas;
        this.context = gameCanvas.getContext("2d");
        this.keyboard = keyboard;

        this.gameCanvas.width = this.GAME_CANVAS_WIDTH;
        this.gameCanvas.height = this.GAME_CANVAS_HEIGHT;

        this.draw();
    }

    draw() {
        this.context.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);

        this.backgroundObjects.forEach(backgroundObject => {
            backgroundObject.draw(this.context);
        });
        this.character.draw(this.context, this.keyboard);
        this.enemies.forEach(enemy => {
            enemy.draw(this.context);
        });

        requestAnimationFrame(() => this.draw());
    }
}
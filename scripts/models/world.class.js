class World {
    gameCanvasHeight = 300;
    gameCanvasWidth = 480;

    character;
    enemies = [];
    boss;

    gameCanvas;
    ctx;

    constructor(gameCanvas, character, enemies, boss) {
        this.gameCanvas = gameCanvas;
        this.ctx = gameCanvas.getContext("2d");
        this.character = character;
        this.enemies = enemies;
        this.boss = boss;

        this.gameCanvas.width = this.gameCanvasWidth;
        this.gameCanvas.height = this.gameCanvasHeight;

        this.draw();
    }

    draw() {
        this.ctx.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);

        this.character.draw(this.ctx, this.character.idleSpriteSheet, this.character.IDLE_FRAMES);
        this.enemies.forEach(enemy => {
            enemy.draw(this.ctx, enemy.idleSpriteSheet, enemy.IDLE_FRAMES);
        });

        requestAnimationFrame(() => this.draw());
    }
}
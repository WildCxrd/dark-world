class World {
    character;
    enemies = [];
    boss;
    ctx;

    constructor(gameCanvas, character, enemies, boss) {
        this.ctx = gameCanvas.getContext("2d");
        this.character = character;
        this.enemies = enemies;
        this.boss = boss;

        this.draw();
    }

    draw() {
        this.character.draw(this.ctx, this.character.idleSpriteSheet, this.character.IDLE_FRAMES);

        for (const enemy of this.enemies) {
            enemy.draw(this.ctx, enemy.idleSpriteSheet, enemy.IDLE_FRAMES);
        }
    }
}
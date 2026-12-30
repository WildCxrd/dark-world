class LevelBase {
    GROUND_LINE_POSITION_Y = 100;

    width;
    height;
    isCleared = false;

    gameCanvasWidth;

    playerCharacter = new PlayerCharacter("The Forgotten One", 15, this.GROUND_LINE_POSITION_Y, 65, 30);
    enemies = [];
    boss;
    backgroundObjects = [];
    items = [];

    bgmPlayer = new AudioPlayer();

    canSpawnBoss = false;
    bossSpawnTimeout = 6000;
    bossSpawnHandled = false;

    currentCameraPositionX;

    constructor(width, height, gameCanvasWidth) {
        this.width = width;
        this.height = height;
        this.gameCanvasWidth = gameCanvasWidth;
    }

    start(currentCameraPositionX) {
        this.currentCameraPositionX = currentCameraPositionX;
    }

    destroy() {
        this.bgmPlayer.stop();
    }

    update(elapsedMilliseconds, keyboard, gameEndingIsHandled, gravityAcceleration, currentCameraPositionX) {
        this.currentCameraPositionX = currentCameraPositionX;
        this.playerCharacter.update(elapsedMilliseconds, keyboard, gameEndingIsHandled, this.GROUND_LINE_POSITION_Y, gravityAcceleration);
        this.enemies.forEach(enemy => this.updateEnemy(enemy, elapsedMilliseconds));
        this.boss?.update(elapsedMilliseconds, this.GROUND_LINE_POSITION_Y, gravityAcceleration);
        this.items.forEach(item => item.update(elapsedMilliseconds));
    }

    updateEnemy(enemy, elapsedMilliseconds) {
        enemy.update(elapsedMilliseconds)

        if (enemy instanceof (RangedAttackEnemyBase)) {
            this.cleanUpEnemyProjectiles(enemy);
        }
    }

    cleanUpEnemyProjectiles(enemy) {
        for (const projectile of enemy.shotProjectiles) {
            if (projectile.direction == DIRECTIONS.LEFT && projectile.hitbox.bottomRightPoint.x < 0 ||
                projectile.direction == DIRECTIONS.RIGHT && projectile.hitbox.bottomLeftPoint.x > this.LEVEL_WIDTH ||
                projectile.positionY > this.GAME_CANVAS_HEIGHT) {
                enemy.deleteProjectile(projectile);
            }
        }
    }

    render(ctx) {
        this.backgroundObjects.forEach(backgroundObject => {
            backgroundObject.draw(ctx);
        });
        this.items.forEach(item => item.draw(ctx));
        this.playerCharacter.draw(ctx);
        this.enemies.forEach(enemy => enemy.draw(ctx));
        this.boss?.draw(ctx);
    }

    renderEntitiesStatus(canvasContext, canvasWidth, canvasHeight, currentCameraPositionX) {
        canvasContext.clearRect(0, 0, canvasWidth, canvasHeight);
        this.playerCharacter.drawStatus(canvasContext);

        canvasContext.save();
        canvasContext.translate(Math.round(-currentCameraPositionX), 0)
        this.enemies.forEach(enemy => enemy.drawStatus(canvasContext));
        this.boss?.drawStatus(canvasContext);
        canvasContext.restore();
    }

    handleGameOver() {
        this.bgmPlayer.stop();
        this.bgmPlayer.play("assets/sounds/bgm/cartoon_music-game-over-fantasy-game-impact-504453.mp3", Config.musicVolume, false);
        this.isCleared = false;
    }

    handlePlayerWon() {
        this.bgmPlayer.stop();
        this.bgmPlayer.play("assets/sounds/bgm/samuelfjohanns-intense-fantasy-soundtrack-201079.mp3", Config.musicVolume, false);
        this.isCleared = true;
    }
}
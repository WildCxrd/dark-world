/**
 * @fileoverview Defines the shared level model used by Dark World. It owns the
 * player, enemies, boss, items, background objects, music, update/render
 * orchestration, projectile cleanup, and win/game-over behavior.
 */

/**
 * Provides common level dimensions, entity collections, timing state, update/
 * render behavior, and ending transitions for concrete levels.
 */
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

    /**
     * Creates a level with horizontal/vertical dimensions and a single canvas width.
     * @param {number} width - Full level width in pixels.
     * @param {number} height - Level height in pixels.
     * @param {number} gameCanvasWidth - Width of one viewport canvas.
     */
    constructor(width, height, gameCanvasWidth) {
        this.width = width;
        this.height = height;
        this.gameCanvasWidth = gameCanvasWidth;
    }

    /**
     * Stores the camera position at level start.
     * @param {number} currentCameraPositionX - Camera x at the start.
     * @returns {void}
     * @sideeffect Updates currentCameraPositionX.
     */
    start(currentCameraPositionX) {
        this.currentCameraPositionX = currentCameraPositionX;
    }

    /**
     * Stops level background music when the level is destroyed.
     * @returns {void}
     * @sideeffect Stops bgmPlayer.
     */
    destroy() {
        this.bgmPlayer.stop();
    }

    /**
     * Updates the camera reference, background objects, player, enemies, boss,
     * and items for one frame.
     * @param {number} elapsedMilliseconds - Clamped elapsed frame time.
     * @param {Keyboard} keyboard - Shared input state.
     * @param {boolean} gameEndingIsHandled - Whether ending handling has begun.
     * @param {number} gravityAcceleration - Gravity pixels/second².
     * @param {number} currentCameraPositionX - Current camera x.
     * @returns {void}
     * @sideeffect Mutates background/player/enemy/boss/item state.
     */
    update(elapsedMilliseconds, keyboard, gameEndingIsHandled, gravityAcceleration, currentCameraPositionX) {
        this.currentCameraPositionX = currentCameraPositionX;
        this.backgroundObjects.forEach(backgroundObject => backgroundObject.update(elapsedMilliseconds));
        this.playerCharacter.update(elapsedMilliseconds, keyboard, gameEndingIsHandled, this.GROUND_LINE_POSITION_Y, gravityAcceleration);
        this.enemies.forEach(enemy => this.updateEnemy(enemy, elapsedMilliseconds));
        this.boss?.update(elapsedMilliseconds, this.GROUND_LINE_POSITION_Y, gravityAcceleration);
        this.items.forEach(item => item.update(elapsedMilliseconds));
    }

    /**
     * Updates one enemy and removes out-of-level projectiles when it is ranged.
     * @param {EnemyBase} enemy - Enemy to update.
     * @param {number} elapsedMilliseconds - Clamped elapsed frame time.
     * @returns {void}
     * @sideeffect Mutates enemy state and may delete projectiles.
     */
    updateEnemy(enemy, elapsedMilliseconds) {
        enemy.update(elapsedMilliseconds)

        if (enemy instanceof (RangedAttackEnemyBase)) {
            this.cleanUpEnemyProjectiles(enemy);
        }
    }

    /**
     * Checks ranged enemy projectiles for cleanup. The left-boundary check
     * compares to zero and works. The right-boundary and bottom checks reference
     * undefined this.LEVEL_WIDTH and this.GAME_CANVAS_HEIGHT properties, so in
     * the current implementation those comparisons do not remove projectiles.
     * @param {RangedAttackEnemyBase} enemy - Ranged enemy whose projectiles are cleaned.
     * @returns {void}
     * @sideeffect Deletes left-crossing entries from enemy.shotProjectiles.
     */
    cleanUpEnemyProjectiles(enemy) {
        for (const projectile of enemy.shotProjectiles) {
            if (projectile.direction == DIRECTIONS.LEFT && projectile.hitbox.bottomRightPoint.x < 0 ||
                projectile.direction == DIRECTIONS.RIGHT && projectile.hitbox.bottomLeftPoint.x > this.LEVEL_WIDTH ||
                projectile.positionY > this.GAME_CANVAS_HEIGHT) {
                enemy.deleteProjectile(projectile);
            }
        }
    }

    /**
     * Draws background objects with camera-aware parallax factors, then draws
     * items, player, enemies, and boss to a context.
     * @param {CanvasRenderingContext2D} ctx - Target drawing context.
     * @param {number} currentCameraPositionX - Current horizontal camera position.
     * @returns {void}
     * @sideeffect Stores the camera position and draws all level entities/background
     * onto ctx.
     */
    render(ctx, currentCameraPositionX) {
        this.currentCameraPositionX = currentCameraPositionX;

        this.backgroundObjects.forEach(backgroundObject => {
            const factor = backgroundObject.parallaxFactor ?? 1;
            ctx.save();
            ctx.translate(Math.round(currentCameraPositionX * (1 - factor)), 0);
            backgroundObject.draw(ctx);
            ctx.restore();
        });

        this.items.forEach(item => item.draw(ctx));
        this.playerCharacter.draw(ctx);
        this.enemies.forEach(enemy => enemy.draw(ctx));
        this.boss?.draw(ctx);
    }

    /**
     * Clears the status canvas, draws the player's status, translates by camera,
     * draws enemy/boss status, and restores context.
     * @param {CanvasRenderingContext2D} canvasContext - Status canvas context.
     * @param {number} canvasWidth - Status canvas width.
     * @param {number} canvasHeight - Status canvas height.
     * @param {number} currentCameraPositionX - Camera x for status translation.
     * @returns {void}
     * @sideeffect Clears/draws canvas and temporarily translates context.
     */
    renderEntitiesStatus(canvasContext, canvasWidth, canvasHeight, currentCameraPositionX) {
        canvasContext.clearRect(0, 0, canvasWidth, canvasHeight);
        this.playerCharacter.drawStatus(canvasContext);

        canvasContext.save();
        canvasContext.translate(Math.round(-currentCameraPositionX), 0)
        this.enemies.forEach(enemy => enemy.drawStatus(canvasContext));
        this.boss?.drawStatus(canvasContext);
        canvasContext.restore();
    }

    /**
     * Stops level music, plays the game-over track once, and marks level uncleared.
     * @returns {void}
     * @sideeffect Stops/starts bgmPlayer and sets isCleared false.
     */
    handleGameOver() {
        this.bgmPlayer.stop();
        this.bgmPlayer.play("assets/sounds/bgm/cartoon_music-game-over-fantasy-game-impact-504453.mp3", Config.musicVolume, false);
        this.isCleared = false;
    }

    /**
     * Stops level music, plays the win track once, and marks the level cleared.
     * @returns {void}
     * @sideeffect Stops/starts bgmPlayer and sets isCleared true.
     */
    handlePlayerWon() {
        this.bgmPlayer.stop();
        this.bgmPlayer.play("assets/sounds/bgm/samuelfjohanns-intense-fantasy-soundtrack-201079.mp3", Config.musicVolume, false);
        this.isCleared = true;
    }
}
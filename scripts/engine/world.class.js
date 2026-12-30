/**
 * @fileoverview Defines the central game-world controller for Dark World. It
 * owns canvas setup, level selection, frame-loop timing, collision handling,
 * combat resolution, camera movement, rendering, item drops, and win/game-over
 * transitions.
 */

/**
 * Coordinates the active level, input, collision, combat, camera, rendering,
 * and game-ending UI for one play session.
 */
class World {
    GAME_CANVAS_HEIGHT = 300;
    GAME_CANVAS_WIDTH = 480;
    UI_CANVAS_SCALE_FACTOR = 4;
    GRAVITY_ACCELERATION = 500;
    CAMERA_SIDE_PIXELS_THRESHOLD = this.GAME_CANVAS_WIDTH / 2;

    uiCanvas;
    uiCanvasContext;
    gameCanvas;
    gameCanvasContext;
    fadeCanvas;
    fadeCanvasContext;
    keyboard;
    lastTime;

    currentCameraPositionX = 0;
    cameraSpeedInPixelsPerFrame = 4;

    playerLost = false;
    playerWon = false;
    gameEndingIsHandled = false;
    globallyShowDebugBoxes = false;

    gameEndingFadePercentage = 0;
    gameEndingFadeComplete = false;

    isStopped = false;

    levels = [new FirstLevel(this.GAME_CANVAS_WIDTH * 3, this.GAME_CANVAS_HEIGHT, this.GAME_CANVAS_WIDTH)];
    currentLevel;

        /**
        * Creates a world, caches canvas contexts, assigns shared keyboard input,
        * and sets the logical game/UI/fade canvas dimensions.
        * @param {HTMLCanvasElement} gameCanvas - Main world-rendering canvas.
        * @param {HTMLCanvasElement} uiCanvas - Status/UI canvas.
        * @param {HTMLCanvasElement} fadeCanvas - Full-screen ending fade canvas.
        * @param {Keyboard} keyboard - Shared input state controller.
        * @sideeffect Writes canvas dimensions/context scales and stores references.
        */
        constructor(gameCanvas, uiCanvas, fadeCanvas, keyboard) {
        this.gameCanvas = gameCanvas;
        this.gameCanvasContext = gameCanvas.getContext("2d");
        this.uiCanvas = uiCanvas;
        this.uiCanvasContext = uiCanvas.getContext("2d");
        this.fadeCanvas = fadeCanvas;
        this.fadeCanvasContext = fadeCanvas.getContext("2d");
        this.keyboard = keyboard;

        this.gameCanvas.width = this.GAME_CANVAS_WIDTH;
        this.gameCanvas.height = this.GAME_CANVAS_HEIGHT;

        this.uiCanvas.width = this.gameCanvas.width * this.UI_CANVAS_SCALE_FACTOR;
        this.uiCanvas.height = this.gameCanvas.height * this.UI_CANVAS_SCALE_FACTOR;
        this.uiCanvas.getContext("2d").scale(this.UI_CANVAS_SCALE_FACTOR, this.UI_CANVAS_SCALE_FACTOR);

        this.fadeCanvas.width = this.gameCanvas.width;
        this.fadeCanvas.height = this.gameCanvas.height;
    }

        /**
        * Initializes timing, selects the first uncleared level, starts that level
        * from the current camera position, and begins the animation frame loop.
        * @returns {void}
        * @sideeffect Updates lastTime/currentLevel, starts level activity, and
        * schedules requestAnimationFrame.
        */
        start() {
        this.lastTime = performance.now();
        this.currentLevel = this.levels.find(level => !level.isCleared);

        if (this.currentLevel != null) {
            this.currentLevel.start(this.currentCameraPositionX);
            this.runGameLoop();
        }
    }

        /**
        * Stops future frames, destroys the active level, and clears the level
        * reference.
        * @returns {void}
        * @sideeffect Sets isStopped and invokes currentLevel.destroy().
        */
        destroy() {
        this.isStopped = true;
        this.currentLevel?.destroy();
        this.currentLevel = null;
    }

        /**
        * Runs one frame of the game loop. It clamps elapsed time, handles boss
        * spawning, updates entities/collisions/camera/rendering, detects ending
        * state, and schedules the next frame unless stopped. The active level
        * update receives elapsed milliseconds, keyboard state, ending-state
        * handling, gravity acceleration, and current camera x as five arguments.
        * @returns {void}
        * @sideeffect Mutates level/entity state, canvas pixels, camera, ending
        * properties, DOM overlays, and requestAnimationFrame scheduling.
        */
        runGameLoop() {
        if (!this.isStopped) {
            const now = performance.now();
            let elapsedMilliseconds = now - this.lastTime;
            this.lastTime = now;

            if (elapsedMilliseconds > 100) { // delta clamping
                elapsedMilliseconds = 100;
            }

            if (this.gameEndingIsHandled && this.playerWon && this.currentLevel.boss.currentAnimation.hasFinished && this.currentLevel.boss.currentAnimation.audioPlayer?.currentlyPlayingAudio.paused ||
                this.gameEndingIsHandled && this.playerLost && this.currentLevel.playerCharacter.currentAnimation.hasFinished) {
                this.executeGameEndingFades();
            } else {
                this.currentLevel.canSpawnBoss = this.currentLevel.enemies.every(enemy => enemy.checkIsDead());
                if (this.currentLevel.canSpawnBoss && !this.currentLevel.bossSpawnHandled) {
                    this.currentLevel.spawnBoss();
                }

                this.currentLevel.update(elapsedMilliseconds, this.keyboard, this.gameEndingIsHandled, this.GRAVITY_ACCELERATION, this.currentCameraPositionX);
                this.checkCollision();
                this.ensureEntitesDoNotLeaveLevelBoundaries();
                this.setCamera();
                this.renderGame();
                this.setGameEndingProperties();

                if (this.playerWon) {
                    this.handlePlayerWon();
                } else if (this.playerLost) {
                    this.handleGameOver();
                }
            }

            requestAnimationFrame(() => this.runGameLoop());
        }
    }

        /**
        * Checks all enemy, item, boss, and projectile collisions for the active
        * level.
        * @returns {void}
        * @sideeffect May damage entities, collect items, block/delete projectiles,
        * and mutate attack state.
        */
        checkCollision() {
        this.currentLevel.enemies.forEach(enemy => this.checkEnemyCollision(enemy));
        this.currentLevel.items.forEach(item => this.checkItemCollision(item));
        this.checkEnemyCollision(this.currentLevel.boss);
    }

        /**
        * Processes contact damage, melee attacks, and projectiles for one enemy.
        * Dead enemies are skipped for contact/melee but their projectiles are still
        * checked.
        * @param {EnemyBase|null} enemy - Enemy or boss to inspect.
        * @returns {void}
        * @sideeffect May reset damage timer, damage player/enemy, handle attacks,
        * and block/delete projectiles.
        */
        checkEnemyCollision(enemy) {
        if (enemy != null && enemy instanceof (EnemyBase)) {
            if (!enemy.checkIsDead()) {
                if (enemy.collidesWith(this.currentLevel.playerCharacter.hitbox) && this.currentLevel.playerCharacter.checkCanTakeDamage()) {
                    this.currentLevel.playerCharacterCollisionTimer = 0;
                    this.currentLevel.playerCharacter.takeDamage(enemy.stats.attack);
                }

                this.handleAttack(this.currentLevel.playerCharacter, enemy);
                this.handleAttack(enemy, this.currentLevel.playerCharacter);
            }

            this.checkProjectilesCollision(enemy);
        }
    }

        /**
        * Collects an item when the player overlaps its hitbox. Helmet/sword items
        * increase defense/attack, pickup audio plays, and the item is removed.
        * @param {ItemBase} item - Item to test and potentially collect.
        * @returns {void}
        * @sideeffect Mutates player stats, plays audio, and removes item from level.
        */
        checkItemCollision(item) {
        if (this.currentLevel.playerCharacter.collidesWith(item.hitbox)) {
            if (item instanceof (HelmetItem)) {
                this.currentLevel.playerCharacter.stats.defense += item.DEFENSE_VALUE;
            }
            else if (item instanceof (SwordItem)) {
                this.currentLevel.playerCharacter.stats.attack += item.ATTACK_VALUE;
            }

            const itemObtainedAudioPlayer = new AudioPlayer();
            itemObtainedAudioPlayer.play("assets/sounds/items/item_pickup.mp3", Config.effectsVolume, false);

            const itemIndex = this.currentLevel.items.indexOf(item);
            this.currentLevel.items.splice(itemIndex, 1);
        }
    }

        /**
        * Checks a ranged enemy's projectiles against the player. A correctly
        * directed block marks the projectile blocked; otherwise the player takes
        * projectile damage and the projectile is deleted.
        * @param {RangedAttackEnemyBase|null} enemy - Ranged enemy whose projectiles
        * should be inspected.
        * @returns {void}
        * @sideeffect May play impact/block audio, damage player, block or delete
        * projectiles, and update projectile state.
        */
        checkProjectilesCollision(enemy) {
        if (enemy != null && enemy instanceof (RangedAttackEnemyBase)) {
            for (const projectile of enemy.shotProjectiles) {
                if (!projectile.wasBlocked && this.currentLevel.playerCharacter.collidesWith(projectile.hitbox)) {
                    if (this.currentLevel.playerCharacter.checkBlocks() && this.currentLevel.playerCharacter.currentDirection != projectile.direction) {
                        this.blockProjectile(projectile);
                    }
                    else {
                        this.projectileHits();
                        this.currentLevel.playerCharacter.takeDamage(projectile.DAMAGE);
                        enemy.deleteProjectile(projectile);
                    }
                }
            }
        }
    }

        /**
        * Plays a random sword-impact sound at configured effects volume.
        * @returns {void}
        * @sideeffect Creates and starts a transient AudioPlayer.
        */
        projectileHits() {
        const projectileHitsAudioPlayer = new AudioPlayer();
        projectileHitsAudioPlayer.playRandom(["assets/sounds/sword_hits_and_blocks/sword_impact_hit_1.wav",
            "assets/sounds/sword_hits_and_blocks/sword_impact_hit_2.wav",
            "assets/sounds/sword_hits_and_blocks/sword_impact_hit_3.wav"],
            Config.effectsVolume, 100, false);
    }

        /**
        * Marks a projectile as blocked and plays a random block sound.
        * @param {ProjectileBase} projectile - Projectile to mark blocked.
        * @returns {void}
        * @sideeffect Sets projectile.wasBlocked and creates/starts AudioPlayer.
        */
        blockProjectile(projectile) {
        projectile.wasBlocked = true;
        const projectileBlockedAudioPlayer = new AudioPlayer();
        projectileBlockedAudioPlayer.playRandom(["assets/sounds/sword_hits_and_blocks/sword_blocked_1.wav",
            "assets/sounds/sword_hits_and_blocks/sword_blocked_2.wav",
            "assets/sounds/sword_hits_and_blocks/sword_blocked_3.wav"],
            Config.effectsVolume, 100, false);
    }

        /**
        * Resolves one melee attack opportunity. It requires a countable attack,
        * damageable opponent, and hit. A directional block causes defended/
        * repelled transitions; otherwise damage is applied and dead opponents drop
        * items. The attack is then marked handled.
        * @param {EnemyBase|PlayerCharacter} attacker - Entity performing attack.
        * @param {EnemyBase|PlayerCharacter} opponent - Entity receiving attack.
        * @returns {void}
        * @sideeffect Mutates attack/damage/block state and may drop items.
        */
        handleAttack(attacker, opponent) {
        if (attacker.checkCanCountAttack()) {
            if (opponent.checkCanTakeDamage() && attacker.checkMeleeAttackHits(opponent)) {
                if (opponent.checkBlocks() && attacker.currentDirection != opponent.currentDirection) {
                    opponent.defended();
                    attacker.repelled();
                }
                else {
                    opponent.takeDamage(attacker.stats.attack);

                    if (opponent.checkIsDead()) {
                        this.dropEntityItems(opponent);
                    }
                }

                attacker.currentAttackHandled = true;
            }
        }
    }

        /**
        * Places every droppable item from a defeated entity at the entity center,
        * then adds the items to the active level.
        * @param {EnemyBase|PlayerCharacter} entity - Defeated entity with droppable items.
        * @returns {void}
        * @sideeffect Sets item positions and appends items to currentLevel.items.
        */
        dropEntityItems(entity) {
        if (entity.droppableItems != null && entity.droppableItems.length > 0) {
            const entityCenterPoint = entity.hitbox.calculateCenterPoint();
            entity.droppableItems.forEach(item => {
                const dropPoint = new Point(entityCenterPoint.x - item.width / 2, entityCenterPoint.y - item.height / 2);
                item.positionX = dropPoint.x;
                item.positionY = dropPoint.y;
                this.currentLevel.items.push(item);
            });
        }
    }

        /**
        * Applies level-boundary correction to the player, every enemy, and boss.
        * @returns {void}
        * @sideeffect May change entity.positionX.
        */
        ensureEntitesDoNotLeaveLevelBoundaries() {
        this.ensureEntityDoesNotLeaveLevelBoundaries(this.currentLevel.playerCharacter);
        this.currentLevel.enemies.forEach(enemy => this.ensureEntityDoesNotLeaveLevelBoundaries(enemy));
        this.ensureEntityDoesNotLeaveLevelBoundaries(this.currentLevel.boss);
    }

        /**
        * Keeps one entity within the level's horizontal bounds by snapping its
        * position when a left/right-facing hitbox crosses the edge.
        * @param {EnemyBase|PlayerCharacter|null} entity - Entity to correct.
        * @returns {void}
        * @sideeffect May change entity.positionX.
        */
        ensureEntityDoesNotLeaveLevelBoundaries(entity) {
        if (entity != null) {
            if (entity.currentDirection == DIRECTIONS.LEFT && entity.hitbox.bottomLeftPoint.x <= 0) {
                entity.positionX = (entity.width / 2);
            }
            else if (entity.currentDirection == DIRECTIONS.RIGHT && entity.hitbox.bottomRightPoint.x >= this.currentLevel.width) {
                entity.positionX = this.currentLevel.width - (entity.width / 2);
            }
        }
    }

        /**
        * Moves the camera toward the player-centered target at a fixed maximum
        * speed, then clamps it to the level's horizontal range.
        * @returns {void}
        * @sideeffect Updates currentCameraPositionX.
        */
        setCamera() {
        const cameraTargetPositionX = this.currentLevel.playerCharacter.positionX - this.CAMERA_SIDE_PIXELS_THRESHOLD;
        const distance = cameraTargetPositionX - this.currentCameraPositionX;

        if (Math.abs(distance) <= this.cameraSpeedInPixelsPerFrame) {
            this.currentCameraPositionX = cameraTargetPositionX;
        } else {
            this.currentCameraPositionX += Math.sign(distance) * this.cameraSpeedInPixelsPerFrame;
        }

        if (this.currentCameraPositionX < 0) {
            this.currentCameraPositionX = 0;
        }
        else if (this.currentCameraPositionX > this.currentLevel.width - this.gameCanvas.width) {
            this.currentCameraPositionX = this.currentLevel.width - this.gameCanvas.width;
        }
    }

        /**
        * Clears the game canvas, translates by the camera, renders the active
        * level, restores context, and renders entity status on the UI canvas.
        * @returns {void}
        * @sideeffect Clears and draws both canvases and temporarily modifies context.
        */
        renderGame() {
        this.gameCanvasContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
        this.gameCanvasContext.save();
        this.gameCanvasContext.translate(Math.round(-this.currentCameraPositionX), 0)
        this.currentLevel.render(this.gameCanvasContext);
        this.gameCanvasContext.restore();

        this.currentLevel.renderEntitiesStatus(this.uiCanvasContext, this.uiCanvas.width, this.uiCanvas.height, this.currentCameraPositionX);
    }

        /**
        * Refreshes playerLost/playerWon from the player's and boss's dead state.
        * @returns {void}
        * @sideeffect Updates playerLost and playerWon.
        */
        setGameEndingProperties() {
        this.playerLost = this.currentLevel.playerCharacter.checkIsDead();
        this.playerWon = this.currentLevel.boss?.checkIsDead();
    }

        /**
        * Tells the level to handle game-over state, shows the game-over wrapper,
        * initializes its opacity, and marks ending handling as started.
        * @returns {void}
        * @sideeffect Changes level/UI state and gameEndingIsHandled.
        */
        handleGameOver() {
        this.currentLevel.handleGameOver();

        const gameOverWrapper = document.getElementById("gameOverWrapper");
        gameOverWrapper.style.display = "flex";
        gameOverWrapper.style.opacity = 0;

        this.gameEndingIsHandled = true;
    }

        /**
        * Tells the level to handle win state, shows the win wrapper, initializes
        * its opacity, and marks ending handling as started.
        * @returns {void}
        * @sideeffect Changes level/UI state and gameEndingIsHandled.
        */
        handlePlayerWon() {
        this.currentLevel.handlePlayerWon();

        const wonWrapper = document.getElementById("wonWrapper");
        wonWrapper.style.display = "flex";
        wonWrapper.style.opacity = 0;

        this.gameEndingIsHandled = true;
    }

        /**
        * Advances the ending fade by 0.5 percentage points, blackens the fade
        * canvas, fades the appropriate win/game-over wrapper, and marks completion
        * when 100 percent is reached.
        * @returns {void}
        * @sideeffect Updates fade percentage/completion, canvas pixels, and wrapper opacity.
        */
        executeGameEndingFades() {
        if (this.gameEndingFadeComplete) {
            return;
        }

        const fadePercentageIncrement = 0.5;
        this.gameEndingFadePercentage = Math.min(this.gameEndingFadePercentage += fadePercentageIncrement, 100);
        const opacityValue = this.gameEndingFadePercentage / 100;

        this.blackOutCanvas(this.fadeCanvasContext, this.fadeCanvas.width, this.fadeCanvas.height, opacityValue);

        if (this.playerWon) {
            const wonWrapper = document.getElementById("wonWrapper");
            wonWrapper.style.opacity = opacityValue;
        } else if (this.playerLost) {
            const gameOverWrapper = document.getElementById("gameOverWrapper");
            gameOverWrapper.style.opacity = opacityValue;
        }

        this.gameEndingFadeComplete = this.gameEndingFadePercentage === 100;
    }

        /**
        * Clears and fills a canvas rectangle with black at the supplied alpha.
        * @param {CanvasRenderingContext2D} ctx - Canvas context to paint.
        * @param {number} canvasWidth - Rectangle width.
        * @param {number} canvasHeight - Rectangle height.
        * @param {number} globalAlphaValue - Alpha from zero to one.
        * @returns {void}
        * @sideeffect Clears, saves, modifies, restores, and paints ctx.
        */
        blackOutCanvas(ctx, canvasWidth, canvasHeight, globalAlphaValue) {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.save();
        ctx.globalAlpha = globalAlphaValue;
        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.rect(0, 0, canvasWidth, canvasHeight);
        ctx.fill();
        ctx.restore();
    }

        /**
        * Flips the global debug-box flag and toggles debug boxes on the active
        * player's, enemies', items', and boss's entity instances.
        * @returns {void}
        * @sideeffect Updates globallyShowDebugBoxes and entity debug state.
        */
        toggleGlobalDebugBoxes() {
        this.globallyShowDebugBoxes = !this.globallyShowDebugBoxes;

        if (world.currentLevel != null) {
            world.currentLevel.playerCharacter.toggleDebugBoxes();
            world.currentLevel.enemies.forEach(enemy => enemy.toggleDebugBoxes());
            world.currentLevel.items.forEach(item => item.toggleDebugBoxes());
            world.currentLevel.boss?.toggleDebugBoxes();
        }
    }
}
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

    start() {
        this.lastTime = performance.now();
        this.currentLevel = this.levels.find(level => !level.isCleared);

        if (this.currentLevel != null) {
            this.currentLevel.start(this.currentCameraPositionX);
            this.runGameLoop();
        }
    }

    destroy() {
        this.isStopped = true;
        this.currentLevel?.destroy();
        this.currentLevel = null;
    }

    runGameLoop() {
        if (!this.isStopped) {
            const now = performance.now();
            let elapsed = now - this.lastTime;
            this.lastTime = now;

            if (elapsed > 100) { // delta clamping
                elapsed = 100;
            }

            if (this.gameEndingIsHandled && this.playerWon && this.currentLevel.boss.currentAnimation.hasFinished && this.currentLevel.boss.currentAnimation.audioPlayer?.currentlyPlayingAudio.paused ||
                this.gameEndingIsHandled && this.playerLost && this.currentLevel.playerCharacter.currentAnimation.hasFinished) {
                this.executeGameEndingFades();
            } else {
                this.currentLevel.canSpawnBoss = this.currentLevel.enemies.every(enemy => enemy.checkIsDead());
                if (this.currentLevel.canSpawnBoss && !this.currentLevel.bossSpawnHandled) {
                    this.currentLevel.spawnBoss();
                }

                this.currentLevel.update(elapsed, this.keyboard, this.gameEndingIsHandled, this.GRAVITY_ACCELERATION, this.currentCameraPositionX);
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

    checkCollision() {
        this.currentLevel.enemies.forEach(enemy => this.checkEnemyCollision(enemy));
        this.currentLevel.items.forEach(item => this.checkItemCollision(item));
        this.checkEnemyCollision(this.currentLevel.boss);
    }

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

    projectileHits() {
        const projectileHitsAudioPlayer = new AudioPlayer();
        projectileHitsAudioPlayer.playRandom(["assets/sounds/sword_hits_and_blocks/sword_impact_hit_1.wav",
            "assets/sounds/sword_hits_and_blocks/sword_impact_hit_2.wav",
            "assets/sounds/sword_hits_and_blocks/sword_impact_hit_3.wav"],
            Config.effectsVolume, 100, false);
    }

    blockProjectile(projectile) {
        projectile.wasBlocked = true;
        const projectileBlockedAudioPlayer = new AudioPlayer();
        projectileBlockedAudioPlayer.playRandom(["assets/sounds/sword_hits_and_blocks/sword_blocked_1.wav",
            "assets/sounds/sword_hits_and_blocks/sword_blocked_2.wav",
            "assets/sounds/sword_hits_and_blocks/sword_blocked_3.wav"],
            Config.effectsVolume, 100, false);
    }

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

    ensureEntitesDoNotLeaveLevelBoundaries() {
        this.ensureEntityDoesNotLeaveLevelBoundaries(this.currentLevel.playerCharacter);
        this.currentLevel.enemies.forEach(enemy => this.ensureEntityDoesNotLeaveLevelBoundaries(enemy));
        this.ensureEntityDoesNotLeaveLevelBoundaries(this.currentLevel.boss);
    }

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

    renderGame() {
        this.gameCanvasContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
        this.gameCanvasContext.save();
        this.gameCanvasContext.translate(Math.round(-this.currentCameraPositionX), 0)
        this.currentLevel.render(this.gameCanvasContext);
        this.gameCanvasContext.restore();

        this.currentLevel.renderEntitiesStatus(this.uiCanvasContext, this.uiCanvas.width, this.uiCanvas.height, this.currentCameraPositionX);
    }

    setGameEndingProperties() {
        this.playerLost = this.currentLevel.playerCharacter.checkIsDead();
        this.playerWon = this.currentLevel.boss?.checkIsDead();
    }

    handleGameOver() {
        this.currentLevel.handleGameOver();

        const gameOverWrapper = document.getElementById("gameOverWrapper");
        gameOverWrapper.style.display = "flex";
        gameOverWrapper.style.opacity = 0;

        this.gameEndingIsHandled = true;
    }

    handlePlayerWon() {
        this.currentLevel.handlePlayerWon();

        const wonWrapper = document.getElementById("wonWrapper");
        wonWrapper.style.display = "flex";
        wonWrapper.style.opacity = 0;

        this.gameEndingIsHandled = true;
    }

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
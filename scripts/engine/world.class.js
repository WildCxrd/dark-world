class World {
    GAME_CANVAS_HEIGHT = 300;
    GAME_CANVAS_WIDTH = 480;
    UI_CANVAS_SCALE_FACTOR = 4;

    GROUND_LINE_POSITION_Y = 100;
    GRAVITY_ACCELERATION = 500;

    CAMERA_SIDE_PIXELS_THRESHOLD = this.GAME_CANVAS_WIDTH / 2;
    LEVEL_WIDTH = this.GAME_CANVAS_WIDTH * 3;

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

    playerCharacter = new PlayerCharacter("The Forgotten One", 15, this.GROUND_LINE_POSITION_Y, 65, 30);
    enemies = [new SkeletonWarrior("Skeleton warrior #1", 300, this.GROUND_LINE_POSITION_Y, this.playerCharacter),
    new SkeletonSpearman("Skeleton spearman #1", 650, this.GROUND_LINE_POSITION_Y, this.playerCharacter, [new HelmetItem(0, 0)]),
    new SkeletonArcher("Skeleton archer #1", 750, this.GROUND_LINE_POSITION_Y, this.playerCharacter, [new SwordItem(0, 0)]),
    new SkeletonWarrior("Skeleton warrior #2", 1200, this.GROUND_LINE_POSITION_Y, this.playerCharacter),
    new SkeletonSpearman("Skeleton spearman #2", 1250, this.GROUND_LINE_POSITION_Y, this.playerCharacter, [new HelmetItem(0, 0)]),
    new SkeletonArcher("Skeleton archer #2", 1350, this.GROUND_LINE_POSITION_Y, this.playerCharacter)];
    boss;

    backgroundObjects = [new SingleImageEntity(0, 0, "assets/img/background/Battleground1/Pale/sky.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/graves.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/wall.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/ground.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),

    new SingleImageEntity(this.GAME_CANVAS_WIDTH, 0, "assets/img/background/Battleground1/Pale/sky.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH, 0, "assets/img/background/Battleground4/Pale/graves.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(250, 0, "assets/img/background/Battleground1/Pale/statue.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH, 0, "assets/img/background/Battleground4/Pale/wall.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH, 0, "assets/img/background/Battleground4/Pale/ground.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH + 150, this.GROUND_LINE_POSITION_Y + 80, "assets/img/background/Battleground4/Pale/bones.png", this.GAME_CANVAS_WIDTH - 200, this.GAME_CANVAS_HEIGHT - 200),

    new SingleImageEntity(this.GAME_CANVAS_WIDTH * 2, 0, "assets/img/background/Battleground1/Pale/sky.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH * 2, 0, "assets/img/background/Battleground4/Pale/graves.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH * 2, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH * 2, 0, "assets/img/background/Battleground4/Pale/crypt.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH * 2, 0, "assets/img/background/Battleground4/Pale/wall.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH * 2, 0, "assets/img/background/Battleground4/Pale/ground.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH * 2, 0, "assets/img/background/Battleground4/Pale/tree.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH * 2 + 20, this.GROUND_LINE_POSITION_Y, "assets/img/background/Battleground4/Pale/bones.png", this.GAME_CANVAS_WIDTH - 200, this.GAME_CANVAS_HEIGHT - 200),
    new SingleImageEntity(this.GAME_CANVAS_WIDTH * 2 + 200, this.GROUND_LINE_POSITION_Y + 80, "assets/img/background/Battleground4/Pale/bones.png", this.GAME_CANVAS_WIDTH - 200, this.GAME_CANVAS_HEIGHT - 200)];

    items = [new SwordItem(650, this.GROUND_LINE_POSITION_Y)];

    flyingDecoEntities = [];
    spawnFlyingDecoEntitiesInterval;
    spawnFlyingDecoEntitiesIntervalTimeout = 5000;

    bgmPlayer = new AudioPlayer();

    canSpawnBoss = false;
    bossSpawnTimeout = 6000;
    bossSpawnHandled = false;


    playerLost = false;
    playerWon = false;
    gameEndingIsHandled = false;
    globallyShowDebugBoxes = false;

    gameEndingFadePercentage = 0;
    gameEndingFadeComplete = false;

    isStopped = false;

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
        this.setSpawnFlyingDecoEntitiesInterval();
        this.bgmPlayer.play("assets/sounds/bgm/leberch-eerie-580863.mp3", Config.musicVolume, true);
        this.runGameLoop();
    }

    destroy() {
        this.isStopped = true;
        clearInterval(this.spawnFlyingDecoEntitiesInterval);
        this.bgmPlayer.stop();
    }

    setSpawnFlyingDecoEntitiesInterval() {
        clearInterval(this.spawnFlyingDecoEntitiesInterval);
        this.spawnFlyingDecoEntitiesInterval = setInterval(() => {
            const canSpawn = (Math.floor(Math.random() * 100) + 1) % 2 == 0;
            if (canSpawn) {
                const seenPixels = this.currentCameraPositionX + this.gameCanvas.width;
                const randomPositionX = Math.floor(Math.random() * this.LEVEL_WIDTH) + seenPixels;
                const randomPositionY = Math.floor(Math.random() * 50);
                this.flyingDecoEntities.push(new Bat(randomPositionX, randomPositionY, 10, 10));
            }
        }, this.spawnFlyingDecoEntitiesIntervalTimeout);
    }

    runGameLoop() {
        if (!this.isStopped) {
            const now = performance.now();
            let elapsed = now - this.lastTime;
            this.lastTime = now;

            if (elapsed > 100) { // delta clamping
                elapsed = 100;
            }

            if (this.gameEndingIsHandled && this.playerWon && this.boss.currentAnimation.hasFinished && this.boss.currentAnimation.audioPlayer?.currentlyPlayingAudio.paused ||
                this.gameEndingIsHandled && this.playerLost && this.playerCharacter.currentAnimation.hasFinished) {
                this.executeGameEndingFades();
            } else {
                this.canSpawnBoss = this.enemies.every(enemy => enemy.checkIsDead());
                if (this.canSpawnBoss && !this.bossSpawnHandled) {
                    this.spawnBoss();
                }

                this.update(elapsed);
                this.ensureEntitesDoNotLeaveLevelBoundaries();
                this.setCamera();
                this.renderGame();
                this.renderEntitiesStatus();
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

    spawnBoss() {
        const bossSpawnAudioPlayer = new AudioPlayer();
        bossSpawnAudioPlayer.play("assets/sounds/atmosphere/wolf_howl.mp3", Config.speechVolume, false);
        this.showBossSpawnMessage();

        this.spawnFlyingDecoEntitiesIntervalTimeout = 1;
        this.setSpawnFlyingDecoEntitiesInterval();
        this.bgmPlayer.stop(true);

        const bossSpawnTimeout = setTimeout(() => {
            this.bgmPlayer.play("assets/sounds/bgm/nastelbom-dark-epic-487720.mp3", Config.musicVolume, true);
            this.boss = new Vrynn(this.LEVEL_WIDTH + 100, this.GROUND_LINE_POSITION_Y, this.playerCharacter);
            this.boss.showDebugBoxes = this.playerCharacter.showDebugBoxes;
            clearTimeout(bossSpawnTimeout);
        }, this.bossSpawnTimeout);

        this.bossSpawnHandled = true;
    }

    showBossSpawnMessage() {
        const gameMessageText = document.getElementById("gameMessageText");
        gameMessageText.innerHTML = "You sense a sinister presence from the east...";
        gameMessageText.style.display = "flex";

        let hideGameMessageTimeout = setTimeout(() => {
            gameMessageText.innerHTML = null;
            gameMessageText.style.display = null;
            clearTimeout(hideGameMessageTimeout);
        }, this.bossSpawnTimeout);
    }

    update(elapsedMilliseconds) {
        this.playerCharacter.update(elapsedMilliseconds, this.keyboard, this.gameEndingIsHandled, this.GROUND_LINE_POSITION_Y, this.GRAVITY_ACCELERATION);
        this.enemies.forEach(enemy => this.updateEnemy(enemy, elapsedMilliseconds));
        this.boss?.update(elapsedMilliseconds, this.GROUND_LINE_POSITION_Y, this.GRAVITY_ACCELERATION);
        this.flyingDecoEntities.forEach(entity => {
            if (entity.positionX < 0) {
                const entityIndex = this.flyingDecoEntities.indexOf(entity);
                this.flyingDecoEntities.splice(entityIndex, 1);
            }
            else {
                entity.update(elapsedMilliseconds);
            }

        });
        this.items.forEach(item => item.update(elapsedMilliseconds));

        this.checkCollision();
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

    checkCollision() {
        this.enemies.forEach(enemy => this.checkEnemyCollision(enemy));
        this.items.forEach(item => this.checkItemCollision(item));
        this.checkEnemyCollision(this.boss);
    }

    checkEnemyCollision(enemy) {
        if (enemy != null && enemy instanceof (EnemyBase)) {
            if (!enemy.checkIsDead()) {
                if (enemy.collidesWith(this.playerCharacter.hitbox) && this.playerCharacter.checkCanTakeDamage()) {
                    this.playerCharacterCollisionTimer = 0;
                    this.playerCharacter.takeDamage(enemy.stats.attack);
                }

                this.handleAttack(this.playerCharacter, enemy);
                this.handleAttack(enemy, this.playerCharacter);
            }

            this.checkProjectilesCollision(enemy);
        }
    }

    checkItemCollision(item) {
        if (this.playerCharacter.collidesWith(item.hitbox)) {
            if (item instanceof (HelmetItem)) {
                this.playerCharacter.stats.defense += item.DEFENSE_VALUE;
            }
            else if (item instanceof (SwordItem)) {
                this.playerCharacter.stats.attack += item.ATTACK_VALUE;
            }

            const itemObtainedAudioPlayer = new AudioPlayer();
            itemObtainedAudioPlayer.play("assets/sounds/items/item_pickup.mp3", Config.effectsVolume, false);

            const itemIndex = this.items.indexOf(item);
            this.items.splice(itemIndex, 1);
        }
    }

    checkProjectilesCollision(enemy) {
        if (enemy != null && enemy instanceof (RangedAttackEnemyBase)) {
            for (const projectile of enemy.shotProjectiles) {
                if (!projectile.wasBlocked && this.playerCharacter.collidesWith(projectile.hitbox)) {
                    if (this.playerCharacter.checkBlocks() && this.playerCharacter.currentDirection != projectile.direction) {
                        this.blockProjectile(projectile);
                    }
                    else {
                        this.projectileHits();
                        this.playerCharacter.takeDamage(projectile.DAMAGE);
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
                this.items.push(item);
            });
        }
    }

    ensureEntitesDoNotLeaveLevelBoundaries() {
        this.ensureEntityDoesNotLeaveLevelBoundaries(this.playerCharacter);
        this.enemies.forEach(enemy => this.ensureEntityDoesNotLeaveLevelBoundaries(enemy));
        this.ensureEntityDoesNotLeaveLevelBoundaries(this.boss);
    }

    ensureEntityDoesNotLeaveLevelBoundaries(entity) {
        if (entity != null) {
            if (entity.currentDirection == DIRECTIONS.LEFT && entity.hitbox.bottomLeftPoint.x <= 0) {
                entity.positionX = (entity.width / 2);
            }
            else if (entity.currentDirection == DIRECTIONS.RIGHT && entity.hitbox.bottomRightPoint.x >= this.LEVEL_WIDTH) {
                entity.positionX = this.LEVEL_WIDTH - (entity.width / 2);
            }
        }
    }

    setCamera() {
        const cameraTargetPositionX = this.playerCharacter.positionX - this.CAMERA_SIDE_PIXELS_THRESHOLD;
        const distance = cameraTargetPositionX - this.currentCameraPositionX;

        if (Math.abs(distance) <= this.cameraSpeedInPixelsPerFrame) {
            this.currentCameraPositionX = cameraTargetPositionX;
        } else {
            this.currentCameraPositionX += Math.sign(distance) * this.cameraSpeedInPixelsPerFrame;
        }

        if (this.currentCameraPositionX < 0) {
            this.currentCameraPositionX = 0;
        }
        else if (this.currentCameraPositionX > this.LEVEL_WIDTH - this.gameCanvas.width) {
            this.currentCameraPositionX = this.LEVEL_WIDTH - this.gameCanvas.width;
        }
    }

    renderGame() {
        this.gameCanvasContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);

        this.gameCanvasContext.save();
        this.gameCanvasContext.translate(Math.round(-this.currentCameraPositionX), 0)

        this.backgroundObjects.forEach(backgroundObject => {
            backgroundObject.draw(this.gameCanvasContext);
        });
        this.items.forEach(item => item.draw(this.gameCanvasContext));
        this.playerCharacter.draw(this.gameCanvasContext);
        this.enemies.forEach(enemy => enemy.draw(this.gameCanvasContext));
        this.boss?.draw(this.gameCanvasContext);
        this.flyingDecoEntities.forEach(entity => entity.draw(this.gameCanvasContext));

        this.gameCanvasContext.restore();
    }

    renderEntitiesStatus() {
        this.uiCanvasContext.clearRect(0, 0, this.uiCanvas.width, this.uiCanvas.height);

        this.playerCharacter.drawStatus(this.uiCanvasContext);

        this.uiCanvasContext.save();
        this.uiCanvasContext.translate(Math.round(-this.currentCameraPositionX), 0)
        this.enemies.forEach(enemy => enemy.drawStatus(this.uiCanvasContext));
        this.boss?.drawStatus(this.uiCanvasContext);
        this.uiCanvasContext.restore();
    }

    setGameEndingProperties() {
        this.playerLost = this.playerCharacter.checkIsDead();
        this.playerWon = this.boss?.checkIsDead();
    }

    handleGameOver() {
        this.bgmPlayer.stop();
        this.bgmPlayer.play("assets/sounds/bgm/cartoon_music-game-over-fantasy-game-impact-504453.mp3", Config.musicVolume, false);

        const gameOverWrapper = document.getElementById("gameOverWrapper");
        gameOverWrapper.style.display = "flex";
        gameOverWrapper.style.opacity = 0;

        this.gameEndingIsHandled = true;
    }

    handlePlayerWon() {
        this.spawnFlyingDecoEntitiesIntervalTimeout = 10000;
        this.setSpawnFlyingDecoEntitiesInterval();

        this.bgmPlayer.stop();
        this.bgmPlayer.play("assets/sounds/bgm/samuelfjohanns-intense-fantasy-soundtrack-201079.mp3", Config.musicVolume, false);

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

        world.playerCharacter.toggleDebugBoxes();
        world.enemies.forEach(enemy => enemy.toggleDebugBoxes());
        world.items.forEach(item => item.toggleDebugBoxes());
        world.boss?.toggleDebugBoxes();
    }
}
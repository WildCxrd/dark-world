class World {
    GAME_CANVAS_HEIGHT = 300;
    GAME_CANVAS_WIDTH = 480;
    UI_CANVAS_SCALE_FACTOR = 4;

    GROUND_LINE_POSITION_Y = 100;

    GRAVITY_ACCELERATION = 500;

    uiCanvas;
    uiCanvasContext;
    gameCanvas;
    gameCanvasContext;
    keyboard;
    lastTime;

    character = new PlayerCharacter("The Forgotten One", 0, this.GROUND_LINE_POSITION_Y, 65, 30);
    enemies = [new SkeletonWarrior("Skeleton warrior #1", 100, this.GROUND_LINE_POSITION_Y, this.character)];
    boss;

    backgroundObjects = [new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/sky.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/graves.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/crypt.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/wall.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/tree.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/ground.png", this.GAME_CANVAS_WIDTH, this.GAME_CANVAS_HEIGHT),
    new SingleImageEntity(20, this.GROUND_LINE_POSITION_Y, "assets/img/background/Battleground4/Pale/bones.png", this.GAME_CANVAS_WIDTH - 200, this.GAME_CANVAS_HEIGHT - 200),
    new SingleImageEntity(150, this.GROUND_LINE_POSITION_Y + 80, "assets/img/background/Battleground4/Pale/bones.png", this.GAME_CANVAS_WIDTH - 200, this.GAME_CANVAS_HEIGHT - 200)];

    playerCharacterHealthBar = new StatusBar(this.character.stats.maxHealth, 10, 100, 10, 15, "darkRed", "HP");

    bgmPlayer = new AudioPlayer();
    playerCharacterIsDead = false;
    playerWon = false;
    gameEndingIsHandled = false;

    constructor(gameCanvas, uiCanvas, keyboard) {
        this.gameCanvas = gameCanvas;
        this.gameCanvasContext = gameCanvas.getContext("2d");

        this.uiCanvas = uiCanvas;
        this.uiCanvasContext = uiCanvas.getContext("2d");

        this.keyboard = keyboard;

        this.gameCanvas.width = this.GAME_CANVAS_WIDTH;
        this.gameCanvas.height = this.GAME_CANVAS_HEIGHT;

        this.uiCanvas.width = this.gameCanvas.width * this.UI_CANVAS_SCALE_FACTOR;
        this.uiCanvas.height = this.gameCanvas.height * this.UI_CANVAS_SCALE_FACTOR;
        this.uiCanvas.getContext("2d").scale(this.UI_CANVAS_SCALE_FACTOR, this.UI_CANVAS_SCALE_FACTOR);

        this.lastTime = performance.now();
        this.runGameLoop();
    }

    runGameLoop() {
        if (!this.gameEndingIsHandled &&
            (this.bgmPlayer.currentlyPlayingAudio == null || this.bgmPlayer.currentlyPlayingAudio.paused)) {
            this.bgmPlayer.play("assets/sounds/bgm/nastelbom-dark-epic-487720.mp3", Config.musicVolume, true);
        }

        const now = performance.now();
        let elapsed = now - this.lastTime;
        this.lastTime = now;

        if (elapsed > 100) { // delta clamping
            elapsed = 100;
        }

        this.update(elapsed);
        this.renderGame();
        this.renderUi();
        this.setGameEndingProperties();

        if (!this.gameEndingIsHandled) {
            if (this.playerCharacterIsDead) {
                this.handleGameOver();
            }
            else if (this.playerWon) {
                this.handlePlayerWon();
            }
        }

        requestAnimationFrame(() => this.runGameLoop());
    }

    update(elapsedMilliseconds) {
        this.character.update(elapsedMilliseconds, this.keyboard, this.gameEndingIsHandled, this.GROUND_LINE_POSITION_Y, this.GRAVITY_ACCELERATION);
        this.enemies.forEach(enemy => enemy.update(elapsedMilliseconds));

        this.checkCollision();

        this.playerCharacterHealthBar.currentValue = this.character.stats.currentHealth;
    }

    renderGame() {
        this.gameCanvasContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);

        this.backgroundObjects.forEach(backgroundObject => {
            backgroundObject.draw(this.gameCanvasContext);
        });
        this.character.draw(this.gameCanvasContext);
        this.enemies.forEach(enemy => enemy.draw(this.gameCanvasContext));
    }

    renderUi() {
        this.uiCanvasContext.clearRect(0, 0, this.uiCanvas.width, this.uiCanvas.height);

        this.playerCharacterHealthBar.draw(this.uiCanvasContext);
        this.enemies.forEach(enemy =>  enemy.drawStatus(this.uiCanvasContext));
    }

    checkCollision() {
        this.enemies.forEach(enemy => {
            const enemyIsAlive = !enemy.checkIsDead();
            if (enemyIsAlive) {
                this.handleAttack(this.character, enemy);
                this.handleAttack(enemy, this.character);
            }
        });
    }

    handleAttack(attacker, opponent) {
        if (attacker.checkCanCountAttack()) {
            if (opponent.checkCanTakeDamage() && attacker.checkMeleeAttackHits(opponent)) {
                if (opponent.checkBlocks()) {
                    attacker.repelled();
                }
                else {
                    opponent.takeDamage(attacker.stats.attack);
                }

                attacker.currentAttackHandled = true;
            }
        }
    }

    setGameEndingProperties() {
        this.playerCharacterIsDead = this.character.checkIsDead();
        this.playerWon = this.enemies.every(e => e.checkIsDead());
    }

    handleGameOver() {
        this.bgmPlayer.stop();
        this.bgmPlayer.play("assets/sounds/bgm/cartoon_music-game-over-fantasy-game-impact-504453.mp3", Config.musicVolume, false);

        const gameOverText = document.getElementById("gameOverText");
        gameOverText.style.display = "block";

        this.gameEndingIsHandled = true;
    }

    handlePlayerWon() {
        this.bgmPlayer.stop();
        this.bgmPlayer.play("assets/sounds/bgm/samuelfjohanns-intense-fantasy-soundtrack-201079.mp3", Config.musicVolume, false);

        const wonText = document.getElementById("wonText");
        wonText.style.display = "block";

        this.gameEndingIsHandled = true;
    }
}
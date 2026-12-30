class FirstLevel extends LevelBase {
    flyingDecoEntities = [];
    spawnFlyingDecoEntitiesInterval;
    spawnFlyingDecoEntitiesIntervalTimeout = 5000;

    constructor(width, height, gameCanvasWidth) {
        super(width, height, gameCanvasWidth);

        this.enemies = [new SkeletonWarrior("Skeleton warrior #1", 300, this.GROUND_LINE_POSITION_Y, this.playerCharacter),
        new SkeletonSpearman("Skeleton spearman #1", 650, this.GROUND_LINE_POSITION_Y, this.playerCharacter, [new HelmetItem(0, 0)]),
        new SkeletonArcher("Skeleton archer #1", 750, this.GROUND_LINE_POSITION_Y, this.playerCharacter, [new SwordItem(0, 0)]),
        new SkeletonWarrior("Skeleton warrior #2", 1200, this.GROUND_LINE_POSITION_Y, this.playerCharacter),
        new SkeletonSpearman("Skeleton spearman #2", 1250, this.GROUND_LINE_POSITION_Y, this.playerCharacter, [new HelmetItem(0, 0)]),
        new SkeletonArcher("Skeleton archer #2", 1350, this.GROUND_LINE_POSITION_Y, this.playerCharacter)];

        this.backgroundObjects = [new SingleImageEntity(0, 0, "assets/img/background/Battleground1/Pale/sky.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/graves.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/wall.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(0, 0, "assets/img/background/Battleground4/Pale/ground.png", this.gameCanvasWidth, this.height),

        new SingleImageEntity(this.gameCanvasWidth, 0, "assets/img/background/Battleground1/Pale/sky.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth, 0, "assets/img/background/Battleground4/Pale/graves.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(250, 0, "assets/img/background/Battleground1/Pale/statue.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth, 0, "assets/img/background/Battleground4/Pale/wall.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth, 0, "assets/img/background/Battleground4/Pale/ground.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth + 150, this.GROUND_LINE_POSITION_Y + 80, "assets/img/background/Battleground4/Pale/bones.png", this.gameCanvasWidth - 200, this.height - 200),

        new SingleImageEntity(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground1/Pale/sky.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/graves.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/crypt.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/wall.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/ground.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/tree.png", this.gameCanvasWidth, this.height),
        new SingleImageEntity(this.gameCanvasWidth * 2 + 20, this.GROUND_LINE_POSITION_Y, "assets/img/background/Battleground4/Pale/bones.png", this.gameCanvasWidth - 200, this.height - 200),
        new SingleImageEntity(this.gameCanvasWidth * 2 + 200, this.GROUND_LINE_POSITION_Y + 80, "assets/img/background/Battleground4/Pale/bones.png", this.gameCanvasWidth - 200, this.height - 200)];

        this.items = [new SwordItem(650, this.GROUND_LINE_POSITION_Y)];
    }

    start(currentCameraPositionX) {
        super.start(currentCameraPositionX);
        this.setSpawnFlyingDecoEntitiesInterval();
        this.bgmPlayer.play("assets/sounds/bgm/leberch-eerie-580863.mp3", Config.musicVolume, true);
    }

    destroy() {
        super.destroy();
        clearInterval(this.spawnFlyingDecoEntitiesInterval);
    }

    update(elapsedMilliseconds, keyboard, gameEndingIsHandled, GROUND_LINE_POSITION_Y, GRAVITY_ACCELERATION, currentCameraPositionX) {
        super.update(elapsedMilliseconds, keyboard, gameEndingIsHandled, GROUND_LINE_POSITION_Y, GRAVITY_ACCELERATION, currentCameraPositionX);
        this.flyingDecoEntities.forEach(entity => {
            if (entity.positionX < 0) {
                const entityIndex = this.flyingDecoEntities.indexOf(entity);
                this.flyingDecoEntities.splice(entityIndex, 1);
            }
            else {
                entity.update(elapsedMilliseconds);
            }
        });
    }

    render(ctx) {
        super.render(ctx);
        this.flyingDecoEntities.forEach(entity => entity.draw(ctx));
    }

    setSpawnFlyingDecoEntitiesInterval() {
        clearInterval(this.spawnFlyingDecoEntitiesInterval);
        this.spawnFlyingDecoEntitiesInterval = setInterval(() => {
            const canSpawn = (Math.floor(Math.random() * 100) + 1) % 2 == 0;
            if (canSpawn) {
                const seenPixels = this.currentCameraPositionX + this.gameCanvasWidth;
                const randomPositionX = Math.floor(Math.random() * this.width) + seenPixels;
                const randomPositionY = Math.floor(Math.random() * 50);
                this.flyingDecoEntities.push(new Bat(randomPositionX, randomPositionY, 10, 10));
            }
        }, this.spawnFlyingDecoEntitiesIntervalTimeout);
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
            this.boss = new Vrynn(this.width + 100, this.GROUND_LINE_POSITION_Y, this.playerCharacter);
            this.boss.showDebugBoxes = this.playerCharacter.showDebugBoxes;
            clearTimeout(bossSpawnTimeout);
        }, this.bossSpawnTimeout);

        this.bossSpawnHandled = true;
    }

    showBossSpawnMessage() {
        const gameMessageText = document.getElementById("gameMessageText");
        gameMessageText.innerHTML = "You sense a sinister presence to the east...";
        gameMessageText.style.display = "flex";

        let hideGameMessageTimeout = setTimeout(() => {
            gameMessageText.innerHTML = null;
            gameMessageText.style.display = null;
            clearTimeout(hideGameMessageTimeout);
        }, this.bossSpawnTimeout);
    }

    handlePlayerWon() {
        this.spawnFlyingDecoEntitiesIntervalTimeout = 10000;
        this.setSpawnFlyingDecoEntitiesInterval();
        super.handlePlayerWon();
    }
}
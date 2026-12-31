/**
 * @fileoverview Defines the game's first concrete level. It creates the
 * skeleton encounter layout, background layers, items, flying decorative bats,
 * boss-spawn sequence, boss message, and level-specific music behavior.
 */

/**
 * Implements the first playable level and its decorative-bat/boss-spawn
 * transitions.
 */
class FirstLevel extends LevelBase {
    SKY_PARALLAX_FACTOR = 0.05;
    GRAVES_PARALLAX_FACTOR = 0.15;
    BACK_TREES_PARALLAX_FACTOR = 0.50;
    STATUE_PARALLAX_FACTOR = 0.95;

    flyingDecoEntities = [];
    spawnFlyingDecoEntitiesInterval;
    spawnFlyingDecoEntitiesIntervalTimeout = 5000;

    /**
    * Creates the level, populates enemies/items/background objects, groups
    * background objects by depth, uses configured per-layer parallax factors,
    * and assigns the player's initial encounter layout.
    * @param {number} width - Full level width.
    * @param {number} height - Level height.
    * @param {number} gameCanvasWidth - Width of one viewport canvas.
    */
    constructor(width, height, gameCanvasWidth) {
        super(width, height, gameCanvasWidth);

        this.enemies = [new SkeletonWarrior("Skeleton warrior #1", 300, this.GROUND_LINE_POSITION_Y, this.playerCharacter, [new HelmetItem(0, 0)]),
        new SkeletonSpearman("Skeleton spearman #1", 650, this.GROUND_LINE_POSITION_Y, this.playerCharacter, [new HelmetItem(0, 0)]),
        new SkeletonArcher("Skeleton archer #1", 750, this.GROUND_LINE_POSITION_Y, this.playerCharacter, [new SwordItem(0, 0)]),
        new SkeletonWarrior("Skeleton warrior #2", 1200, this.GROUND_LINE_POSITION_Y, this.playerCharacter),
        new SkeletonSpearman("Skeleton spearman #2", 1250, this.GROUND_LINE_POSITION_Y, this.playerCharacter, [new HelmetItem(0, 0)]),
        new SkeletonArcher("Skeleton archer #2", 1350, this.GROUND_LINE_POSITION_Y, this.playerCharacter, [new HeartItem(0, 0)])];

        this.backgroundObjects = [
            new BackgroundObject(0, 0, "assets/img/background/Battleground1/Pale/sky.png", this.gameCanvasWidth, this.height, this.SKY_PARALLAX_FACTOR),
            new BackgroundObject(this.gameCanvasWidth, 0, "assets/img/background/Battleground1/Pale/sky.png", this.gameCanvasWidth, this.height, this.SKY_PARALLAX_FACTOR),
            new BackgroundObject(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground1/Pale/sky.png", this.gameCanvasWidth, this.height, this.SKY_PARALLAX_FACTOR),
            new AnimatedBackgroundObject(0, -85, "assets/img/background/fog.png", this.gameCanvasWidth, 180, this.SKY_PARALLAX_FACTOR, this.gameCanvasWidth, 320, 180, 360, 15, 24000, 1),

            new BackgroundObject(0, 0, "assets/img/background/Battleground4/Pale/graves.png", this.gameCanvasWidth, this.height, this.GRAVES_PARALLAX_FACTOR),
            new BackgroundObject(this.gameCanvasWidth, 0, "assets/img/background/Battleground4/Pale/graves.png", this.gameCanvasWidth, this.height, this.GRAVES_PARALLAX_FACTOR),
            new BackgroundObject(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/graves.png", this.gameCanvasWidth, this.height, this.GRAVES_PARALLAX_FACTOR),


            new BackgroundObject(0, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.gameCanvasWidth, this.height, this.BACK_TREES_PARALLAX_FACTOR),
            new BackgroundObject(this.gameCanvasWidth, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.gameCanvasWidth, this.height, this.BACK_TREES_PARALLAX_FACTOR),
            new BackgroundObject(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.gameCanvasWidth, this.height, this.BACK_TREES_PARALLAX_FACTOR),

            new BackgroundObject(250, 0, "assets/img/background/Battleground1/Pale/statue.png", this.gameCanvasWidth, this.height, this.STATUE_PARALLAX_FACTOR),
            new BackgroundObject(this.gameCanvasWidth, 0, "assets/img/background/Battleground4/Pale/back_trees.png", this.gameCanvasWidth, this.height, this.STATUE_PARALLAX_FACTOR),
            new BackgroundObject(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/crypt.png", this.gameCanvasWidth, this.height, this.STATUE_PARALLAX_FACTOR),

            new BackgroundObject(0, 0, "assets/img/background/Battleground4/Pale/wall.png", this.gameCanvasWidth, this.height),
            new BackgroundObject(this.gameCanvasWidth, 0, "assets/img/background/Battleground4/Pale/wall.png", this.gameCanvasWidth, this.height),
            new BackgroundObject(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/wall.png", this.gameCanvasWidth, this.height),

            new BackgroundObject(0, 0, "assets/img/background/Battleground4/Pale/ground.png", this.gameCanvasWidth, this.height),
            new BackgroundObject(this.gameCanvasWidth, 0, "assets/img/background/Battleground4/Pale/ground.png", this.gameCanvasWidth, this.height),
            new BackgroundObject(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/ground.png", this.gameCanvasWidth, this.height),

            new BackgroundObject(this.gameCanvasWidth + 150, this.GROUND_LINE_POSITION_Y + 80, "assets/img/background/Battleground4/Pale/bones.png", this.gameCanvasWidth - 200, this.height - 200),
            new BackgroundObject(this.gameCanvasWidth * 2 + 20, this.GROUND_LINE_POSITION_Y, "assets/img/background/Battleground4/Pale/bones.png", this.gameCanvasWidth - 200, this.height - 200),
            new BackgroundObject(this.gameCanvasWidth * 2 + 200, this.GROUND_LINE_POSITION_Y + 80, "assets/img/background/Battleground4/Pale/bones.png", this.gameCanvasWidth - 200, this.height - 200),

            new BackgroundObject(this.gameCanvasWidth * 2, 0, "assets/img/background/Battleground4/Pale/tree.png", this.gameCanvasWidth, this.height)
        ];

        this.items = [
            new SwordItem(650, this.GROUND_LINE_POSITION_Y)
        ];
    }

    /**
    * Starts the base level, begins decorative-bat spawning, and plays level BGM.
    * @param {number} currentCameraPositionX - Camera x at level start.
    * @returns {void}
    * @sideeffect Starts interval and plays bgmPlayer.
    */
    start(currentCameraPositionX) {
        super.start(currentCameraPositionX);
        this.setSpawnFlyingDecoEntitiesInterval();
        this.bgmPlayer.play("assets/sounds/bgm/leberch-eerie-580863.mp3", Config.musicVolume, true);
    }

    /**
    * Stops base-level music and clears the decorative-bat interval.
    * @returns {void}
    * @sideeffect Stops bgmPlayer and clears interval.
    */
    destroy() {
        super.destroy();
        clearInterval(this.spawnFlyingDecoEntitiesInterval);
    }

    /**
    * Updates base level entities and delegates decorative flying-entity
    * updates/removal to updateFlyingDecoEntities. Decorative entities with
    * positionX below zero are removed; remaining entities advance by elapsed time.
    * The five parameters match the LevelBase.update contract, so the super
    * call forwards gravity acceleration and camera position correctly.
    * @param {number} elapsedMilliseconds - Clamped elapsed frame time.
    * @param {Keyboard} keyboard - Shared input state.
    * @param {boolean} gameEndingIsHandled - Whether ending handling started.
    * @param {number} gravityAcceleration - Gravity acceleration passed to
    * player and boss updates.
    * @param {number} currentCameraPositionX - Current camera x stored by
    * LevelBase and used for level-relative rendering.
    * @returns {void}
    * @sideeffect Mutates base entities/decorative bats.
    */
    update(elapsedMilliseconds, keyboard, gameEndingIsHandled, gravityAcceleration, currentCameraPositionX) {
        super.update(elapsedMilliseconds, keyboard, gameEndingIsHandled, gravityAcceleration, currentCameraPositionX);
        this.updateFlyingDecoEntities(elapsedMilliseconds);
    }

    /**
    * Updates all decorative flying entities. Entities whose x-position is
    * left of the viewport are removed; remaining entities advance by elapsed time.
    * @param {number} elapsedMilliseconds - Clamped elapsed frame time.
    * @returns {void}
    * @sideeffect Removes decorative flying entities and updates remaining entities.
    */
    updateFlyingDecoEntities(elapsedMilliseconds) {
        this.flyingDecoEntities.forEach(entity => {
            if (entity.positionX < 0) {
                const entityIndex = this.flyingDecoEntities.indexOf(entity);
                this.flyingDecoEntities.splice(entityIndex, 1);
            } else {
                entity.update(elapsedMilliseconds);
            }
        });
    }

    /**
    * Draws base level content with camera-aware parallax and then every
    * decorative bat.
    * @param {CanvasRenderingContext2D} ctx - Target drawing context.
    * @param {number} currentCameraPositionX - Current horizontal camera position.
    * @returns {void}
    * @sideeffect Draws level and decorative bats.
    */
    render(ctx, currentCameraPositionX) {
        super.render(ctx, currentCameraPositionX);
        this.flyingDecoEntities.forEach(entity => entity.draw(ctx));
    }

    /**
    * Clears/restarts the decorative-bat interval. On each tick it randomly
    * decides to spawn a Bat at a random x beyond the seen viewport and random y.
    * @returns {void}
    * @sideeffect Clears/replaces interval and may append Bat to flyingDecoEntities.
    */
    setSpawnFlyingDecoEntitiesInterval() {
        clearInterval(this.spawnFlyingDecoEntitiesInterval);
        this.spawnFlyingDecoEntitiesInterval = setInterval(() => {
            const canSpawn = (Math.floor(Math.random() * 100) + 1) % 2 == 0;
            if (canSpawn) {
                const seenPixels = this.currentCameraPositionX + this.gameCanvasWidth;
                const randomPositionX = Math.floor(Math.random() * this.gameCanvasWidth) + seenPixels;
                const randomPositionY = Math.floor(Math.random() * 50);
                this.flyingDecoEntities.push(new Bat(randomPositionX, randomPositionY, 10, 10));
            }
        }, this.spawnFlyingDecoEntitiesIntervalTimeout);
    }

    /**
    * Starts the first-level boss-spawn sequence. Plays the wolf howl, shows
    * the sinister-presence warning, accelerates decorative-bat spawning,
    * stops the level BGM, and marks the boss spawn as handled.
    * After bossSpawnTimeout milliseconds, the boss BGM starts and Vrynn is
    * created beyond the level's right edge at the ground line. The boss
    * inherits the player's debug-box visibility.
    * @returns {void}
    * @sideeffect Plays audio/BGM, changes the game-message DOM element,
    * replaces the decorative-bat interval, creates Vrynn after a timeout,
    * and sets bossSpawnHandled.
    */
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

    /**
    * Shows the sinister-presence warning and clears it after bossSpawnTimeout.
    * @returns {void}
    * @sideeffect Changes gameMessageText innerHTML/display and schedules clear.
    */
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

    /**
    * Slows decorative-bat spawning to a ten-second interval, then delegates
    * win handling to LevelBase.
    * @returns {void}
    * @sideeffect Replaces interval and invokes base win behavior.
    */
    handlePlayerWon() {
        this.spawnFlyingDecoEntitiesIntervalTimeout = 10000;
        this.setSpawnFlyingDecoEntitiesInterval();
        super.handlePlayerWon();
    }
}
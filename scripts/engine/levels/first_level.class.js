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
    flyingDecoEntities = [];
    spawnFlyingDecoEntitiesInterval;
    spawnFlyingDecoEntitiesIntervalTimeout = 5000;

        /**
        * Creates the level, populates enemies/items/background objects, and
        * assigns the player's initial encounter layout.
        * @param {number} width - Full level width.
        * @param {number} height - Level height.
        * @param {number} gameCanvasWidth - Width of one viewport canvas.
        */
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
        * Updates base level entities and decorative bats. Bats that move left
        * of the viewport are removed; others advance by elapsed time.
        * This method declares six parameters, but World calls it with five.
        * Consequently, the fourth argument receives World.GRAVITY_ACCELERATION,
        * the fifth receives currentCameraPositionX, and currentCameraPositionX
        * is undefined. The super call then passes the fourth/fifth values to
        * LevelBase.update as gravity/current-camera arguments; base update uses
        * its own GROUND_LINE_POSITION_Y and the fourth argument as gravity.
        * @param {number} elapsedMilliseconds - Clamped elapsed frame time.
        * @param {Keyboard} keyboard - Shared input state.
        * @param {boolean} gameEndingIsHandled - Whether ending handling started.
        * @param {number} GROUND_LINE_POSITION_Y - Declared fourth parameter;
        * in the normal five-argument World call this receives gravity acceleration.
        * @param {number} GRAVITY_ACCELERATION - Declared fifth parameter;
        * in the normal call this receives camera x.
        * @param {number|undefined} currentCameraPositionX - Declared sixth parameter;
        * undefined in the normal five-argument World call.
        * @returns {void}
        * @sideeffect Mutates base entities/decorative bats.
        */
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

        /**
        * Draws base level content and then every decorative bat.
        * @param {CanvasRenderingContext2D} ctx - Target drawing context.
        * @returns {void}
        * @sideeffect Draws level and decorative bats.
        */
        render(ctx) {
        super.render(ctx);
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
                const randomPositionX = Math.floor(Math.random() * this.width) + seenPixels;
                const randomPositionY = Math.floor(Math.random() * 50);
                this.flyingDecoEntities.push(new Bat(randomPositionX, randomPositionY, 10, 10));
            }
        }, this.spawnFlyingDecoEntitiesIntervalTimeout);
    }

        /**
        * Plays the boss howl, displays the warning message, accelerates bat
        * spawning, stops normal BGM, schedules Vrynn creation after boss timeout,
        * and marks boss spawn handled.
        * @returns {void}
        * @sideeffect Plays audio, changes DOM message, resets interval, stops/
        * starts BGM, schedules boss creation, and sets bossSpawnHandled.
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
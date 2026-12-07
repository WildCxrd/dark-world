class SpriteSheetObject extends MovableObject {
    IDLE_FRAMES_COUNT;
    WALK_FRAMES_COUNT;
    RUN_FRAMES_COUNT;
    ATTACK_FRAMES_COUNT;
    HURT_FRAMES_COUNT;
    DEAD_FRAMES_COUNT;

    idleSpriteSheet = new Image();
    walkSpriteSheet = new Image();
    runSpriteSheet = new Image();
    attackSpriteSheet = new Image();
    hurtSpriteSheet = new Image();
    deadSpriteSheet = new Image();

    animationTypes = {
        IDLE: 0,
        WALK: 1,
        RUN: 2,
        ATTACK: 3,
        HURT: 4,
        DEAD: 5
    };

    directions = {
        LEFT: -1,
        RIGHT: 1
    };

    currentAnimationType = this.animationTypes.IDLE;
    currentDirection = this.directions.RIGHT;
    currentFrame = 0;
    currentSheetFrames = 0;

    walkSpeed;
    runSpeed;

    constructor(positionX, positionY, walkSpeed, runSpeed) {
        super(positionX, positionY);

        this.walkSpeed = walkSpeed;
        this.runSpeed = runSpeed;

        this.startCurrentFrameInterval();
    }

    getSpriteSheetbyCurrentAnimationType() {
        switch (this.currentAnimationType) {
            case this.animationTypes.IDLE:
                return this.idleSpriteSheet;
            case this.animationTypes.WALK:
                return this.walkSpriteSheet;
            case this.animationTypes.RUN:
                return this.runSpriteSheet;
            case this.animationTypes.ATTACK:
                return this.attackSpriteSheet;
            case this.animationTypes.HURT:
                return this.hurtSpriteSheet;
            case this.animationTypes.DEAD:
                return this.deadSpriteSheet;
        }
    }

    getSpriteSheetFramesByCurrentAnimationType() {
        switch (this.currentAnimationType) {
            case this.animationTypes.IDLE:
                return this.IDLE_FRAMES_COUNT;
            case this.animationTypes.WALK:
                return this.WALK_FRAMES_COUNT;
            case this.animationTypes.RUN:
                return this.RUN_FRAMES_COUNT;
            case this.animationTypes.ATTACK:
                return this.ATTACK_FRAMES_COUNT;
            case this.animationTypes.HURT:
                return this.HURT_FRAMES_COUNT;
            case this.animationTypes.DEAD:
                return this.DEAD_FRAMES_COUNT;
        }
    }

    walkLeft() {
        this.currentAnimationType = this.animationTypes.WALK;
        this.currentDirection = this.directions.LEFT;
        super.moveLeft(this.walkSpeed);
    }

    walkRight() {
        this.currentAnimationType = this.animationTypes.WALK;
        this.currentDirection = this.directions.RIGHT;
        super.moveRight(this.walkSpeed);
    }

    runLeft() {
        this.currentAnimationType = this.animationTypes.RUN;
        this.currentDirection = this.directions.LEFT;
        super.moveLeft(this.runSpeed);
    }

    runRight() {
        this.currentAnimationType = this.animationTypes.RUN;
        this.currentDirection = this.directions.RIGHT;
        super.moveRight(this.runSpeed);
    }

    stop() {
        this.currentAnimationType = this.animationTypes.IDLE;
        this.currentFrame = 0;
    }

    jump() {

    }

    draw(ctx) {
        const sheet = this.getSpriteSheetbyCurrentAnimationType();
        this.currentSheetFrames = this.getSpriteSheetFramesByCurrentAnimationType();

        const frameWidth = 128;
        const frameHeight = 128;

        const ANCHOR_X = 30;   // Figur-Mitte, gemessen von Zellrand links
        const ANCHOR_Y = 122;  // Fußlinie, gemessen von Zellrand oben

        ctx.strokeStyle = "red";
        ctx.strokeRect(this.positionX, this.positionY, frameWidth, frameHeight);

        ctx.save();
        ctx.translate(this.positionX, this.positionY);
        ctx.scale(this.currentDirection, 1);
        ctx.drawImage(sheet,
            this.currentFrame * 128, 0, 128, 128,
            -ANCHOR_X, this.positionY - ANCHOR_Y, 128, 128);
        ctx.restore();

        // ctx.drawImage(
        //     sheet,                              // Sprite Sheet
        //     this.currentFrame * frameWidth, 0,     // x, y des Ausschnitts im Sheet
        //     frameWidth, frameHeight,           // Größe des Ausschnitts
        //     this.positionX, this.positionY,    // Position auf dem Canvas
        //     frameWidth, frameHeight            // Größe auf dem Canvas
        // );
    }

    startCurrentFrameInterval(timeout = 150) {
        setInterval(() => {
            this.currentFrame++;
            if (this.currentFrame >= this.currentSheetFrames) {
                this.currentFrame = 0;
            }
        }, timeout);
    }
}
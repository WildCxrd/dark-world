class SpriteSheetObject extends MovableObject {
    ATTACK_RANGE = 50;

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

    anchorX;

    showSpriteSheetRectangle = true;

    constructor(positionX, positionY, anchorX, walkSpeed, runSpeed) {
        super(positionX, positionY);

        this.anchorX = anchorX;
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

        const frameWidth = sheet.width / this.currentSheetFrames;
        const frameHeight = sheet.height;

        ctx.save();
        ctx.translate(this.positionX, this.positionY);

        ctx.scale(this.currentDirection, 1);
        ctx.drawImage(
            sheet,                              // Sprite Sheet
            this.currentFrame * frameWidth, 0,  // x, y des Ausschnitts im Sheet
            frameWidth, frameHeight,            // Größe des Ausschnitts
            -this.anchorX, 0,                               // Position auf dem Canvas
            frameWidth, frameHeight);           // Größe auf dem Canvas

        if (this.showSpriteSheetRectangle) {
            ctx.strokeStyle = "orange";
            ctx.strokeRect(0, 0, frameWidth, frameHeight);
        }

        ctx.restore();
    }

    startCurrentFrameInterval(timeout = 150) {
        setInterval(() => {
            this.currentFrame++;
            if (this.currentFrame >= this.currentSheetFrames) {
                this.currentFrame = 0;
            }
        }, timeout);
    }

    toggleSpriteSheetRectangle() {
        this.showSpriteSheetRectangle = !this.showSpriteSheetRectangle;
    }
}
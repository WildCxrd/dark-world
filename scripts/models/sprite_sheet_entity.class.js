class SpriteSheetEntity extends MovableObject {
    setCurrentFrameInterval;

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
    currentSheetFramesCount = 0;

    walkSpeed;
    runSpeed;

    anchorX;

    showSpriteSheetRectangle = true;

    stats;

    constructor(positionX, positionY, anchorX, walkSpeed, runSpeed, stats) {
        super(positionX, positionY);

        this.anchorX = anchorX;
        this.walkSpeed = walkSpeed;
        this.runSpeed = runSpeed;
        this.stats = stats;

        this.startSetCurrentFrameInterval();
    }

    checkHasNoCurrentHealth() {
        return this.stats.currentHealth <= 0;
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

    getSpriteSheetFramesCountByCurrentAnimationType() {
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

    takeDamage(damageValue = 0) {
        this.stats.currentHealth -= damageValue - this.stats.defense;

        if (this.checkHasNoCurrentHealth()) {
            this.die();
        } else {
            this.currentAnimationType = this.animationTypes.HURT;
            this.currentFrame = 0;
        }
    }

    die() {
        this.stats.currentHealth = 0;
        this.currentAnimationType = this.animationTypes.DEAD;
        this.currentFrame = 0;
    }

    draw(ctx) {
        const sheet = this.getSpriteSheetbyCurrentAnimationType();
        this.currentSheetFramesCount = this.getSpriteSheetFramesCountByCurrentAnimationType();

        const frameWidth = sheet.width / this.currentSheetFramesCount;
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

    startSetCurrentFrameInterval(timeout = 150) {
        this.setCurrentFrameInterval = setInterval(() => {
            if (this.checkHasNoCurrentHealth()) {
                if (this.checkIsLastFrame()) {
                    clearInterval(this.setCurrentFrameInterval);
                } else {
                    this.currentFrame++;
                }
            }
            else if (this.currentAnimationType == this.animationTypes.HURT) {
                if (this.checkIsLastFrame()) {
                    this.currentAnimationType = this.animationTypes.IDLE;
                } else {
                    this.currentFrame++;
                }
            }
            else {
                this.currentFrame++;
                if (this.checkIsLastFrame()) {
                    this.currentFrame = 0;
                }
            }

        }, timeout);
    }

    checkIsLastFrame() {
        return this.currentFrame === this.currentSheetFramesCount - 1;
    }

    toggleSpriteSheetRectangle() {
        this.showSpriteSheetRectangle = !this.showSpriteSheetRectangle;
    }
}
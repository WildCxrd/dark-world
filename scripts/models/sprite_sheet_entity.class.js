class SpriteSheetEntity extends MovableObject {
    animationPool = [];
    animationQueue = new AnimationQueue();
    currentDirection = DIRECTIONS.RIGHT;

    walkSpeed;
    runSpeed;

    hitbox = new Hitbox();

    showSpriteSheetRectangle = true;

    stats;

    constructor(positionX, positionY, walkSpeed, runSpeed, stats) {
        super(positionX, positionY);

        this.walkSpeed = walkSpeed;
        this.runSpeed = runSpeed;
        this.stats = stats;
    }

    checkHasNoCurrentHealth() {
        return this.stats.currentHealth <= 0;
    }

    walkLeft() {
        this.animationQueue.add(this.getAnimationFromPool(ANIMATION_TYPES.WALK));
        this.currentDirection = DIRECTIONS.LEFT;
        super.moveLeft(this.walkSpeed);
    }

    walkRight() {
        this.animationQueue.add(this.getAnimationFromPool(ANIMATION_TYPES.WALK));
        this.currentDirection = DIRECTIONS.RIGHT;
        super.moveRight(this.walkSpeed);
    }

    runLeft() {
        this.animationQueue.add(this.getAnimationFromPool(ANIMATION_TYPES.RUN));
        this.currentDirection = DIRECTIONS.LEFT;
        super.moveLeft(this.runSpeed);
    }

    runRight() {
        this.animationQueue.add(this.getAnimationFromPool(ANIMATION_TYPES.RUN));
        this.currentDirection = DIRECTIONS.RIGHT;
        super.moveRight(this.runSpeed);
    }

    idle() {
        this.animationQueue.add(this.getAnimationFromPool(ANIMATION_TYPES.IDLE));
    }

    jump() {

    }

    attack(entity) {
        this.animationQueue.add(this.getAnimationFromPool(ANIMATION_TYPES.ATTACK));
        entity.takeDamage(this.stats.attack);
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
        this.animationQueue.add(this.getAnimationFromPool(ANIMATION_TYPES.DEAD));
    }

    draw(ctx) {
        const currentAnimation = this.animationQueue.getAnimationToPlay();
        if (currentAnimation != null) {
            if (!currentAnimation.isRunning) {
                currentAnimation.start();
            }

            const frameWidth = currentAnimation.getFrameWidth();
            const frameHeight = currentAnimation.getFrameHeight();

            ctx.save();
            ctx.translate(this.positionX, this.positionY);
            this.calculateHitbox(ctx, 64, 70, frameHeight);

            ctx.scale(this.currentDirection, 1);
            ctx.drawImage(
                currentAnimation.spriteSheet,                   // Sprite Sheet
                currentAnimation.calculateCurrentFrameX(), 0,   // x, y des Ausschnitts im Sheet
                frameWidth, frameHeight,                        // Größe des Ausschnitts
                -currentAnimation.anchorX, 0,                   // Position auf dem Canvas
                frameWidth, frameHeight);                       // Größe auf dem Canvas

            if (this.showSpriteSheetRectangle) {
                ctx.strokeStyle = "orange";
                ctx.strokeRect(0, 0, frameWidth, frameHeight);
            }

            ctx.restore();
        }

        ctx.restore();
    }

    calculateHitbox(ctx, width, height, frameHeight) {
        this.hitbox.upperLeftPoint = new Point(- width / 2, frameHeight - height);
        this.hitbox.upperRightPoint = new Point(width / 2, frameHeight - height);
        this.hitbox.bottomLeftPoint = new Point(- width / 2, height);
        this.hitbox.bottomRightPoint = new Point(width / 2, height);

        if (this.showSpriteSheetRectangle) {
            ctx.strokeStyle = "red";
            ctx.strokeRect(this.hitbox.upperLeftPoint.x,
                this.hitbox.upperLeftPoint.y,
                width,
                height);
        }
    }

    collidesWith(entity) {

    }

    getAnimationFromPool(animationType) {
        return this.animationPool.find(a => a.type == animationType);
    }

    toggleSpriteSheetRectangle() {
        this.showSpriteSheetRectangle = !this.showSpriteSheetRectangle;
    }
}
class SpriteSheetEntity extends MovableObject {
    animationPool = [];
    currentAnimation;
    currentDirection = DIRECTIONS.RIGHT;

    entityHeight;
    entityWidth;
    walkSpeed;
    runSpeed;

    hitbox = new Hitbox();

    showSpriteSheetRectangle = true;

    stats;

    constructor(positionX, positionY, entityHeight, entityWidth, walkSpeed, runSpeed, stats) {
        super(positionX, positionY);

        this.entityHeight = entityHeight;
        this.entityWidth = entityWidth;
        this.walkSpeed = walkSpeed;
        this.runSpeed = runSpeed;
        this.stats = stats;
    }

    checkHasNoCurrentHealth() {
        return this.stats.currentHealth <= 0;
    }

    walkLeft() {
        this.setNewAnimation(ANIMATION_TYPES.WALK);
        this.currentDirection = DIRECTIONS.LEFT;
        super.moveLeft(this.walkSpeed);
    }

    walkRight() {
        this.setNewAnimation(ANIMATION_TYPES.WALK);
        this.currentDirection = DIRECTIONS.RIGHT;
        super.moveRight(this.walkSpeed);
    }

    runLeft() {
        this.setNewAnimation(ANIMATION_TYPES.RUN);
        this.currentDirection = DIRECTIONS.LEFT;
        super.moveLeft(this.runSpeed);
    }

    runRight() {
        this.setNewAnimation(ANIMATION_TYPES.RUN);
        this.currentDirection = DIRECTIONS.RIGHT;
        super.moveRight(this.runSpeed);
    }

    idle() {
        this.setNewAnimation(ANIMATION_TYPES.IDLE);
    }

    jump() {

    }

    attack(entity) {
        this.setNewAnimation(ANIMATION_TYPES.ATTACK);
    }

    runAttack(entity) {
        this.setNewAnimation(ANIMATION_TYPES.RUN_ATTACK);
    }

    takeDamage(damageValue = 0) {
        if (damageValue > this.stats.defense) {
            this.stats.currentHealth -= damageValue - this.stats.defense;

            if (this.checkHasNoCurrentHealth()) {
                this.die();
            } else {
                this.setNewAnimation(ANIMATION_TYPES.HURT);
            }
        }
        else {
            this.setNewAnimation(ANIMATION_TYPES.BLOCK);
        }
    }

    die() {
        this.stats.currentHealth = 0;
        this.setNewAnimation(ANIMATION_TYPES.DEAD);
    }

    setNewAnimation(newAnimationType) {
        const newAnimation = this.getAnimationFromPool(newAnimationType);

        if (this.currentAnimation == null || this.currentAnimation?.hasFinished) {
            this.currentAnimation = newAnimation;
            this.currentAnimation.start();
        }
        else if (this.currentAnimation.loop && newAnimation.type != this.currentAnimation.type) {
            this.currentAnimation.stop();
            this.currentAnimation = newAnimation;
            this.currentAnimation.start();
        }
    }

    draw(ctx) {
        if (this.currentAnimation != null) {
            const frameWidth = this.currentAnimation.getFrameWidth();
            const frameHeight = this.currentAnimation.getFrameHeight();

            ctx.save();
            ctx.translate(this.positionX, this.positionY);
            this.calculateHitbox(ctx, this.entityWidth, this.entityHeight, frameHeight);

            ctx.scale(this.currentDirection, 1);
            ctx.drawImage(
                this.currentAnimation.spriteSheet,                  // Sprite Sheet
                this.currentAnimation.calculateCurrentFrameX(), 0,  // x, y des Ausschnitts im Sheet
                frameWidth, frameHeight,                            // Größe des Ausschnitts
                -this.currentAnimation.anchorX, 0,                  // Position auf dem Canvas
                frameWidth, frameHeight);                           // Größe auf dem Canvas

            if (this.showSpriteSheetRectangle) {
                ctx.strokeStyle = "orange";
                ctx.strokeRect(0, 0, frameWidth, frameHeight);
            }

            ctx.restore();
        }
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
class SpriteSheetEntity extends MovableObject {
    ATTACK_COOLDOWN_MILLISECONDS_RANGE;

    animationPool = [];
    currentAnimation;
    currentDirection = DIRECTIONS.RIGHT;

    name;
    height;
    width;
    stats;

    hitbox = new Hitbox();
    attackCooldownRemaining = 0;
    currentAttackHandled = false;

    isJumping = false;
    useRunSpeedForJumping = false;
    currentJumpSpeedInPixelsPerSecond;

    droppableItems = [];

    showDebugBoxes = false;

    constructor(name, positionX, positionY, height, width, stats) {
        super(positionX, positionY);

        this.name = name;
        this.height = height;
        this.width = width;
        this.stats = stats;
    }

    walkLeft(elapsedMilliseconds) {
        this.setNewAnimation(ANIMATION_TYPES.WALK);
        this.currentDirection = DIRECTIONS.LEFT;
        super.moveLeft(this.calcaulateDistanceInPixels(this.stats.walkSpeedInPixelsPerSecond, elapsedMilliseconds));
    }

    walkRight(elapsedMilliseconds) {
        this.setNewAnimation(ANIMATION_TYPES.WALK);
        this.currentDirection = DIRECTIONS.RIGHT;
        super.moveRight(this.calcaulateDistanceInPixels(this.stats.walkSpeedInPixelsPerSecond, elapsedMilliseconds));
    }

    runLeft(elapsedMilliseconds) {
        this.setNewAnimation(ANIMATION_TYPES.RUN);
        this.currentDirection = DIRECTIONS.LEFT;
        super.moveLeft(this.calcaulateDistanceInPixels(this.stats.runSpeedInPixelsPerSecond, elapsedMilliseconds));
    }

    runRight(elapsedMilliseconds) {
        this.setNewAnimation(ANIMATION_TYPES.RUN);
        this.currentDirection = DIRECTIONS.RIGHT;
        super.moveRight(this.calcaulateDistanceInPixels(this.stats.runSpeedInPixelsPerSecond, elapsedMilliseconds));
    }

    idle() {
        this.setNewAnimation(ANIMATION_TYPES.IDLE);
    }

    jump(elapsedMilliseconds, isRunning, groundLinePositionY, acceleration) {
        if (!this.isJumping) {
            this.isJumping = true;
            this.useRunSpeedForJumping = isRunning;
            this.hasReachedJumpMaxHeight = false;
            this.currentJumpSpeedInPixelsPerSecond = this.stats.jumpSpeedInPixelsPerSecond;
            this.setNewAnimation(ANIMATION_TYPES.JUMP);
        }

        super.moveUp(this.calcaulateDistanceInPixels(this.currentJumpSpeedInPixelsPerSecond, elapsedMilliseconds));
        this.currentJumpSpeedInPixelsPerSecond -= this.calcaulateDistanceInPixels(acceleration, elapsedMilliseconds);

        if (this.currentDirection == DIRECTIONS.RIGHT) {
            super.moveRight(this.calcaulateDistanceInPixels(this.useRunSpeedForJumping ? this.stats.runSpeedInPixelsPerSecond : this.stats.walkSpeedInPixelsPerSecond, elapsedMilliseconds));
        }
        else {
            super.moveLeft(this.calcaulateDistanceInPixels(this.useRunSpeedForJumping ? this.stats.runSpeedInPixelsPerSecond : this.stats.walkSpeedInPixelsPerSecond, elapsedMilliseconds));
        }

        if (this.positionY >= groundLinePositionY) {
            this.positionY = groundLinePositionY;
            this.isJumping = false;
        }
    }

    meleeAttack() {
        this.setNewAnimation(ANIMATION_TYPES.ATTACK);
        this.attackCooldownRemaining = this.calculateAttackCooldown();
    }

    runMeleeAttack() {
        this.setNewAnimation(ANIMATION_TYPES.RUN_ATTACK);
        this.attackCooldownRemaining = this.calculateAttackCooldown();
    }

    block() {
        this.setNewAnimation(ANIMATION_TYPES.BLOCK);
    }

    defended() {
        this.setNewAnimation(ANIMATION_TYPES.DEFENDED);
    }

    repelled() {
        this.setNewAnimation(ANIMATION_TYPES.REPELLED);
    }

    rangedAttack() {
        this.setNewAnimation(ANIMATION_TYPES.RANGED_ATTACK);
        this.attackCooldownRemaining = this.calculateAttackCooldown();
    }

    takeDamage(damageValue = 0) {
        if (damageValue > this.stats.defense) {
            const damageToTake = damageValue - this.stats.defense;
            this.stats.currentHealth -= damageToTake;

            if (this.checkIsDead()) {
                this.die();
            } else {
                this.setNewAnimation(ANIMATION_TYPES.HURT);
                console.log(`${this.name} took ${damageToTake} damage.`);
            }
        }
    }

    die() {
        this.stats.currentHealth = 0;
        this.setNewAnimation(ANIMATION_TYPES.DEAD);
        console.log(`${this.name} has died.`);
    }

    setNewAnimation(newAnimationType) {
        const newAnimation = this.getAnimationFromPool(newAnimationType);

        if (this.currentAnimation == null) {
            this.currentAnimation = newAnimation;
            this.currentAnimation.start();
        } else if (newAnimationType == ANIMATION_TYPES.HURT && this.currentAnimation.type != ANIMATION_TYPES.JUMP ||
            newAnimationType == ANIMATION_TYPES.JUMP) {
            this.currentAnimation.stop();
            this.currentAnimation = newAnimation;
            this.currentAnimation.start();
        } else if (this.checkIsAttacking() && newAnimationType == ANIMATION_TYPES.REPELLED) {
            this.currentAnimation.stop();
            this.currentAttackHandled = false;
            this.currentAnimation = newAnimation;
            this.currentAnimation.start();
        } else if (this.checkBlocks() && newAnimationType == ANIMATION_TYPES.DEFENDED) {
            this.currentAnimation.stop();
            this.currentAnimation = newAnimation;
            this.currentAnimation.start();
        }
        else if (newAnimationType === ANIMATION_TYPES.DEAD ||
            this.currentAnimation.hasFinished ||
            this.currentAnimation.loop && newAnimation.type != this.currentAnimation.type) {

            this.currentAnimation.stop();

            if (newAnimation.type == ANIMATION_TYPES.ATTACK ||
                newAnimation.type == ANIMATION_TYPES.RUN_ATTACK) {
                this.currentAttackHandled = false;
            }

            this.currentAnimation = newAnimation;
            this.currentAnimation.start();
        }
    }

    update(elapsedMilliseconds) {
        if (this.currentAnimation != null) {
            this.currentAnimation.update(elapsedMilliseconds);
        }

        this.calculateHitbox();

        if (this.attackCooldownRemaining > 0) {
            this.attackCooldownRemaining -= elapsedMilliseconds;
        }
    }

    calculateAttackCooldown() {
        if (this.ATTACK_COOLDOWN_MILLISECONDS_RANGE.from == this.ATTACK_COOLDOWN_MILLISECONDS_RANGE.to) {
            return this.ATTACK_COOLDOWN_MILLISECONDS_RANGE.from;
        } else {
            return Math.floor(Math.random() * this.ATTACK_COOLDOWN_MILLISECONDS_RANGE.to) + this.ATTACK_COOLDOWN_MILLISECONDS_RANGE.from;
        }
    }

    calculateHitbox() {
        if (this.currentAnimation == null) {
            return;
        }

        const frameHeight = this.currentAnimation.getFrameHeight();

        this.hitbox.upperLeftPoint = new Point(this.positionX - (this.width / 2), this.positionY + frameHeight - this.height);
        this.hitbox.upperRightPoint = new Point(this.positionX + (this.width / 2), this.positionY + frameHeight - this.height);
        this.hitbox.bottomLeftPoint = new Point(this.positionX - (this.width / 2), this.positionY + frameHeight);
        this.hitbox.bottomRightPoint = new Point(this.positionX + (this.width / 2), this.positionY + frameHeight);
    }

    draw(ctx) {
        if (this.currentAnimation != null) {
            const frameWidth = this.currentAnimation.getFrameWidth();
            const frameHeight = this.currentAnimation.getFrameHeight();

            ctx.save();
            ctx.translate(Math.round(this.positionX), Math.round(this.positionY));
            ctx.scale(this.currentDirection, 1);
            this.drawSpriteSheetImage(ctx, frameWidth, frameHeight);

            if (this.showDebugBoxes) {
                ctx.strokeStyle = "orange";
                ctx.strokeRect(0, 0, frameWidth, frameHeight);
            }
            ctx.restore();

            if (this.showDebugBoxes) {
                this.drawDebugBoxes(ctx);
            }
        }
    }

    drawSpriteSheetImage(ctx, frameWidth, frameHeight) {
        ctx.drawImage(
            this.currentAnimation.spriteSheet,
            this.currentAnimation.calculateCurrentFrameX(), 0,
            frameWidth, frameHeight,
            -this.currentAnimation.anchorX, 0,
            frameWidth, frameHeight);
    }

    drawDebugBoxes(ctx) {
        ctx.strokeStyle = "green";
        if (this.currentDirection == DIRECTIONS.LEFT) {
            ctx.strokeRect(this.hitbox.upperLeftPoint.x - this.stats.meleeAttackRange,
                this.hitbox.upperLeftPoint.y,
                this.width + this.stats.meleeAttackRange, this.height);
        } else {
            ctx.strokeRect(this.hitbox.upperLeftPoint.x,
                this.hitbox.upperLeftPoint.y,
                this.width + this.stats.meleeAttackRange, this.height);
        }

        ctx.strokeStyle = "red";
        ctx.strokeRect(this.hitbox.upperLeftPoint.x, this.hitbox.upperLeftPoint.y,
            this.width, this.height);
    }

    collidesWith(hitbox) {
        return this.hitbox.bottomLeftPoint.x < hitbox.bottomRightPoint.x &&
            this.hitbox.bottomRightPoint.x > hitbox.bottomLeftPoint.x &&
            this.hitbox.upperLeftPoint.y < hitbox.bottomLeftPoint.y &&
            this.hitbox.bottomLeftPoint.y > hitbox.upperLeftPoint.y;
    }

    checkCanMove() {
        if (this.currentAnimation != null) {
            return !this.checkIsDead() &&
                this.currentAnimation.type != ANIMATION_TYPES.HURT &&
                this.currentAnimation.type != ANIMATION_TYPES.JUMP &&
                this.currentAnimation.type != ANIMATION_TYPES.ATTACK &&
                this.currentAnimation.type != ANIMATION_TYPES.BLOCK &&
                this.currentAnimation.type != ANIMATION_TYPES.HURT;
        }
        return true;
    }

    checkCanTakeDamage() {
        if (this.currentAnimation != null) {
            return !this.checkIsDead() &&
                this.currentAnimation.type != ANIMATION_TYPES.HURT &&
                this.currentAnimation.type != ANIMATION_TYPES.DEAD;
        }
        return false;
    }

    checkCanAttack() {
        if (this.checkHasAttackCooldown()) {
            return false;
        }
        if (this.currentAnimation == null) {
            return false;
        }
        return !this.checkIsDead() &&
            (this.currentAnimation.type == ANIMATION_TYPES.IDLE ||
                this.currentAnimation.type == ANIMATION_TYPES.WALK ||
                this.currentAnimation.type == ANIMATION_TYPES.RUN);
    }

    checkHasAttackCooldown() {
        return this.attackCooldownRemaining > 0;
    }

    checkCanCountAttack() {
        return this.checkIsAttacking() &&
            this.currentAnimation.checkIsInHitFrames() &&
            !this.currentAttackHandled;
    }

    checkIsAttacking() {
        return this.currentAnimation?.type == ANIMATION_TYPES.ATTACK || this.currentAnimation?.type == ANIMATION_TYPES.RUN_ATTACK || this.currentAnimation?.type == ANIMATION_TYPES.SHOOT;
    }

    checkMeleeAttackHits(opponent) {
        if (this.currentAnimation?.type == ANIMATION_TYPES.ATTACK ||
            this.currentAnimation?.type == ANIMATION_TYPES.RUN_ATTACK) {
            const opponentIsAbove = this.hitbox.upperRightPoint.y > opponent.hitbox.bottomRightPoint.y;
            let meleeAttackPositionX;

            if (this.currentDirection == DIRECTIONS.LEFT) {
                meleeAttackPositionX = this.hitbox.bottomLeftPoint.x - this.stats.meleeAttackRange;
            } else {
                meleeAttackPositionX = this.hitbox.bottomRightPoint.x + this.stats.meleeAttackRange;
            }

            if (opponent.positionX < this.positionX) {
                return meleeAttackPositionX < opponent.hitbox.bottomRightPoint.x && !opponentIsAbove;
            } else {
                return meleeAttackPositionX > opponent.hitbox.bottomLeftPoint.x && !opponentIsAbove;
            }
        }
        return false;
    }

    checkBlocks() {
        return this.currentAnimation?.type == ANIMATION_TYPES.BLOCK;
    }

    checkIsDead() {
        return this.stats.currentHealth <= 0;
    }

    getAnimationFromPool(animationType) {
        return this.animationPool.find(a => a.type == animationType);
    }

    getDirectionToEntity(entity) {
        if (entity.positionX <= this.positionX) {
            return DIRECTIONS.LEFT;
        } else {
            return DIRECTIONS.RIGHT;
        }
    }

    toggleDebugBoxes() {
        this.showDebugBoxes = !this.showDebugBoxes;
    }
}
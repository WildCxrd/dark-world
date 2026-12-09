class SpriteSheetEntity extends MovableObject {
    ATTACK_COOLDOWN_MILLISECONDS;

    animationPool = [];
    currentAnimation;
    currentDirection = DIRECTIONS.RIGHT;

    name;
    height;
    width;
    walkSpeed;
    runSpeed;
    stats;

    hitbox;

    showSpriteSheetRectangle = true;

    attackCooldownTimeout;

    constructor(name, positionX, positionY, height, width, walkSpeed, runSpeed, stats) {
        super(positionX, positionY);

        this.name = name;
        this.height = height;
        this.width = width;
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

    meleeAttack() {
        this.setNewAnimation(ANIMATION_TYPES.ATTACK);
        this.runAttackCooldown();
    }

    runMeleeAttack() {
        this.setNewAnimation(ANIMATION_TYPES.RUN_ATTACK);
        this.runAttackCooldown();
    }

    runAttackCooldown() {
        this.attackCooldownTimeout = setTimeout(() => {
            clearTimeout(this.attackCooldownTimeout);
            this.attackCooldownTimeout = null;
        }, this.ATTACK_COOLDOWN_MILLISECONDS);
    }

    takeDamage(damageValue = 0) {
        if (damageValue > this.stats.defense) {
            const damageToTake = damageValue - this.stats.defense;
            this.stats.currentHealth -= damageToTake;

            if (this.checkHasNoCurrentHealth()) {
                this.die();
            } else {
                this.setNewAnimation(ANIMATION_TYPES.HURT);
                console.log(`${this.name} took ${damageToTake} damage.`);
            }
        }
        else {
            this.setNewAnimation(ANIMATION_TYPES.BLOCK);
            console.log(`${this.name} blocked.`);
        }
    }

    die() {
        if (this.stats.currentHealth > 0) {
            this.stats.currentHealth = 0;
        }

        this.setNewAnimation(ANIMATION_TYPES.DEAD);
        console.log(`${this.name} has died.`);
    }

    setNewAnimation(newAnimationType) {
        const newAnimation = this.getAnimationFromPool(newAnimationType);

        if (newAnimationType === ANIMATION_TYPES.DEAD) {
            this.currentAnimation.stop();
            this.currentAnimation = newAnimation;
            this.currentAnimation.start();
        } else {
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
    }

    draw(ctx) {
        if (this.currentAnimation != null) {
            // if (!this.checkHasNoCurrentHealth() && !this.currentAnimation.loop && this.currentAnimation.hasFinished && this.currentAnimation.type != ANIMATION_TYPES.IDLE) {
            //     this.idle();
            // }

            const frameWidth = this.currentAnimation.getFrameWidth();
            const frameHeight = this.currentAnimation.getFrameHeight();

            this.calculateHitbox(ctx, this.width, this.height, frameHeight);

            ctx.save();
            ctx.translate(this.positionX, this.positionY);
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
        this.hitbox = new Hitbox();
        this.hitbox.upperLeftPoint = new Point(this.positionX - (width / 2), this.positionY + frameHeight - height);
        this.hitbox.upperRightPoint = new Point(this.positionX + (width / 2), this.positionY + frameHeight - height);
        this.hitbox.bottomLeftPoint = new Point(this.positionX - (width / 2), this.positionY + frameHeight);
        this.hitbox.bottomRightPoint = new Point(this.positionX + (width / 2), this.positionY + frameHeight);

        if (this.showSpriteSheetRectangle) {
            ctx.strokeStyle = "red"; // body hitbox
            ctx.strokeRect(this.hitbox.upperLeftPoint.x,
                this.hitbox.upperLeftPoint.y,
                width,
                height);

            ctx.strokeStyle = "green"; // attack range box
            if (this.currentDirection == DIRECTIONS.LEFT) {
                ctx.strokeRect(this.hitbox.upperLeftPoint.x - this.stats.MELEE_ATTACK_RANGE,
                    this.hitbox.upperLeftPoint.y,
                    width + this.stats.MELEE_ATTACK_RANGE,
                    height);
            } else {
                ctx.strokeRect(this.hitbox.upperLeftPoint.x,
                    this.hitbox.upperLeftPoint.y,
                    width + this.stats.MELEE_ATTACK_RANGE,
                    height);
            }
        }
    }

    collidesWith(entity) {
        return this.positionX + this.width > entity.positionX &&
            this.positionY + this.height > entity.positionY &&
            this.positionX < entity.positionX &&
            this.positionY < entity.positionY + entity.height;
    }

    checkHasAttackCooldown() {
        return this.attackCooldownTimeout != null;
    }

    checkCanTakeDamage() {
        if (this.currentAnimation != null) {
            return !this.checkHasNoCurrentHealth() &&
                this.currentAnimation.type != ANIMATION_TYPES.BLOCK &&
                this.currentAnimation.type != ANIMATION_TYPES.HURT &&
                this.currentAnimation.type != ANIMATION_TYPES.DEAD;
        } else {
            return null;
        }
    }

    checkCanAttack() {
        if (this.checkHasAttackCooldown()) {
            return false;
        }

        if (this.currentAnimation != null) {
            return !this.checkHasNoCurrentHealth() &&
                this.currentAnimation.type == ANIMATION_TYPES.IDLE ||
                this.currentAnimation.type == ANIMATION_TYPES.WALK ||
                this.currentAnimation.type == ANIMATION_TYPES.RUN;
        } else {
            return null;
        }
    }

    // checkCanMove() {
    //     if (this.currentAnimation != null) {
    //         return !this.checkHasNoCurrentHealth() &&
    //             this.currentAnimation.type != ANIMATION_TYPES.BLOCK &&
    //             this.currentAnimation.type != ANIMATION_TYPES.ATTACK &&
    //             this.currentAnimation.type != ANIMATION_TYPES.DEAD;
    //     } else {
    //         return null;
    //     }
    // }

    checkIsAttacking() {
        return this.currentAnimation?.type == ANIMATION_TYPES.ATTACK || this.currentAnimation?.type == ANIMATION_TYPES.RUN_ATTACK;
    }

    checkMeleeAttackHits(entity) {
        if (this.currentAnimation?.type == ANIMATION_TYPES.ATTACK || this.currentAnimation?.type == ANIMATION_TYPES.RUN_ATTACK) {
            let meleeAttackPositionX;

            if (this.currentDirection == DIRECTIONS.LEFT) {
                meleeAttackPositionX = this.hitbox.bottomLeftPoint.x - this.stats.MELEE_ATTACK_RANGE;
            } else {
                meleeAttackPositionX = this.hitbox.bottomRightPoint.x + this.stats.MELEE_ATTACK_RANGE;
            }

            return meleeAttackPositionX >= entity.hitbox.bottomLeftPoint.x &&
                meleeAttackPositionX <= entity.hitbox.bottomRightPoint.x;
        }
    }

    getAnimationFromPool(animationType) {
        return this.animationPool.find(a => a.type == animationType);
    }

    toggleSpriteSheetRectangle() {
        this.showSpriteSheetRectangle = !this.showSpriteSheetRectangle;
    }
}
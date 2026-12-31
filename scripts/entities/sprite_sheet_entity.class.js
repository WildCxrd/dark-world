/**
 * @fileoverview Defines animated sprite-sheet entities with movement, jumping, attacks, damage, hitbox, animation, cooldown, and debug behavior.
 */

/**
 * Animated sprite-sheet entity with movement, jumping, combat, damage, hitbox, cooldown, and debug behavior.
 */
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

    /**
     * Stores name, dimensions, and stats after initializing the movable base position.
     * @param {string} name - Entity display name.
     * @param {number} positionX - Initial horizontal world coordinate.
     * @param {number} positionY - Initial vertical world coordinate.
     * @param {number} height - Display height in pixels.
     * @param {number} width - Display width in pixels.
     * @param {Stats} stats - Combat and movement attributes.
     */
    constructor(name, positionX, positionY, height, width, stats) {
        super(positionX, positionY);

        this.name = name;
        this.height = height;
        this.width = width;
        this.stats = stats;
    }

    /**
     * Starts walking animation, faces left, and moves left at walk speed for elapsed time.
     * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
     * @returns {void} No return value.

     */
    walkLeft(elapsedMilliseconds) {
        this.setNewAnimation(ANIMATION_TYPES.WALK);
        this.currentDirection = DIRECTIONS.LEFT;
        super.moveLeft(this.calcaulateDistanceInPixels(this.stats.walkSpeedInPixelsPerSecond, elapsedMilliseconds));
    }

    /**
     * Starts walking animation, faces right, and moves right at walk speed for elapsed time.
     * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
     * @returns {void} No return value.
     */
    walkRight(elapsedMilliseconds) {
        this.setNewAnimation(ANIMATION_TYPES.WALK);
        this.currentDirection = DIRECTIONS.RIGHT;
        super.moveRight(this.calcaulateDistanceInPixels(this.stats.walkSpeedInPixelsPerSecond, elapsedMilliseconds));
    }

    /**
     * Starts running animation, faces left, and moves left at run speed for elapsed time.
     * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
     * @returns {void} No return value.
     */
    runLeft(elapsedMilliseconds) {
        this.setNewAnimation(ANIMATION_TYPES.RUN);
        this.currentDirection = DIRECTIONS.LEFT;
        super.moveLeft(this.calcaulateDistanceInPixels(this.stats.runSpeedInPixelsPerSecond, elapsedMilliseconds));
    }

    /**
     * Starts running animation, faces right, and moves right at run speed for elapsed time.
     * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
     * @returns {void} No return value.
     */
    runRight(elapsedMilliseconds) {
        this.setNewAnimation(ANIMATION_TYPES.RUN);
        this.currentDirection = DIRECTIONS.RIGHT;
        super.moveRight(this.calcaulateDistanceInPixels(this.stats.runSpeedInPixelsPerSecond, elapsedMilliseconds));
    }

    /**
     * Switches to idle animation.
     * @returns {void} No return value.
     */
    idle() {
        this.setNewAnimation(ANIMATION_TYPES.IDLE);
    }

    /**
     * Starts or continues a jump, applies vertical acceleration and horizontal speed, and lands at the ground line.
     * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
     * @param {boolean} isRunning - Whether jump movement uses run speed.
     * @param {number} groundLinePositionY - Y coordinate where landing occurs.
     * @param {number} acceleration - Gravity acceleration in pixels per second squared.
     * @returns {void} No return value.
     */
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

    /**
     * Starts melee attack animation and sets a randomized attack cooldown.
     * @returns {void} No return value.
     */
    meleeAttack() {
        this.setNewAnimation(ANIMATION_TYPES.ATTACK);
        this.attackCooldownRemaining = this.calculateAttackCooldown();
    }

    /**
     * Starts running melee attack animation and sets a randomized attack cooldown.
     * @returns {void} No return value.
     */
    runMeleeAttack() {
        this.setNewAnimation(ANIMATION_TYPES.RUN_ATTACK);
        this.attackCooldownRemaining = this.calculateAttackCooldown();
    }

    /**
     * Starts block animation.
     * @returns {void} No return value.
     */
    block() {
        this.setNewAnimation(ANIMATION_TYPES.BLOCK);
    }

    /**
     * Starts defended animation.
     * @returns {void} No return value.
     */
    defended() {
        this.setNewAnimation(ANIMATION_TYPES.DEFENDED);
    }

    /**
     * Starts repelled animation.
     * @returns {void} No return value.
     */
    repelled() {
        this.setNewAnimation(ANIMATION_TYPES.REPELLED);
    }

    /**
     * Starts ranged attack animation and sets a randomized attack cooldown.
     * @returns {void} No return value.
     */
    rangedAttack() {
        this.setNewAnimation(ANIMATION_TYPES.RANGED_ATTACK);
        this.attackCooldownRemaining = this.calculateAttackCooldown();
    }

    /**
     * If damage exceeds defense, subtracts net damage, then dies or switches to hurt animation.
     * @param {number} damageValue - Incoming damage before defense reduction.
     * @returns {void} No return value.
     */
    takeDamage(damageValue = 0) {
        if (damageValue > this.stats.defense) {
            const damageToTake = damageValue - this.stats.defense;
            this.stats.currentHealth -= damageToTake;

            if (this.checkIsDead()) {
                this.die();
            } else {
                this.setNewAnimation(ANIMATION_TYPES.HURT);
            }
        }
    }

    /**
     * Sets health to zero and starts dead animation.
     * @returns {void} No return value.
     */
    die() {
        this.stats.currentHealth = 0;
        this.setNewAnimation(ANIMATION_TYPES.DEAD);
    }

    /**
     * Selects pooled animation and transitions only when current state permits, resetting attack handling when needed.
     * @param {string} newAnimationType - Animation type to transition to.
     * @returns {void} No return value.
     */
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

    /**
     * Advances current animation, recalculates hitbox, and decrements attack cooldown.
     * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
     * @returns {void} No return value.
     */
    update(elapsedMilliseconds) {
        if (this.currentAnimation != null) {
            this.currentAnimation.update(elapsedMilliseconds);
        }

        this.calculateHitbox();

        if (this.attackCooldownRemaining > 0) {
            this.attackCooldownRemaining -= elapsedMilliseconds;
        }
    }

    /**
     * Returns fixed range value or a random integer from the configured cooldown range.
     * @returns {number} Fixed cooldown in milliseconds, or a random value from the configured inclusive range.
     */
    calculateAttackCooldown() {
        if (this.ATTACK_COOLDOWN_MILLISECONDS_RANGE.from == this.ATTACK_COOLDOWN_MILLISECONDS_RANGE.to) {
            return this.ATTACK_COOLDOWN_MILLISECONDS_RANGE.from;
        } else {
            return Math.floor(Math.random() * this.ATTACK_COOLDOWN_MILLISECONDS_RANGE.to) + this.ATTACK_COOLDOWN_MILLISECONDS_RANGE.from;
        }
    }

    /**
     * Builds hitbox corners from position, current frame height, and configured entity dimensions.
     * @returns {void} No return value.
     */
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

    /**
     * Draws current frame with direction scaling and optional frame/hitbox debug outlines.
     * @param {CanvasRenderingContext2D} ctx - Canvas drawing context for rendering.
     * @returns {void} No return value.
     */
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

    /**
     * Draws the current sprite-sheet frame at the configured anchor and dimensions.
     * @param {CanvasRenderingContext2D} ctx - Canvas drawing context for rendering.
     * @param {number} frameWidth - Current frame width.
     * @param {number} frameHeight - Current frame height.
     * @returns {void} No return value.
     */
    drawSpriteSheetImage(ctx, frameWidth, frameHeight) {
        ctx.drawImage(
            this.currentAnimation.spriteSheet,
            this.currentAnimation.calculateCurrentFrameX(), 0,
            frameWidth, frameHeight,
            -this.currentAnimation.anchorX, 0,
            frameWidth, frameHeight);
    }

    /**
     * Draws green melee range and red entity hitbox outlines.
     * @param {CanvasRenderingContext2D} ctx - Canvas drawing context for rendering.
     * @returns {void} No return value.
     */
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

    /**
     * Returns whether this hitbox overlaps another hitbox on both axes.
     * @param {Hitbox} hitbox - Hitbox to test for overlap.
     * @returns {boolean} True when the queried condition is satisfied; otherwise false.
     */
    collidesWith(hitbox) {
        return this.hitbox.bottomLeftPoint.x < hitbox.bottomRightPoint.x &&
            this.hitbox.bottomRightPoint.x > hitbox.bottomLeftPoint.x &&
            this.hitbox.upperLeftPoint.y < hitbox.bottomLeftPoint.y &&
            this.hitbox.bottomLeftPoint.y > hitbox.upperLeftPoint.y;
    }

    /**
     * Returns whether alive and current animation does not prohibit movement.
     * @returns {boolean} True when the queried condition is satisfied; otherwise false.
     */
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

    /**
     * Returns whether alive and current animation is neither hurt nor dead.
     * @returns {boolean} True when the queried condition is satisfied; otherwise false.
     */
    checkCanTakeDamage() {
        if (this.currentAnimation != null) {
            return !this.checkIsDead() &&
                this.currentAnimation.type != ANIMATION_TYPES.HURT &&
                this.currentAnimation.type != ANIMATION_TYPES.DEAD;
        }
        return false;
    }

    /**
     * Returns whether cooldown is inactive, animation exists, alive, and in idle/walk/run.
     * @returns {boolean} True when the queried condition is satisfied; otherwise false.
     */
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

    /**
     * Returns whether attack cooldown remains above zero.
     * @returns {boolean} True when the queried condition is satisfied; otherwise false.
     */
    checkHasAttackCooldown() {
        return this.attackCooldownRemaining > 0;
    }

    /**
     * Returns whether an active hit frame is attacking and has not yet been handled.
     * @returns {boolean} True when the queried condition is satisfied; otherwise false.
     */
    checkCanCountAttack() {
        return this.checkIsAttacking() &&
            this.currentAnimation.checkIsInHitFrames() &&
            !this.currentAttackHandled;
    }

    /**
     * Returns whether current animation is melee attack, run attack, or shoot.
     * @returns {boolean} True when the queried condition is satisfied; otherwise false.
     */
    checkIsAttacking() {
        return this.currentAnimation?.type == ANIMATION_TYPES.ATTACK || this.currentAnimation?.type == ANIMATION_TYPES.RUN_ATTACK || this.currentAnimation?.type == ANIMATION_TYPES.SHOOT;
    }

    /**
     * Checks active melee animation, opponent vertical placement, and directional range for a hit.
     * @param {SpriteSheetEntity} opponent - Opponent entity to test for melee contact.
     * @returns {boolean} True when the queried condition is satisfied; otherwise false.
     */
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

    /**
     * Returns whether current animation is block or defended.
     * @returns {boolean} True when the queried condition is satisfied; otherwise false.
     */
    checkBlocks() {
        return this.currentAnimation?.type == ANIMATION_TYPES.BLOCK || this.currentAnimation?.type == ANIMATION_TYPES.DEFENDED;
    }

    /**
     * Returns whether current health is zero or below.
     * @returns {boolean} True when the queried condition is satisfied; otherwise false.
     */
    checkIsDead() {
        return this.stats.currentHealth <= 0;
    }

    /**
     * Returns the first pooled animation matching the supplied type.
     * @param {string} animationType - Animation type to find in the pool.
     * @returns {SpriteSheetAnimation|null} The matching pooled animation, or null when none exists.
     */
    getAnimationFromPool(animationType) {
        return this.animationPool.find(a => a.type == animationType);
    }

    /**
     * Returns left when entity is left of or aligned with this position, otherwise right.
     * @param {SpriteSheetEntity} entity - Entity whose horizontal direction is measured.
     * @returns {string} The horizontal direction constant.
     */
    getDirectionToEntity(entity) {
        if (entity.positionX <= this.positionX) {
            return DIRECTIONS.LEFT;
        } else {
            return DIRECTIONS.RIGHT;
        }
    }

    /**
     * Inverts sprite debug-box visibility.
     * @returns {void} No return value.
     */
    toggleDebugBoxes() {
        this.showDebugBoxes = !this.showDebugBoxes;
    }
}

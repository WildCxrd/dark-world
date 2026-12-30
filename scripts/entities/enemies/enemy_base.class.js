/**
 * @fileoverview Defines common enemy targeting, aggro, melee pursuit, health-bar, and status behavior for mobile enemies.
 */

/**
 * Enemy base with target tracking, aggro, melee pursuit, and a health bar.
 */

class EnemyBase extends SpriteSheetEntity {
    targetEntity;
    healthBar;
    healthBarYOffset = 10;
    aggroRange = 100;

        /**
         * Creates enemy stats and animations, stores its target, builds a health bar, and faces left.
         * @param {string} name - Entity display name.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         * @param {number} height - Display height in pixels.
         * @param {number} width - Display width in pixels.
         * @param {Stats} stats - Combat and movement attributes.
         * @param {SpriteSheetEntity} targetEntity - Entity this enemy targets.
         */
        constructor(name, positionX, positionY, height, width, stats, targetEntity) {
        super(name, positionX, positionY, height, width, stats);

        this.targetEntity = targetEntity;
        this.healthBar = new StatusBar(this.stats.maxHealth, 6, 20, this.positionX, this.positionY, "darkRed");
        this.healthBar.fontSize = 5;

        this.currentDirection = DIRECTIONS.LEFT;
    }

        /**
         * Updates animation and hitbox, then moves the health bar above the entity and reflects current health.
         * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
         * @returns {void} No return value.
         */
        update(elapsedMilliseconds) {
        super.update(elapsedMilliseconds);

        if (this.healthBar != null) {
            const hitBoxUpperMiddle = (this.hitbox.upperRightPoint.x - this.hitbox.upperLeftPoint.x) / 2;
            this.healthBar.currentValue = this.stats.currentHealth;
            this.healthBar.positionX = this.hitbox.upperLeftPoint.x + hitBoxUpperMiddle - this.healthBar.width / 2;
            this.healthBar.positionY = this.hitbox.upperLeftPoint.y - this.healthBar.height - this.healthBarYOffset;
        }
    }

        /**
         * Clears and removes the health bar after death, otherwise draws the current health bar.
         * @param {CanvasRenderingContext2D} context - Canvas drawing context for HUD/status rendering.
         * @returns {void} No return value.
         */
        drawStatus(context) {
        if (this.checkIsDead() && this.healthBar != null) {
            context.clearRect(this.healthBar.positionX, this.healthBar.positionY, this.healthBar.width, this.healthBar.height);
            this.healthBar = null;
        }
        else if (this.healthBar != null) {
            this.healthBar.draw(context);
        }
    }

        /**
         * If alive and in aggro, attacks a nearby live target or walks toward it; otherwise idles.
         * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
         * @returns {void} No return value.
         */
        executeMobileMeleeBehaviour(elapsedMilliseconds) {
        if (!this.checkIsDead()) {
            if (this.checkTargetIsWithinAggroRange()) {
                if (this.checkTargetIsWithinMeleeAttackRange()) {
                    if (!this.targetEntity.checkIsDead() && this.checkCanAttack()) {
                        this.meleeAttack();
                    }
                    else {
                        this.idle();
                    }
                }
                else if (this.checkCanMove()) {
                    const directionToTarget = this.getDirectionToTarget();
                    if (directionToTarget == DIRECTIONS.LEFT) {
                        this.walkLeft(elapsedMilliseconds);
                    } else {
                        this.walkRight(elapsedMilliseconds);
                    }
                }
                else {
                    this.idle();
                }
            }
            else {
                this.idle();
            }
        }
    }

        /**
         * Returns the horizontal direction from the enemy to its target.
         * @returns {string} The horizontal direction constant.
         */
        getDirectionToTarget() {
        return super.getDirectionToEntity(this.targetEntity);
    }

        /**
         * Checks whether the target lies within the enemy?s directional aggro distance.
         * @returns {boolean} True when the queried condition is satisfied; otherwise false.
         */
        checkTargetIsWithinAggroRange() {
        if (this.hitbox != null && this.targetEntity.hitbox != null) {
            if (this.getDirectionToTarget() == DIRECTIONS.LEFT) {
                return this.targetEntity.hitbox.bottomRightPoint.x + this.aggroRange > this.hitbox.bottomLeftPoint.x;
            }
            else {
                return this.targetEntity.hitbox.bottomLeftPoint.x - this.aggroRange < this.hitbox.bottomRightPoint.x;
            }
        }
        else {
            return false;
        }
    }

        /**
         * Requires facing the target and checks whether it lies within melee range.
         * @returns {boolean} True when the queried condition is satisfied; otherwise false.
         */
        checkTargetIsWithinMeleeAttackRange() {
        const directionToTarget = this.getDirectionToTarget();
        if (this.currentDirection != directionToTarget) {
            return false;
        }

        if (this.hitbox != null && this.targetEntity.hitbox != null) {
            if (directionToTarget == DIRECTIONS.LEFT) {
                return this.hitbox.bottomLeftPoint.x - this.stats.meleeAttackRange <= this.targetEntity.hitbox.bottomRightPoint.x;
            }
            else {
                return this.hitbox.bottomRightPoint.x + this.stats.meleeAttackRange >= this.targetEntity.hitbox.bottomLeftPoint.x;
            }
        }
        else {
            return false;
        }
    }
}

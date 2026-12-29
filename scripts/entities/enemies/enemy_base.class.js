class EnemyBase extends SpriteSheetEntity {
    targetEntity;
    healthBar;
    healthBarYOffset = 10;
    aggroRange = 100;

    constructor(name, positionX, positionY, height, width, stats, targetEntity) {
        super(name, positionX, positionY, height, width, stats);

        this.targetEntity = targetEntity;
        this.healthBar = new StatusBar(this.stats.maxHealth, 6, 20, this.positionX, this.positionY, "darkRed");
        this.healthBar.fontSize = 5;

        this.currentDirection = DIRECTIONS.LEFT;
    }

    update(elapsedMilliseconds) {
        super.update(elapsedMilliseconds);

        if (this.healthBar != null) {
            const hitBoxUpperMiddle = (this.hitbox.upperRightPoint.x - this.hitbox.upperLeftPoint.x) / 2;
            this.healthBar.currentValue = this.stats.currentHealth;
            this.healthBar.positionX = this.hitbox.upperLeftPoint.x + hitBoxUpperMiddle - this.healthBar.width / 2;
            this.healthBar.positionY = this.hitbox.upperLeftPoint.y - this.healthBar.height - this.healthBarYOffset;
        }
    }

    drawStatus(context) {
        if (this.checkIsDead() && this.healthBar != null) {
            context.clearRect(this.healthBar.positionX, this.healthBar.positionY, this.healthBar.width, this.healthBar.height);
            this.healthBar = null;
        }
        else if (this.healthBar != null) {
            this.healthBar.draw(context);
        }
    }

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

    getDirectionToTarget() {
        return super.getDirectionToEntity(this.targetEntity);
    }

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
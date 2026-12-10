class Enemy extends SpriteSheetEntity {
    targetEntity;

    constructor(name, positionX, positionY, height, width, stats, targetEntity) {
        super(name, positionX, positionY, height, width, stats);

        this.targetEntity = targetEntity;
    }

    checkTargetEntityIsLeftFromMeleeAttackRange() {
        if (this.hitbox != null && this.targetEntity.hitbox != null) {
            return this.hitbox.bottomLeftPoint.x - this.stats.meleeAttackRange > this.targetEntity.hitbox.bottomRightPoint.x;
        }
        else {
            return false;
        }
    }

    checkTargetEntityIsRightFromMeleeAttackRange() {
        if (this.hitbox != null && this.targetEntity.hitbox != null) {
            return this.hitbox.bottomRightPoint.x + this.stats.meleeAttackRange < this.targetEntity.hitbox.bottomLeftPoint.x;
        }
        else {
            return false;
        }
    }
}
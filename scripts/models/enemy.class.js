class Enemy extends SpriteSheetEntity {
    targetEntity;
    healthBar;
    healthBarYOffset = 10;

    constructor(name, positionX, positionY, height, width, stats, targetEntity) {
        super(name, positionX, positionY, height, width, stats);

        this.targetEntity = targetEntity;
        this.healthBar = new StatusBar(this.stats.maxHealth, 5, 20, 10, 15, "darkRed");
        this.healthBar.fontSize = 5;
    }

    update(elapsedMilliseconds) {
        super.update(elapsedMilliseconds);

        const hitBoxUpperMiddle = (this.hitbox.upperRightPoint.x - this.hitbox.upperLeftPoint.x) / 2;
        this.healthBar.currentValue = this.stats.currentHealth;
        this.healthBar.positionX = this.hitbox.upperLeftPoint.x + hitBoxUpperMiddle - this.healthBar.width / 2;
        this.healthBar.positionY = this.hitbox.upperLeftPoint.y - this.healthBar.height - this.healthBarYOffset;
    }

    drawStatus(context) {

        this.healthBar.draw(context);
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
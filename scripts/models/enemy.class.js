class Enemy extends SpriteSheetEntity {
    character;

    constructor(name, positionX, positionY, height, width, character, stats, walkSpeedInPixelsPerSecond, runSpeedInPixelsPerSecond = walkSpeedInPixelsPerSecond * 2) {
        super(name, positionX, positionY, height, width, walkSpeedInPixelsPerSecond, runSpeedInPixelsPerSecond, stats);

        this.character = character;
    }

    checkPlayerCharacterIsLeftFromMeleeAttackRange() {
        if (this.hitbox != null && this.character.hitbox != null) {
            return this.hitbox.bottomLeftPoint.x - this.stats.MELEE_ATTACK_RANGE > this.character.hitbox.bottomRightPoint.x;
        }
        else {
            return false;
        }
    }

    checkPlayerCharacterIsRightFromMeleeAttackRange() {
        if (this.hitbox != null && this.character.hitbox != null) {
            return this.hitbox.bottomRightPoint.x + this.stats.MELEE_ATTACK_RANGE < this.character.hitbox.bottomLeftPoint.x;
        }
        else {
            return false;
        }
    }
}
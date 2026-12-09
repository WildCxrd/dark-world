class Enemy extends SpriteSheetEntity {
    character;
    updateInterval = setInterval(() => { this.update(); }, 50);

    constructor(name, positionX, positionY, height, width, character, stats, walkSpeed = 1, runSpeed = walkSpeed * 2) {
        super(name, positionX, positionY, height, width, walkSpeed, runSpeed, stats);

        this.character = character;
    }

    checkPlayerCharacterisLeftFromMeleeAttackRange() {
        if (this.hitbox != null && this.character.hitbox != null) {
            return this.hitbox.bottomLeftPoint.x - this.stats.MELEE_ATTACK_RANGE > this.character.hitbox.bottomRightPoint.x;
        }
        else {
            return false;
        }
    }

    checkPlayerCharacterisRightFromMeleeAttackRange() {
        if (this.hitbox != null && this.character.hitbox != null) {
            return this.hitbox.bottomRightPoint.x + this.stats.MELEE_ATTACK_RANGE < this.character.hitbox.bottomLeftPoint.x;
        }
        else {
            return false;
        }
    }
}
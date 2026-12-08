class Enemy extends SpriteSheetEntity {
    character;
    updateInterval = setInterval(() => { this.update(); }, 50);

    constructor(positionX, positionY, entityHeight, entityWidth, character, stats, walkSpeed = 1, runSpeed = walkSpeed * 2) {
        super(positionX, positionY, entityHeight, entityWidth, walkSpeed, runSpeed, stats);

        this.character = character;
    }

    update() {
        if (!this.checkHasNoCurrentHealth()) { // Can't move/update animation while being hurt or dead
            this.moveIntoAttackRange();
        }
    }

    moveIntoAttackRange() {
        if (this.positionX > this.character.positionX + this.stats.ATTACK_RANGE) {
            this.walkLeft();
        } else if (this.positionX < this.character.positionX - this.stats.ATTACK_RANGE) {
            this.walkRight();
        }
        else {
            this.idle();
        }
    }
}
class Enemy extends SpriteSheetEntity {
    character;
    updateInterval = setInterval(() => { this.update(); }, 50);

    constructor(positionX, positionY, anchorX, character, stats, walkSpeed = 1, runSpeed = walkSpeed * 2) {
        super(positionX, positionY, anchorX, walkSpeed, runSpeed, stats);

        this.character = character;
    }

    update() {
        if (this.currentAnimationType != this.animationTypes.HURT &&
            !this.checkHasNoCurrentHealth()) { // Can't move/update animation while being hurt or dead
            this.moveIntoAttackRange();
        }
    }

    moveIntoAttackRange() {
        if (this.positionX > this.character.positionX + this.stats.ATTACK_RANGE) {
            this.walkLeft();
        } else if (this.positionX < this.character.positionX - this.stats.ATTACK_RANGE) {
            this.walkRight();
        }
        else if (this.currentAnimationType != this.animationTypes.IDLE) {
            this.stop();
        }
    }
}
class Enemy extends SpriteSheetEntity {
    character;
    updateInterval = setInterval(() => { this.update(); }, 50);

    constructor(positionX, positionY, anchorX, character, walkSpeed = 1, runSpeed = walkSpeed * 2) {
        super(positionX, positionY, anchorX, walkSpeed, runSpeed);

        this.character = character;
    }

    update() {
        this.moveIntoAttackRange();
    }

    moveIntoAttackRange() {
        if (this.positionX > this.character.positionX + this.ATTACK_RANGE) {
            this.walkLeft();
        } else if (this.positionX < this.character.positionX - this.ATTACK_RANGE) {
            this.walkRight();
        }
        else if(this.currentAnimationType != this.animationTypes.IDLE) {
            this.stop();
        }
    }
}
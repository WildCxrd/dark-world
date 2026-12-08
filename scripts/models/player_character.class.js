class PlayerCharacter extends SpriteSheetEntity {
    constructor(positionX, positionY, walkSpeed = 1, runSpeed = walkSpeed * 2) {
        const stats = new Stats(100, 10, 10);
        super(positionX, positionY, 30, walkSpeed, runSpeed, stats);

        this.IDLE_FRAMES_COUNT = 4;
        this.WALK_FRAMES_COUNT = 8;
        this.RUN_FRAMES_COUNT = 7;
        this.ATTACK_FRAMES_COUNT = 5;
        this.HURT_FRAMES_COUNT = 2;
        this.DEAD_FRAMES_COUNT = 6;

        this.idleSpriteSheet.src = "assets/img/character/knight/Idle.png";
        this.walkSpriteSheet.src = "assets/img/character/knight/Walk.png";
        this.runSpriteSheet.src = "assets/img/character/knight/Run.png";
        this.attackSpriteSheet.src = "assets/img/character/knight/Attack 1.png";
        this.hurtSpriteSheet.src = "assets/img/character/knight/Hurt.png";
        this.deadSpriteSheet.src = "assets/img/character/knight/Dead.png";
    }

    draw(ctx, keyboard) {
        this.update(keyboard);
        super.draw(ctx);
    }

    update(keyboard) {
        if (this.currentAnimationType != this.animationTypes.HURT &&
            !this.checkHasNoCurrentHealth()) { // Can't move/update animation while being hurt or dead
            if (keyboard.RIGHT) {
                if (keyboard.SHIFT_LEFT) {
                    this.runRight();
                } else {
                    this.walkRight();
                }
            } else if (keyboard.LEFT) {
                if (keyboard.SHIFT_LEFT) {
                    this.runLeft();
                } else {
                    this.walkLeft();
                }
            }

            if (keyboard.UP) {
                this.jump();
            }

            if (keyboard.SPACE) {
                this.attack();
            }

            if (!keyboard.RIGHT && !keyboard.LEFT &&
                this.currentAnimationType != this.animationTypes.IDLE) {
                this.stop();
            }
        }
    }
}
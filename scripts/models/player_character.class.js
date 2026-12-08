class PlayerCharacter extends SpriteSheetEntity {
    constructor(positionX, positionY, walkSpeed = 1, runSpeed = walkSpeed * 2) {
        const stats = new Stats(100, 10, 10);
        super(positionX, positionY, walkSpeed, runSpeed, stats);

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/character/knight/idle.png", 4, 30),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/character/knight/walk.png", 8, 30),
            new SpriteSheetAnimation(ANIMATION_TYPES.RUN, "assets/img/character/knight/run.png", 7, 30),
            new SpriteSheetAnimation(ANIMATION_TYPES.ATTACK, "assets/img/character/knight/attack_1.png", 5, 30, false),
            new SpriteSheetAnimation(ANIMATION_TYPES.HURT, "assets/img/character/knight/hurt.png", 2, 30, false),
            new SpriteSheetAnimation(ANIMATION_TYPES.DEAD, "assets/img/character/knight/dead.png", 6, 30, false));
    }

    draw(ctx, keyboard) {
        this.update(keyboard);
        super.draw(ctx);
    }

    update(keyboard) {
        if (!this.checkHasNoCurrentHealth()) { // Can't move/update animation while being hurt or dead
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

            if (!keyboard.RIGHT && !keyboard.LEFT) {
                this.idle();
            }
        }
    }
}
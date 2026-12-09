class PlayerCharacter extends SpriteSheetEntity {
    ATTACK_COOLDOWN_MILLISECONDS = 1000;

    constructor(name, positionX, positionY, entityHeight, entityWidth, walkSpeed = 1, runSpeed = walkSpeed * 2) {
        const stats = new Stats(100, 10, 2);
        super(name, positionX, positionY, entityHeight, entityWidth, walkSpeed, runSpeed, stats);

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/character/knight/idle.png", 4, 30, true, 400),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/character/knight/walk.png", 8, 30, true),
            new SpriteSheetAnimation(ANIMATION_TYPES.RUN, "assets/img/character/knight/run.png", 7, 30, true),
            new SpriteSheetAnimation(ANIMATION_TYPES.ATTACK, "assets/img/character/knight/attack_1.png", 5, 50, false, 80),
            new SpriteSheetAnimation(ANIMATION_TYPES.RUN_ATTACK, "assets/img/character/knight/run_attack.png", 6, 30, false, 80),
            new SpriteSheetAnimation(ANIMATION_TYPES.BLOCK, "assets/img/character/knight/protect.png", 1, 30, false, 1),
            new SpriteSheetAnimation(ANIMATION_TYPES.HURT, "assets/img/character/knight/hurt.png", 2, 30),
            new SpriteSheetAnimation(ANIMATION_TYPES.DEAD, "assets/img/character/knight/dead.png", 6, 30, false, 100));
    }

    draw(ctx, keyboard) {
        this.update(keyboard);
        super.draw(ctx);
    }

    update(keyboard) {
        if (!this.checkHasNoCurrentHealth()) { // Can't move/update animation while being hurt or dead
            if (keyboard.checkNoInput()) {
                this.idle();
            }
            else {
                if (keyboard.Q) {
                    this.block();
                } else {
                    let isRunning = false;

                    if (keyboard.RIGHT) {
                        if (keyboard.SHIFT_LEFT) {
                            this.runRight();
                            isRunning = true;
                        } else {
                            this.walkRight();
                        }
                    } else if (keyboard.LEFT) {
                        if (keyboard.SHIFT_LEFT) {
                            this.runLeft();
                            isRunning = true;
                        } else {
                            this.walkLeft();
                        }
                    }

                    if (keyboard.UP) {
                        this.jump();
                    }

                    if (keyboard.SPACE && this.checkCanAttack()) {
                        if (isRunning) {
                            this.runMeleeAttack();
                        } else {
                            this.meleeAttack();
                        }
                    }
                }
            }
        }
    }
}
class PlayerCharacter extends SpriteSheetEntity {
    ATTACK_COOLDOWN_MILLISECONDS = 1000;

    constructor(name, positionX, positionY, entityHeight, entityWidth, walkSpeedInPixelsPerSecond = 130) {
        const stats = new Stats(100, 10, 2);
        stats.MELEE_ATTACK_RANGE = 50;
        super(name, positionX, positionY, entityHeight, entityWidth, walkSpeedInPixelsPerSecond, walkSpeedInPixelsPerSecond * 2, stats);

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/character/knight/idle.png", 4, 30, true, 1000),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/character/knight/walk.png", 8, 30, true, 800),
            new SpriteSheetAnimation(ANIMATION_TYPES.RUN, "assets/img/character/knight/run.png", 7, 30, true, 500),
            new SpriteSheetAnimation(ANIMATION_TYPES.ATTACK, "assets/img/character/knight/attack_1.png", 5, 50, false, 500, { from: 2, to: 3 }),
            new SpriteSheetAnimation(ANIMATION_TYPES.RUN_ATTACK, "assets/img/character/knight/run_attack.png", 6, 30, false, 500, { from: 3, to: 4 }),
            new SpriteSheetAnimation(ANIMATION_TYPES.BLOCK, "assets/img/character/knight/protect.png", 1, 30, false, 0),
            new SpriteSheetAnimation(ANIMATION_TYPES.HURT, "assets/img/character/knight/hurt.png", 2, 30, false, 255),
            new SpriteSheetAnimation(ANIMATION_TYPES.DEAD, "assets/img/character/knight/dead.png", 6, 30, false, 500));

        this.idle();
    }

    update(elapsedMilliseconds, keyboard) {
        super.update(elapsedMilliseconds);

        if (!this.checkHasNoCurrentHealth()) { // Can't move/update animation while being hurt or dead
            if (keyboard.LEFT && !keyboard.RIGHT) {
                keyboard.SHIFT_LEFT ? this.runLeft(elapsedMilliseconds) : this.walkLeft(elapsedMilliseconds);
            } else if (keyboard.RIGHT && !keyboard.LEFT) {
                keyboard.SHIFT_LEFT ? this.runRight(elapsedMilliseconds) : this.walkRight(elapsedMilliseconds);
            } else {
                this.idle();
            }
            if (keyboard.SPACE && this.checkCanAttack()) {
                keyboard.SHIFT_LEFT ? this.runMeleeAttack() : this.meleeAttack();
            }
        }
    }
}
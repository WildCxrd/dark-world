class SkeletonWarrior extends Enemy {
    ATTACK_COOLDOWN_MILLISECONDS = 3000;

    constructor(name, positionX, positionY, character, walkSpeedInPixelsPerSecond = 100) {
        const stats = new Stats(20, 10, 5);
        super(name, positionX, positionY, 65, 40, character, stats, walkSpeedInPixelsPerSecond);

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/enemies/Skeleton_Warrior/Idle.png", 7, 60, true),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/enemies/Skeleton_Warrior/walk.png", 7, 60, true),
            new SpriteSheetAnimation(ANIMATION_TYPES.RUN, "assets/img/enemies/Skeleton_Warrior/run.png", 8, 60, true),
            new SpriteSheetAnimation(ANIMATION_TYPES.ATTACK, "assets/img/enemies/Skeleton_Warrior/attack_1.png", 5, 60, false, 500, { from: 2, to: 3 }),
            new SpriteSheetAnimation(ANIMATION_TYPES.BLOCK, "assets/img/enemies/Skeleton_Warrior/protect.png", 1, 60),
            new SpriteSheetAnimation(ANIMATION_TYPES.HURT, "assets/img/enemies/Skeleton_Warrior/hurt.png", 2, 60, false, 255),
            new SpriteSheetAnimation(ANIMATION_TYPES.DEAD, "assets/img/enemies/Skeleton_Warrior/dead.png", 4, 60, false, 500));

        this.idle();
    }

    update(elapsedMilliseconds) {
        super.update(elapsedMilliseconds);

        if (!this.checkHasNoCurrentHealth()) { // Can't move/update animation while being hurt or dead
            if (this.checkPlayerCharacterIsLeftFromMeleeAttackRange()) {
                this.walkLeft(elapsedMilliseconds);
            } else if (this.checkPlayerCharacterIsRightFromMeleeAttackRange()) {
                this.walkRight(elapsedMilliseconds);
            }
            else if (this.checkCanAttack()) {
                this.meleeAttack();
            }
            else {
                this.idle();
            }
        }
    }
}
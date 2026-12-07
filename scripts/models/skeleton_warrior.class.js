class SkeletonWarrior extends Enemy {
    constructor(positionX, positionY, character, walkSpeed = 1, runSpeed = 1) {
        const stats = new Stats(20, 10, 5);
        super(positionX, positionY, 60, character, stats, walkSpeed, runSpeed);

        this.IDLE_FRAMES_COUNT = 7;
        this.WALK_FRAMES_COUNT = 7;
        this.RUN_FRAMES_COUNT = 8;
        this.ATTACK_FRAMES_COUNT = 5;
        this.HURT_FRAMES_COUNT = 2;
        this.DEAD_FRAMES_COUNT = 4;

        this.idleSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Idle.png";
        this.walkSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Walk.png";
        this.runSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Run.png";
        this.attackSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Attack 1.png";
        this.hurtSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Hurt.png";
        this.deadSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Dead.png";
    }
}
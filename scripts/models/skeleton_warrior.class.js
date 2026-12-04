class SkeletonWarrior extends EnemyGround {
    constructor(positionX, positionY) {
        super(positionX, positionY);

        this.IDLE_FRAMES = 7;
        this.WALK_FRAMES = 7;
        this.RUN_FRAMES = 8;
        this.ATTACK_FRAMES = 5;
        this.HURT_FRAMES = 2;
        this.DEAD_FRAMES = 4;

        this.idleSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Idle.png";
        this.walkSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Walk.png";
        this.runSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Run.png";
        this.attackSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Attack 1.png";
        this.hurtSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Hurt.png";
        this.deadSpriteSheet.src = "assets/img/enemies/Skeleton_Warrior/Dead.png";
    }
}
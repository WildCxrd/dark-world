class Character extends SpriteSheetObject {
    constructor(positionX, positionY) {
        super(positionX, positionY);

        this.IDLE_FRAMES = 4;
        this.WALK_FRAMES = 8;
        this.RUN_FRAMES = 7;
        this.ATTACK_FRAMES = 5;
        this.HURT_FRAMES = 2;
        this.DEAD_FRAMES = 6;

        this.idleSpriteSheet.src = "assets/img/character/knight/Idle.png";
        this.walkSpriteSheet.src = "assets/img/character/knight/Walk.png";
        this.runSpriteSheet.src = "assets/img/character/knight/Run.png";
        this.attackSpriteSheet.src = "assets/img/character/knight/Attack 1.png";
        this.hurtSpriteSheet.src = "assets/img/character/knight/Hurt.png";
        this.deadSpriteSheet.src = "assets/img/character/knight/Dead.png";
    }
}
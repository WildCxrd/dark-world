class Bat extends EnemyBase {
    constructor(positionX, positionY, entityHeight, entityWidth, name = "Bat") {
        const stats = new Stats(10, 5, 0, 10, 100, 0);
        super(name, positionX, positionY, entityHeight, entityWidth, stats);
        this.healthBar = null;

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/enemies/Bat/Vampire/BatVampire_Sleeping.png", 1, 0),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/enemies/Bat/Vampire/BatVampire_Flying.png", 4, 0, true, 500));
    }

    update(elapsedMilliseconds) {
        super.update(elapsedMilliseconds);

        this.walkLeft(elapsedMilliseconds);
    }
}
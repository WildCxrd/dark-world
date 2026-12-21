class Arrow extends Projectile {
    DAMAGE = 5;

    constructor(positionX, positionY, imagePath, direction, showDebugBoxes = false) {
        super(positionX, positionY, imagePath, 40, 40, 40, 10, 300, direction, showDebugBoxes);
    }
}
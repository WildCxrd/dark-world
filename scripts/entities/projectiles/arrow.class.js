class Arrow extends ProjectileBase {
    DAMAGE = 5;

    constructor(positionX, positionY, direction, showDebugBoxes = false) {
        super(positionX, positionY, "assets/img/enemies/Skeleton_Archer/Arrow.png", 40, 40, 40, 10, 300, direction, showDebugBoxes);
    }
}
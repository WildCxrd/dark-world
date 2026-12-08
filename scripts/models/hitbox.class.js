class Hitbox {
    upperLeftPoint;
    upperRightPoint;
    bottomLeftPoint;
    bottomRightPoint;

    constructor(upperLeftPoint,
        upperRightPoint,
        bottomLeftPoint,
        bottomRightPoint,) {
        this.upperLeftPoint = upperLeftPoint;
        this.upperRightPoint = upperRightPoint;
        this.bottomLeftPoint = bottomLeftPoint;
        this.bottomRightPoint = bottomRightPoint;
    }

    calculateAnchorPoint() {
        return new Point(this.bottomRightPoint.x - this.bottomLeftPoint.x,
            this.bottomRightPoint.y - this.upperRightPoint.y);
    }
}
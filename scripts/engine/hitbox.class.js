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

    calculateCenterPoint() {
        return new Point(this.calculateCenterPositionX(), this.calculateCenterPositionY());
    }

    calculateCenterPositionX() {
        return this.bottomRightPoint.x - (this.calculateWidth() / 2);
    }

    calculateCenterPositionY() {
        return this.upperRightPoint.y + (this.calculateHeight() / 2);
    }

    calculateWidth() {
        return this.bottomRightPoint.x - this.bottomLeftPoint.x;
    }

    calculateHeight() {
        return this.bottomRightPoint.y - this.upperRightPoint.y;
    }
}
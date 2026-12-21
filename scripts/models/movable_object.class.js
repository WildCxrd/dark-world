class MovableObject {
    positionX = 0;
    positionY = 0;

    constructor(positionX, positionY) {
        this.positionX = positionX;
        this.positionY = positionY;
    }

    moveLeft(value) {
        this.positionX -= value;
    }

    moveRight(value) {
        this.positionX += value;
    }

    moveUp(value) {
        this.positionY -= value;
    }

    moveDown(value) {
        this.positionY += value;
    }

    moveX(value) {
        this.positionX += value;
    }

    moveY(value) {
        this.positionY -= value;
    }

    calcaulateDistanceInPixels(movePixelsPerSecond, elapsedMilliseconds) {
        return movePixelsPerSecond * elapsedMilliseconds / 1000;
    }
}
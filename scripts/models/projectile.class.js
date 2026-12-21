class Projectile extends SingleImageEntity {
    speedInPixelsPerSecond;
    direction;
    parablePoints = [];

    constructor(positionX, positionY, imagePath, width, height, speedInPixelsPerSecond, direction) {
        super(positionX, positionY, imagePath, width, height);
        this.speedInPixelsPerSecond = speedInPixelsPerSecond;
        this.direction = direction;
        this.calculateFlightPath();
    }

    update(elapsedMilliseconds) {
        if (this.direction == DIRECTIONS.LEFT) {
            super.moveLeft(this.calcaulateDistanceInPixels(this.speedInPixelsPerSecond, elapsedMilliseconds));
        } else {
            super.moveRight(this.calcaulateDistanceInPixels(this.speedInPixelsPerSecond, elapsedMilliseconds));
        }
    }

    draw(ctx) {
        if (this.direction == DIRECTIONS.LEFT) {
            ctx.save();
            ctx.translate(2 * this.positionX, 0);
            ctx.scale(this.direction, 1);
            super.draw(ctx);
            ctx.restore();
        }
        else {
            super.draw(ctx);
        }
    }

    calculateFlightPath() {

    }
}
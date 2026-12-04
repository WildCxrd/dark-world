class MovableObject {
    positionX = 0;
    positionY = 0;

    constructor(positionX, positionY) {
        this.positionX = positionX;
        this.positionY = positionY;
    }

    moveX() {

    }

    moveY() {

    }

    draw(ctx, height, width) {
        ctx.drawImage(
            sheet,                              // Sprite Sheet
            currentFrame * frameWidth, 0,     // x, y des Ausschnitts im Sheet
            width, height,           // Größe des Ausschnitts
            this.positionX, this.positionY,    // Position auf dem Canvas
            width, height            // Größe auf dem Canvas
        );
    }
}
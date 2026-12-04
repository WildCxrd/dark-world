class MovableObject {
    IDLE_FRAMES;
    WALK_FRAMES;
    RUN_FRAMES;
    ATTACK_FRAMES;
    HURT_FRAMES;
    DEAD_FRAMES;

    positionX = 0;
    positionY = 0;

    idleSpriteSheet = new Image();
    walkSpriteSheet = new Image();
    runSpriteSheet = new Image();
    attackSpriteSheet = new Image();
    hurtSpriteSheet = new Image();
    deadSpriteSheet = new Image();

    constructor(positionX, positionY) {
        this.positionX = positionX;
        this.positionY = positionY;
    }

    moveX() {

    }

    moveY() {

    }

    draw(ctx, sheet, sheetFrames) {
        const frameWidth = sheet.width / sheetFrames;
        const frameHeight = sheet.height;
        let currentFrame = 0;

        ctx.drawImage(
            sheet,                              // Sprite Sheet
            currentFrame * frameWidth, 0,     // x, y des Ausschnitts im Sheet
            frameWidth, frameHeight,           // Größe des Ausschnitts
            this.positionX, this.positionY,    // Position auf dem Canvas
            frameWidth, frameHeight            // Größe auf dem Canvas
        );
    }
}
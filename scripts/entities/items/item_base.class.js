class ItemBase extends SingleImageEntity {
    wobbleDistanceX = 1;
    wobbleDistanceY = 1;
    wobbleTimeElapsed = 0;
    wobbleEveryMilliseconds = 500;
    phase = 0;

    constructor(positionX, positionY, imagePath, width, height) {
        super(positionX, positionY, imagePath, width, height);
    }

    update(elapsedMilliseconds) {
        super.update();

        this.wobbleTimeElapsed += elapsedMilliseconds;
        if (this.wobbleTimeElapsed >= this.wobbleEveryMilliseconds) {
            this.wobbleTimeElapsed -= this.wobbleEveryMilliseconds;
            this.wobble();
        }
    }

    wobble() {
        switch (this.phase) {
            case 0:
                this.positionX += this.wobbleDistanceX; this.positionY -= this.wobbleDistanceY;
                break;
            case 1:
                this.positionX += this.wobbleDistanceX; this.positionY += this.wobbleDistanceY;
                break;
            case 2:
                this.positionX -= this.wobbleDistanceX; this.positionY += this.wobbleDistanceY;
                break;
            case 3:
                this.positionX -= this.wobbleDistanceX; this.positionY -= this.wobbleDistanceY;
                break;
        }
        this.phase = (this.phase + 1) % 4;
    }
}
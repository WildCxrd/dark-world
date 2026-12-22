class CooldownStatusBadge extends StatusBadge {
    cooldownBorderWidth = 1;
    cooldownBorderColor = "white";

    cooldownTimerMaxValue = 0;
    cooldownTimerRemainingValue = 0;

    #perimeterInPixels = 0;

    constructor(badgeImgSrc, imageHeight, imageWidth, currentValue, positionX, positionY, badgeWidth, badgeHeight, cooldownTimerMaxValue) {
        super(badgeImgSrc, imageHeight, imageWidth, currentValue, positionX, positionY, badgeWidth, badgeHeight);
        this.cooldownTimerMaxValue = cooldownTimerMaxValue;
        this.#perimeterInPixels = this.#calculateCooldownBorderPerimeterInPixels();
    }

    draw(context) {
        this.drawBackground(context);
        this.drawBadgeImg(context);
        this.drawCurrentValue(context);
        this.#drawCooldownFrame(context);
    }

    #drawCooldownFrame(context) {
        if (this.cooldownTimerMaxValue > 0) {
            const remainingPercentage = this.cooldownTimerRemainingValue / this.cooldownTimerMaxValue;
            const drawPercentage = this.#perimeterInPixels * (1 - remainingPercentage);
            const halfCooldownBorderWidth = this.cooldownBorderWidth / 2;
            const lineDashOffset = (this.width + halfCooldownBorderWidth - 2 * this.radius) / 2;

            context.strokeStyle = this.cooldownBorderColor;
            context.lineWidth = this.cooldownBorderWidth;
            context.lineDashOffset = -lineDashOffset;

            context.beginPath();
            context.roundRect(this.positionX - halfCooldownBorderWidth, this.positionY - halfCooldownBorderWidth,
                this.width + this.cooldownBorderWidth, this.height + this.cooldownBorderWidth,
                this.radius + halfCooldownBorderWidth);
            context.setLineDash([drawPercentage, this.#perimeterInPixels - drawPercentage]);
            context.stroke();

            context.setLineDash([]);
            context.lineDashOffset = 0;
        }
    }

    #calculateCooldownBorderPerimeterInPixels() {
        const radius = this.radius + this.cooldownBorderWidth / 2;

        return 2 * ((this.width + this.cooldownBorderWidth) - 2 * radius)
            + 2 * ((this.height + this.cooldownBorderWidth) - 2 * radius)
            + 2 * Math.PI * radius;
    }
}
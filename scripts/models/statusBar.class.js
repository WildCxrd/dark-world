class StatusBar {
    label;
    maxValue;
    height;
    width;
    positionX;
    positionY;
    color;

    currentValue;

    fontSize = 6;
    fontWeight = "bold";
    fontFamily = "system-ui";

    frameBorder = 2;
    borderColor = "black";

    radius = 2;
    labelOffset = 2;
    labelTextAlign = "left";

    constructor(maxValue, height, width, positionX, positionY, color, label = null) {
        this.label = label;
        this.maxValue = maxValue;
        this.currentValue = maxValue;
        this.height = height;
        this.width = width;
        this.positionX = positionX;
        this.positionY = positionY;
        this.color = color;
    }

    draw(context) {
        this.drawBorder(context);
        this.drawFillBackground(context);
        this.drawCurrentFill(context);
        this.drawLabel(context);
        this.drawValues(context);
    }

    drawBorder(context) {
        const halfFrameBorderWidth = this.frameBorder / 2;

        context.fillStyle = this.borderColor;
        context.beginPath();
        context.roundRect(this.positionX - halfFrameBorderWidth, this.positionY - halfFrameBorderWidth, this.width + this.frameBorder, this.height + this.frameBorder, this.radius);
        context.fill();
    }

    drawFillBackground(context) {
        context.fillStyle = "black";
        context.beginPath();
        context.roundRect(this.positionX, this.positionY, this.width, this.height, this.radius);
        context.fill();
    }

    drawCurrentFill(context) {
        context.fillStyle = this.color;
        context.beginPath();
        context.roundRect(this.positionX, this.positionY, this.calculateCurrentValueWidth(), this.height, this.radius);
        context.fill();
    }

    drawLabel(context) {
        if (this.label != null) {
            context.fillStyle = "black";
            context.font = this.getFont();
            context.textAlign = this.labelTextAlign;

            if (this.labelTextAlign == "center") {
                context.fillText(this.label, this.positionX + (this.width / 2), this.positionY - this.frameBorder - this.labelOffset);
            }
            else {
                context.fillText(this.label, this.positionX, this.positionY - this.frameBorder - this.labelOffset);
            }
        }
    }

    drawValues(context) {
        const valuesText = `${this.currentValue}/${this.maxValue}`;
        context.fillStyle = "white";
        context.font = this.getFont();
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(valuesText, this.positionX + this.width / 2, this.positionY + this.height / 2);
    }

    getFont() {
        return `${this.fontWeight} ${this.fontSize}px ${this.fontFamily}`;
    }

    calculateCurrentValueWidth() {
        const percentage = this.currentValue / this.maxValue;
        const result = this.width * percentage;
        return result > 0 ? result : 0;
    }
}
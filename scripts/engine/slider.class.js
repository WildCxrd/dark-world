class Slider {
    labelElement;
    sliderElement;
    displayValueElement;
    labelText;
    configFieldName;

    constructor(labelElement, sliderElement, displayValueElement, labelText, configFieldName) {
        this.labelElement = labelElement;
        this.sliderElement = sliderElement;
        this.displayValueElement = displayValueElement;
        this.labelText = `${labelText}:`;
        this.configFieldName = configFieldName;

        this.labelElement.innerHTML = this.labelText;
        this.sliderElement.value = Config[this.configFieldName] * 100;
        this.displayValueElement.innerHTML = this.sliderElement.value;

        this.sliderElement.oninput = this.updateDisplayValueElement.bind(this);
    }

    updateDisplayValueElement() {
        this.displayValueElement.innerHTML = this.sliderElement.value;
    }

    saveToConfig() {
        Config[this.configFieldName] = this.sliderElement.value / 100;
    }
}
/**
 * @fileoverview Defines the options-menu volume slider controller. It links a
 * range input to a Config field, initializes its display from Config, updates
 * the displayed percentage on input, and copies the selected value back.
 */

/**
 * Connects one options-menu range input and label to a numeric Config field.
 */
class Slider {
    labelElement;
    sliderElement;
    displayValueElement;
    labelText;
    configFieldName;

        /**
        * Creates the controller, initializes the label and range from Config,
        * displays the initial percentage, and binds input updates.
        * @param {HTMLLabelElement} labelElement - Label whose text identifies the setting.
        * @param {HTMLInputElement} sliderElement - Range input with 0-100 values.
        * @param {HTMLElement} displayValueElement - Element displaying the percentage.
        * @param {string} labelText - Unpunctuated setting name.
        * @param {string} configFieldName - Config static field to read/write.
        * @sideeffect Writes label/slider/display DOM state and assigns oninput.
        */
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

        /**
        * Copies the range input's current 0-100 value into the display element.
        * @returns {void}
        * @sideeffect Updates displayValueElement.innerHTML.
        */
        updateDisplayValueElement() {
        this.displayValueElement.innerHTML = this.sliderElement.value;
    }

        /**
        * Converts the range input's 0-100 value to a 0-1 Config volume and stores
        * it in the configured static field.
        * @returns {void}
        * @sideeffect Updates Config[configFieldName].
        */
        saveToConfig() {
        Config[this.configFieldName] = this.sliderElement.value / 100;
    }
}
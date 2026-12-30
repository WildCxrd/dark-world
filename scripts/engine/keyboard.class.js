/**
 * @fileoverview Defines the shared keyboard/touch input controller for Dark
 * World. It maps arrow/WASD/Space/Shift/Q keyboard codes and touch buttons to
 * movement/action flags, including double-touch run detection.
 */

/**
 * Maintains boolean input state for movement and actions, and binds keyboard
 * and touch events to update that state.
 */
class Keyboard {
    DOUBLE_TOUCH_TIMEOUT = 100;

    LEFT = false;
    RIGHT = false;
    UP = false;
    SPACE = false;
    SHIFT_LEFT = false;
    Q = false;

    lastTouchTime;

        /**
        * Creates the controller and binds window keyboard events.
        * @sideeffect Adds keydown and keyup listeners to window.
        */
        constructor() {
        this.#bindKeyboardEvents();
    }

        /**
        * Checks whether none of the tracked movement/action keys is active.
        * @returns {boolean} True when LEFT, RIGHT, UP, SPACE, SHIFT_LEFT, and Q
        * are all false.
        */
        checkNoInput() {
        return this.LEFT == false && this.RIGHT == false && this.UP == false && this.SPACE == false && this.SHIFT_LEFT == false && this.Q == false;
    }

        /**
        * Binds touch-start/end handlers for left, right, up, block, and attack
        * controls to their corresponding input properties.
        * @returns {void}
        * @sideeffect Adds touch listeners to five DOM buttons.
        */
        bindTouchButtonsEvents() {
        this.#bindTouchButtonEvents("leftButton", "LEFT");
        this.#bindTouchButtonEvents("rightButton", "RIGHT");
        this.#bindTouchButtonEvents("upButton", "UP");
        this.#bindTouchButtonEvents("blockButton", "Q");
        this.#bindTouchButtonEvents("attackButton", "SPACE");
    }

        /**
        * Binds touch-start and touch-end handlers for one control button.
        * @param {string} buttonName - DOM element id for the control.
        * @param {string} keyProperty - Keyboard state property to update.
        * @returns {void}
        * @sideeffect Adds touchstart/touchend listeners to the named element.
        */
        #bindTouchButtonEvents(buttonName, keyProperty) {
        document.getElementById(buttonName).addEventListener("touchstart", (event) => {
            this.#handleTouchEvent(event, keyProperty, true);
        });

        document.getElementById(buttonName).addEventListener("touchend", (event) => {
            this.#handleTouchEvent(event, keyProperty, false);
        });
    }

              /**
               * Prevents the touch default, sets the requested input property, and
               * detects a quick second left/right touch to activate SHIFT_LEFT.
               * @param {TouchEvent} event - The touch event to consume.
               * @param {string} keyProperty - Input property to update.
               * @param {boolean} keyValue - True on touchstart, false on touchend.
               * @returns {void}
               * @sideeffect Prevents default behavior, updates input state and
               * lastTouchTime, and may set SHIFT_LEFT.
               */
              #handleTouchEvent(event, keyProperty, keyValue) {
        event.preventDefault();
        this[keyProperty] = keyValue;

        if (keyProperty !== "LEFT" && keyProperty !== "RIGHT") {
            return;
        }

        const now = new Date().getTime();

        if (keyValue) {
            const timesince = now - this.lastTouchTime;
            this.SHIFT_LEFT = (timesince > 0) && (timesince < this.DOUBLE_TOUCH_TIMEOUT);
        } else {
            this.SHIFT_LEFT = false;
        }

        this.lastTouchTime = now;
    }

        /**
        * Adds window keydown and keyup listeners that route codes through setKeyboard.
        * @returns {void}
        * @sideeffect Adds two window event listeners.
        */
        #bindKeyboardEvents() {
        window.addEventListener("keydown", (event) => {
            this.#setKeyboard(event.code, true);
        });

        window.addEventListener("keyup", (event) => {
            this.#setKeyboard(event.code, false);
        });
    }

        /**
        * Maps a browser KeyboardEvent.code to the corresponding input property.
        * Arrow and WASD movement codes share the same state; ShiftLeft, Space,
        * and Q map directly.
        * @param {string} keyCode - Browser KeyboardEvent.code value.
        * @param {boolean} value - Desired pressed state.
        * @returns {void}
        * @sideeffect Updates one or more tracked input properties.
        */
        #setKeyboard(keyCode, value) {
        switch (keyCode) {
            case "ArrowRight":
                this.RIGHT = value;
                break;
            case "KeyD":
                this.RIGHT = value;
                break;
            case "ArrowLeft":
                this.LEFT = value;
                break;
            case "KeyA":
                this.LEFT = value;
                break;
            case "ArrowUp":
                this.UP = value;
                break;
            case "KeyW":
                this.UP = value;
                break;
            case "ShiftLeft":
                this.SHIFT_LEFT = value;
                break;
            case "Space":
                this.SPACE = value;
                break;
            case "KeyQ":
                this.Q = value;
                break;
            default:
                break;
        }
    }
}
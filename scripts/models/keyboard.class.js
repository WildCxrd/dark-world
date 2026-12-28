class Keyboard {
    DOUBLE_TOUCH_TIMEOUT = 100;

    LEFT = false;
    RIGHT = false;
    UP = false;
    SPACE = false;
    SHIFT_LEFT = false;
    Q = false;

    lastTouchTime;

    constructor() {
        this.#bindKeyboardEvents();
    }

    checkNoInput() {
        return this.LEFT == false && this.RIGHT == false && this.UP == false && this.SPACE == false && this.SHIFT_LEFT == false && this.Q == false;
    }

    bindTouchButtonsEvents() {
        this.#bindTouchButtonEvents("leftButton", "LEFT");
        this.#bindTouchButtonEvents("rightButton", "RIGHT");
        this.#bindTouchButtonEvents("upButton", "UP");
        this.#bindTouchButtonEvents("blockButton", "Q");
        this.#bindTouchButtonEvents("attackButton", "SPACE");
    }

    #bindTouchButtonEvents(buttonName, keyProperty) {
        document.getElementById(buttonName).addEventListener("touchstart", (event) => {
            this[keyProperty] = true;
            this.#setShiftLeftForDoubleTappedDirection(event, keyProperty);
        });

        document.getElementById(buttonName).addEventListener("touchend", (event) => {
            this[keyProperty] = false;
            this.#setShiftLeftForDoubleTappedDirection(event, keyProperty);
        });
    }

    #setShiftLeftForDoubleTappedDirection(event, keyProperty) {
        if (keyProperty === "LEFT" || keyProperty === "RIGHT") {
            event.preventDefault();

            const now = new Date().getTime();
            const timesince = now - this.lastTouchTime;
            if ((timesince < this.DOUBLE_TOUCH_TIMEOUT) && (timesince > 0)) {
                this.SHIFT_LEFT = true;

            } else {
                this.SHIFT_LEFT = false;
            }
        }

        this.lastTouchTime = new Date().getTime();
    }

    #bindKeyboardEvents() {
        window.addEventListener("keydown", (event) => {
            this.#setKeyboard(event.code, true);
        });

        window.addEventListener("keyup", (event) => {
            this.#setKeyboard(event.code, false);
        });
    }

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
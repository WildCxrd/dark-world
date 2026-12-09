class Keyboard {
    LEFT = false;
    RIGHT = false;
    UP = false;
    SPACE = false;
    SHIFT_LEFT = false;
    Q = false;

    checkNoInput() {
        return this.LEFT == false && this.RIGHT == false && this.UP == false && this.SPACE == false && this.SHIFT_LEFT == false && this.Q == false;
    }
}
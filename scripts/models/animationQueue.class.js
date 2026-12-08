class AnimationQueue {
    queue = [];

    add(animation) {
        if (animation instanceof (SpriteSheetAnimation)) {
            const lastAnimation = this.getLastAnimation();

            if (this.queue.length === 0) {
                this.queue.push(animation);
            }
            else if (lastAnimation.isCancelable && lastAnimation.type != animation.type) {
                this.queue.splice(this.queue.length - 1, 1, animation);
            }
        }
    }

    getAnimationToPlay() {
        if (this.queue.length > 0) {
            if (this.queue[0].hasFinished) {
                this.queue.splice(0, 1);
                return this.getAnimationToPlay();
            } else {
                return this.queue[0];
            }
        } else {
            return null;
        }
    }

    getLastAnimation() {
        if (this.queue.length > 0) {
            return this.queue[this.queue.length - 1];
        } else {
            return null;
        }
    }
}
class PlayerCharacter extends SpriteSheetEntity {
    ATTACK_COOLDOWN_MILLISECONDS_RANGE = new GenericRange(1000, 1000);
    STAT_BADGES_GAP = 5;

    healthBar;
    attackBadge;
    defenseBadge;

    invincibilityMillisecondsBeforePlayerCanTakeNewDamage = 2000;
    invincibilityTimer = this.invincibilityMillisecondsBeforePlayerCanTakeNewDamage;
    invincibilityBlinkIntervalMilliseconds = 100;

    constructor(name, positionX, positionY, entityHeight, entityWidth) {
        const stats = new Stats(100, 10, 2, 50, 130, 290);
        super(name, positionX, positionY, entityHeight, entityWidth, stats);

        this.healthBar = new StatusBar(this.stats.maxHealth, 8, 100, 10, 15, "darkRed", "HP");
        const statBadgesPositionY = this.healthBar.positionY + this.healthBar.height + this.STAT_BADGES_GAP;
        this.attackBadge = new CooldownStatusBadge("assets/img/items/sword.png", 12, 12, this.stats.attack, 10, statBadgesPositionY, 24, 12, this.ATTACK_COOLDOWN_MILLISECONDS_RANGE.from);
        const defenseBadgePositionX = this.attackBadge.positionX + this.attackBadge.width + this.STAT_BADGES_GAP;
        this.defenseBadge = new StatusBadge("assets/img/items/helmet.png", 12, 12, this.stats.defense, defenseBadgePositionX, statBadgesPositionY, 24, 12);

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/character/knight/idle.png", 4, 30, true, 1000),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/character/knight/walk.png", 8, 30, true, 800,
                new SpecificFrameAnimationAudioPlayer(
                    ["assets/sounds/Footsteps/Stone/stone_walk_1.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_2.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_3.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_4.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_5.wav"
                    ], true, 5)),
            new SpriteSheetAnimation(ANIMATION_TYPES.JUMP, "assets/img/character/knight/jump.png", 6, 50, false, 1000,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/grunts/pantoman-mangrunt2-619028.mp3"], true, 0 // TODO buggy, why does the sound only play once if random = false?
                )
            ),
            new SpriteSheetAnimation(ANIMATION_TYPES.RUN, "assets/img/character/knight/run.png", 7, 30, true, 500,
                new SpecificFrameAnimationAudioPlayer(
                    ["assets/sounds/Footsteps/Stone/stone_run_1.wav",
                        "assets/sounds/Footsteps/Stone/stone_run_2.wav",
                        "assets/sounds/Footsteps/Stone/stone_run_3.wav",
                        "assets/sounds/Footsteps/Stone/stone_run_4.wav",
                        "assets/sounds/Footsteps/Stone/stone_run_5.wav"
                    ], true, 4)),
            new SpriteSheetAnimation(ANIMATION_TYPES.ATTACK, "assets/img/character/knight/attack_1.png", 5, 50, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_attack_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_3.wav"
                    ], true, 0),
                new GenericRange(4, 5)),
            new SpriteSheetAnimation(ANIMATION_TYPES.RUN_ATTACK, "assets/img/character/knight/run_attack.png", 6, 30, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_attack_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_3.wav"
                    ], true, 0),
                new GenericRange(4, 6)),
            new SpriteSheetAnimation(ANIMATION_TYPES.BLOCK, "assets/img/character/knight/protect.png", 1, 30, false, 10),
            new SpriteSheetAnimation(ANIMATION_TYPES.DEFENDED, "assets/img/character/knight/defend.png", 5, 30, false, 255),
            new SpriteSheetAnimation(ANIMATION_TYPES.REPELLED, "assets/img/character/knight/hurt.png", 2, 30, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_blocked_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_3.wav"
                    ], true, 0)),
            new SpriteSheetAnimation(ANIMATION_TYPES.HURT, "assets/img/character/knight/hurt.png", 2, 30, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/hurt/male_hurt.mp3"], true, 0)
            ),
            new SpriteSheetAnimation(ANIMATION_TYPES.DEAD, "assets/img/character/knight/dead.png", 6, 30, false, 600,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/death/male_death.mp3"], true, 0)));

        this.idle();
    }

    update(elapsedMilliseconds, keyboard, gameEndingIsHandled, groundLinePositionY, gravityAcceleration) {
        this.invincibilityTimer += elapsedMilliseconds;
        super.update(elapsedMilliseconds);

        this.healthBar.currentValue = this.stats.currentHealth;
        this.attackBadge.currentValue = this.stats.attack;
        this.attackBadge.cooldownTimerRemainingValue = this.attackCooldownRemaining;
        this.defenseBadge.currentValue = this.stats.defense;

        if (gameEndingIsHandled && !this.checkIsDead()) {
            this.idle();
        }
        else {
            if (!this.checkIsDead()) {
                if (keyboard.Q) {
                    this.block();
                } else {
                    if (keyboard.UP || this.isJumping) {
                        this.jump(elapsedMilliseconds, keyboard.SHIFT_LEFT, groundLinePositionY, gravityAcceleration);
                    }
                    else {
                        if (keyboard.LEFT && !keyboard.RIGHT && this.checkCanMove()) {
                            keyboard.SHIFT_LEFT ? this.runLeft(elapsedMilliseconds) : this.walkLeft(elapsedMilliseconds);
                        } else if (keyboard.RIGHT && !keyboard.LEFT && this.checkCanMove()) {
                            keyboard.SHIFT_LEFT ? this.runRight(elapsedMilliseconds) : this.walkRight(elapsedMilliseconds);
                        } else {
                            this.idle();
                        }
                    }
                }

                if (keyboard.SPACE && this.checkCanAttack()) {
                    keyboard.SHIFT_LEFT ? this.runMeleeAttack() : this.meleeAttack();
                }
            }
        }
    }

    drawStatus(context) {
        this.healthBar.draw(context);
        this.attackBadge.draw(context);
        this.defenseBadge.draw(context);
    }

    checkCanTakeDamage() {
        return super.checkCanTakeDamage() && this.invincibilityTimer > this.invincibilityMillisecondsBeforePlayerCanTakeNewDamage;
    }

    takeDamage(damageValue) {
        if (this.invincibilityTimer > this.invincibilityMillisecondsBeforePlayerCanTakeNewDamage) {
            this.invincibilityTimer = 0;
            super.takeDamage(damageValue);
        }
    }

    drawSpriteSheetImage(ctx, frameWidth, frameHeight) {
        const sx = this.currentAnimation.calculateCurrentFrameX();
        const dx = -this.currentAnimation.anchorX;
        const isInvincible = this.invincibilityTimer <= this.invincibilityMillisecondsBeforePlayerCanTakeNewDamage;
        const blinkOn = isInvincible && Math.floor(this.invincibilityTimer / this.invincibilityBlinkIntervalMilliseconds) % 2 === 0;

        if (blinkOn) {
            const invincibilityCanvas = document.getElementById("invincibilityFrameCanvas");
            const invincibilityCanvasCtx = invincibilityCanvas.getContext("2d");

            invincibilityCanvas.width = frameWidth;
            invincibilityCanvas.height = frameHeight;

            invincibilityCanvasCtx.drawImage(
                this.currentAnimation.spriteSheet,
                sx, 0, frameWidth, frameHeight,
                0, 0, frameWidth, frameHeight);

            invincibilityCanvasCtx.globalCompositeOperation = "source-atop";
            invincibilityCanvasCtx.fillStyle = "rgba(255, 255, 255, 0.2)";
            invincibilityCanvasCtx.fillRect(0, 0, frameWidth, frameHeight);

            invincibilityCanvasCtx.globalCompositeOperation = "source-over";

            ctx.drawImage(invincibilityCanvas, dx, 0);
        } else {
            ctx.drawImage(
                this.currentAnimation.spriteSheet,
                sx, 0, frameWidth, frameHeight,
                dx, 0, frameWidth, frameHeight);
        }
    }
}
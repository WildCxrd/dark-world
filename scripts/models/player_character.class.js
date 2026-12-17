class PlayerCharacter extends SpriteSheetEntity {
    ATTACK_COOLDOWN_MILLISECONDS = 1000;
    healthBar;

    constructor(name, positionX, positionY, entityHeight, entityWidth) {
        const stats = new Stats(100, 10, 2, 50, 130, 290);
        super(name, positionX, positionY, entityHeight, entityWidth, stats);
        this.healthBar = new StatusBar(this.stats.maxHealth, 10, 100, 10, 15, "darkRed", "HP");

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
        super.update(elapsedMilliseconds);

        this.healthBar.currentValue = this.stats.currentHealth;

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
                        if (keyboard.LEFT && !keyboard.RIGHT) {
                            keyboard.SHIFT_LEFT ? this.runLeft(elapsedMilliseconds) : this.walkLeft(elapsedMilliseconds);
                        } else if (keyboard.RIGHT && !keyboard.LEFT) {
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
    }
}
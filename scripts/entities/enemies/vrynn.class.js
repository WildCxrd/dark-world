class Vrynn extends Boss {
    ATTACK_COOLDOWN_MILLISECONDS = 3000;

    constructor(positionX, positionY, targetEntity) {
        const stats = new Stats(100, 30, 5, 20, 150, 200);
        super("Vrynn, Terror of the Eternal Night", positionX, positionY, 100, 80, stats, targetEntity);

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/enemies/Black_Werewolf/Idle.png", 8, 74, true),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/enemies/Black_Werewolf/walk.png", 11, 60, true, 1000,
                new SpecificFrameAnimationAudioPlayer(
                    ["assets/sounds/Footsteps/stomp.mp3"], true, 6)),
            new SpriteSheetAnimation(ANIMATION_TYPES.JUMP, "assets/img/enemies/Black_Werewolf/Jump.png", 11, 74, false, 1000,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/Footsteps/stomp.mp3"], true, 10
                )
            ),
            new SpriteSheetAnimation(ANIMATION_TYPES.ATTACK, "assets/img/enemies/Black_Werewolf/Attack_1.png", 6, 60, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/monster_attacks/attack_roar_1.mp3",
                        "assets/sounds/monster_attacks/attack_roar_2.mp3",
                        "assets/sounds/monster_attacks/attack_roar_3.mp3",
                        "assets/sounds/monster_attacks/attack_roar_4.mp3"
                    ], true, 0),
                new GenericRange(5, 5)),
            new SpriteSheetAnimation(ANIMATION_TYPES.HURT, "assets/img/enemies/Black_Werewolf/hurt.png", 2, 60, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/hurt/werewolf_growl.mp3"], true, 0
                )),
            new SpriteSheetAnimation(ANIMATION_TYPES.REPELLED, "assets/img/enemies/Black_Werewolf/hurt.png", 2, 60, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_blocked_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_3.wav"
                    ], true, 0)),
            new SpriteSheetAnimation(ANIMATION_TYPES.DEAD, "assets/img/enemies/Black_Werewolf/dead.png", 2, 60, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/death/vrynn_death.mp3"], true, 0)
            ));

        this.idle();
    }

    update(elapsedMilliseconds, groundLinePositionY, gravityAcceleration) {
        super.update(elapsedMilliseconds);

        if (!this.introAnimationHasEnded) {
            this.playIntroAnimation(elapsedMilliseconds, groundLinePositionY, gravityAcceleration);
        }
        else if (!this.checkIsDead()) {
            if (this.checkTargetEntityIsLeftFromMeleeAttackRange() && this.checkCanMove()) {
                this.walkLeft(elapsedMilliseconds);
            } else if (this.checkTargetEntityIsRightFromMeleeAttackRange() && this.checkCanMove()) {
                this.walkRight(elapsedMilliseconds);
            }
            else if (!this.targetEntity.checkIsDead() && this.checkCanAttack() && this.checkTargetIsWithinMeleeAttackRange()) {
                this.meleeAttack();
            }
            else {
                this.idle();
            }
        }
    }

    playIntroAnimation(elapsedMilliseconds, groundLinePositionY, gravityAcceleration) {
        if (!this.introAnimationHasStarted) {
            this.currentDirection = DIRECTIONS.LEFT;
            this.jump(elapsedMilliseconds, true, groundLinePositionY, gravityAcceleration);
            this.introAnimationHasStarted = true;
        }

        if (this.isJumping) {
            this.jump(elapsedMilliseconds, true, groundLinePositionY, gravityAcceleration);
        }

        if (!this.isJumping && this.currentAnimation.type != ANIMATION_TYPES.IDLE) {
            this.idle();
            const idleAfterIntroAnimationTimeout = setTimeout(() => {
                this.introAnimationHasEnded = true;
                clearTimeout(idleAfterIntroAnimationTimeout);
            }, 2000);
        }
    }
}
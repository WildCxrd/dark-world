class SkeletonWarrior extends Enemy {
    ATTACK_COOLDOWN_MILLISECONDS = 3000;

    constructor(name, positionX, positionY, targetEntity, droppableItems = []) {
        const stats = new Stats(20, 10, 5, 20, 100, 300);
        super(name, positionX, positionY, 65, 40, stats, targetEntity);

        this.droppableItems = droppableItems;

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/enemies/Skeleton_Warrior/Idle.png", 7, 60, true),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/enemies/Skeleton_Warrior/walk.png", 7, 60, true, 1000,
                new SpecificFrameAnimationAudioPlayer(
                    ["assets/sounds/Footsteps/Stone/stone_walk_1.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_2.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_3.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_4.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_5.wav"
                    ], true, 4)),
            new SpriteSheetAnimation(ANIMATION_TYPES.RUN, "assets/img/enemies/Skeleton_Warrior/run.png", 8, 60, true, 1000,
                new SpecificFrameAnimationAudioPlayer(
                    ["assets/sounds/Footsteps/Stone/stone_run_1.wav",
                        "assets/sounds/Footsteps/Stone/stone_run_2.wav",
                        "assets/sounds/Footsteps/Stone/stone_run_3.wav",
                        "assets/sounds/Footsteps/Stone/stone_run_4.wav",
                        "assets/sounds/Footsteps/Stone/stone_run_5.wav"
                    ], true, 4)),
            new SpriteSheetAnimation(ANIMATION_TYPES.ATTACK, "assets/img/enemies/Skeleton_Warrior/attack_1.png", 5, 60, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_attack_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_3.wav"
                    ], true, 0),
                new GenericRange(4, 5)),
            new SpriteSheetAnimation(ANIMATION_TYPES.BLOCK, "assets/img/enemies/Skeleton_Warrior/protect.png", 1, 60),
            new SpriteSheetAnimation(ANIMATION_TYPES.HURT, "assets/img/enemies/Skeleton_Warrior/hurt.png", 2, 60, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/hurt/bone_break_1.mp3",
                        "assets/sounds/hurt/bone_break_2.mp3",
                        "assets/sounds/hurt/bone_break_3.mp3",
                        "assets/sounds/hurt/bone_break_4.mp3",
                    ], true, 0
                )),
            new SpriteSheetAnimation(ANIMATION_TYPES.REPELLED, "assets/img/enemies/Skeleton_Warrior/hurt.png", 2, 60, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_blocked_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_3.wav"
                    ], true, 0)),
            new SpriteSheetAnimation(ANIMATION_TYPES.DEAD, "assets/img/enemies/Skeleton_Warrior/dead.png", 4, 60, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/death/skeleton_death.mp3"], true, 0)
            ));

        this.idle();
    }

    update(elapsedMilliseconds) {
        super.update(elapsedMilliseconds);

        if (!this.checkIsDead()) {
            if (this.checkTargetEntityIsLeftFromMeleeAttackRange()) {
                this.walkLeft(elapsedMilliseconds);
            } else if (this.checkTargetEntityIsRightFromMeleeAttackRange()) {
                this.walkRight(elapsedMilliseconds);
            }
            else if (!this.targetEntity.checkIsDead() && this.checkCanAttack()) {
                this.meleeAttack();
            }
            else {
                this.idle();
            }
        }
    }
}
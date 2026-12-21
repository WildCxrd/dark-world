class SkeletonArcher extends Enemy {
    ATTACK_COOLDOWN_MILLISECONDS = 3000;
    aggroRange = 400;
    shotArrows = [];

    constructor(name, positionX, positionY, targetEntity) {
        const stats = new Stats(20, 10, 5, 20, 100, 300);
        super(name, positionX, positionY, 65, 40, stats, targetEntity);

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/enemies/Skeleton_Archer/Idle.png", 7, 60, true),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/enemies/Skeleton_Archer/Walk.png", 8, 60, true, 1000,
                new SpecificFrameAnimationAudioPlayer(
                    ["assets/sounds/Footsteps/Stone/stone_walk_1.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_2.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_3.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_4.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_5.wav"
                    ], true, 4)),
            new SpriteSheetAnimation(ANIMATION_TYPES.ATTACK, "assets/img/enemies/Skeleton_Archer/Attack_1.png", 5, 60, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_attack_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_3.wav"
                    ], true, 0),
                new GenericRange(4, 5)),
            new SpriteSheetAnimation(ANIMATION_TYPES.HURT, "assets/img/enemies/Skeleton_Archer/Hurt.png", 2, 60, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/hurt/bone_break_1.mp3",
                        "assets/sounds/hurt/bone_break_2.mp3",
                        "assets/sounds/hurt/bone_break_3.mp3",
                        "assets/sounds/hurt/bone_break_4.mp3",
                    ], true, 0
                )),
            new SpriteSheetAnimation(ANIMATION_TYPES.RANGED_ATTACK, "assets/img/enemies/Skeleton_Archer/Shot_1.png", 15, 60, false, 1000, null, null, this.shootArrow.bind(this), 13),
            new SpriteSheetAnimation(ANIMATION_TYPES.REPELLED, "assets/img/enemies/Skeleton_Archer/Hurt.png", 2, 60, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_blocked_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_3.wav"
                    ], true, 0)),
            new SpriteSheetAnimation(ANIMATION_TYPES.DEAD, "assets/img/enemies/Skeleton_Archer/Dead.png", 5, 60, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/death/skeleton_death.mp3"], true, 0)
            ));

        this.idle();
    }

    update(elapsedMilliseconds) {
        this.currentDirection = this.getDirectionToTarget();
        super.update(elapsedMilliseconds);
        this.shotArrows.forEach(arrow => arrow.update(elapsedMilliseconds));

        if (!this.checkIsDead()) {
            if (!this.targetEntity.checkIsDead() && this.checkTargetIsWithinAggroRange() && this.checkCanAttack()) {
                if (this.checkTargetIsWithinMeleeAttackRange()) {
                    this.meleeAttack()
                }
                else {
                    this.rangedAttack();
                }
            }
            else {
                this.idle();
            }
        }
    }

    draw(ctx) {
        this.shotArrows.forEach(arrow => arrow.draw(ctx));
        super.draw(ctx);
    }

    shootArrow() {
        const startHeight = this.hitbox.bottomLeftPoint.y - 72;
        this.shotArrows.push(new Arrow(this.positionX, startHeight, "assets/img/enemies/Skeleton_Archer/Arrow.png", this.currentDirection, this.showDebugBoxes));
    }

    deleteArrow(arrow) {
        const arrowIndex = this.shotArrows.indexOf(arrow);
        this.shotArrows.splice(arrowIndex, 1);
    }
}
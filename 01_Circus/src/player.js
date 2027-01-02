export default class Player {
    constructor(scene, x, y) {
        this.scene = scene;
        this.clownOffsetY = -48;

        this.speed = 150;
        this.jumpForce = 450;
        this.isMoving = false;
        this.isJumping = false;

        this.cursors = this.scene.input.keyboard.createCursorKeys();
        
        // León
        this.lion = this.scene.physics.add.sprite(x, y, 'lion');
        this.lion.setScale(3);
        this.lion.setFrame(2);

        // Payaso
        this.clown = this.scene.physics.add.sprite(x, y - 48, 'clown');
        this.clown.setScale(3);

        this.clown.body.setAllowGravity(false);

        this.syncBodies();
    }

    syncBodies() {
        // Sincronizar posición del payaso
        this.clown.setPosition(
            this.lion.x,
            this.lion.y + this.clownOffsetY
        );

        // Sincronizar velocidad horizontal
        this.clown.setVelocityX(this.lion.body.velocity.x);

        // Sincronizar velocidad vertical
        this.clown.setVelocityY(this.lion.body.velocity.y);
    }

    setMoving(moving) {
        if (this.isMoving !== moving) {
            this.isMoving = moving;

            if (moving) {
                this.lion.anims.play('lion_run');
            } else {
                this.lion.anims.stop();
                this.clown.anims.stop();

                this.lion.setFrame(2);
                this.clown.setFrame(0);
            }
        }
    }

    preUpdate(t, dt) {
        this.syncBodies();

        const left = this.cursors.left.isDown;
        const right = this.cursors.right.isDown;
        const up = this.cursors.up.isDown;

        if (!this.isJumping) {
            if (up) {
                this.lion.setVelocityY(-this.jumpForce);

                this.lion.anims.stop();

                this.lion.setFrame(0);
                this.clown.setFrame(1);
                this.isJumping = true;
            }

            if (right) {
                this.lion.setVelocityX(this.speed);
            } else if (left) {
                this.lion.setVelocityX(-this.speed / 2);
            } else {
                this.lion.setVelocityX(0);
            }

            this.setMoving(left || right);
        } else {
            if (this.lion.body.velocity.y === 0) {
                if (!this.isMoving) this.lion.setFrame(2);
                else this.lion.anims.play('lion_run');

                this.clown.setFrame(0);
                this.isJumping = false;
            }
        }
    }

    die() {
        // Las animación de correr (o de salto) del león se paran
        this.lion.anims.stop();

        // Y se pone el león y el jugador al 'frame' de "muerte"
        this.lion.setFrame(3);
        this.clown.setFrame(4);
    }
}
export default class Vase extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'vase');
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);

        this.setScale(3);
        this.body.setCollideWorldBounds(true);

        this.anims.play('vase_fire');
    }
}
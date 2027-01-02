export default class Vase extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'vase');

        // Añadimos el jarrón a la escena visual y física
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);

        // Establecemos el origen en el centro
        this.setOrigin(0.5, 1);

        // Escalamos el sprite según el enunciado
        this.setScale(3);

        // Lo condicionamos al mundo físico que lo rodea
        this.body.setCollideWorldBounds(true);
        this.body.setAllowGravity(true);

        // Y activamos su animación por defecto de jarrón "en llamas"
        this.anims.play('vase_fire');
    }
}
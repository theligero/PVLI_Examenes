export default class Boot extends Phaser.Scene {
    constructor() {
        super({ key: 'boot' });
    }

    /**
     * Carga los sprites, sonidos y derivados que se necesitan en la escena
     */
    preload() {
        // Sprites
        this.load.image('stars', 'assets/sprites/stars.png');

        // Sonidos
        this.load.audio('menu', 'assets/sounds/menu.mp3');
    }

    /**
     * Se crean las animaciones del jugador...
     */
    create() {
        this.scene.start('menu');
    }
}
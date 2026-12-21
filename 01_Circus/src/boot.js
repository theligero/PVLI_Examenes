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
        this.load.image('background', 'assets/sprites/background.png');

        // Spritesheets
        this.load.spritesheet('clown', 'assets/sprites/clown.png', { frameWidth: 16, frameHeight: 24 });
        this.load.spritesheet('lion', 'assets/sprites/lion.png', { frameWidth: 36, frameHeight: 16 });

        // Sonidos
        this.load.audio('menu', 'assets/sounds/menu.mp3');
        this.load.audio('stage', 'assets/sounds/stage.mp3');
    }

    /**
     * Se crean las animaciones del jugador...
     */
    create() {
        this.scene.start('menu');
    }
}
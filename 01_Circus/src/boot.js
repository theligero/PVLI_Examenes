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
        this.load.spritesheet('vase', 'assets/sprites/fire.png', { frameWidth: 25, frameHeight: 31 });

        // Sonidos
        this.load.audio('menu', 'assets/sounds/menu.mp3');
        this.load.audio('stage', 'assets/sounds/stage.mp3');
        this.load.audio('failure', 'assets/sounds/failure.mp3');
        this.load.audio('final', 'assets/sounds/final.wav');
    }

    /**
     * Se crean las animaciones del jugador...
     */
    create() {
        this.anims.create({
            key: 'clown_salute',
            frames: this.anims.generateFrameNumbers('clown', { start: 2, end: 3 }),
            frameRate: 4,
            repeat: -1
        });

        this.anims.create({
            key: 'lion_run',
            frames: this.anims.generateFrameNumbers('lion', { start: 0, end: 2 }),
            frameRate: 6,
            repeat: -1
        });

        this.anims.create({
            key: 'vase_fire',
            frames: this.anims.generateFrameNumbers('vase', { start: 0, end: 1 }),
            frameRate: 4,
            repeat: -1
        });

        this.highscore = 0;
        this.scene.start('menu', { highscore: 0 });
    }
}
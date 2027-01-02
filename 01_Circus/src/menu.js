export default class Menu extends Phaser.Scene {
    constructor() {
        super({ key: 'menu'});
    }

    init(data) {
        this.highscore = data.highscore;
    }

    create() {
        this.menuMusic = this.sound.add('menu', { loop: true });
        this.menuMusic.play();

        this.add.text(this.scale.width / 2, 200, 'CIRCUS', {
            fontFamily: 'arcade_classic', fontSize: '46px', color: '#ffffff'
        }).setOrigin(0.5);

        this.add.image(this.scale.width / 2, 200, 'stars')
            .setOrigin(0.5)
            .setScale(3.5);


        this.add.text(this.scale.width / 2, 385, 'EASY', {
            fontFamily: 'arcade_classic', fontSize: '30px', color: '#ffffff'
        })
            .setOrigin(0.5)
            .setInteractive()
                .on('pointerdown', () => {
                    this.changeScene(50);
                });

        this.add.text(this.scale.width / 2, 450, 'NORMAL', {
            fontFamily: 'arcade_classic', fontSize: '30px', color: '#ffffff'
        })
            .setOrigin(0.5)
            .setInteractive()
                .on('pointerdown', () => {
                    this.changeScene(100);
                });

        this.add.text(this.scale.width / 2, 515, 'HARD', {
            fontFamily: 'arcade_classic', fontSize: '30px', color: '#ffffff'
        })
            .setOrigin(0.5)
            .setInteractive()
                .on('pointerdown', () => {
                    this.changeScene(200);
                });
    }

    changeScene(amount) {
        this.scene.start('level', { length: amount, highscore: this.highscore });
        this.menuMusic.stop();
    }
}
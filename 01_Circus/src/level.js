export default class Level extends Phaser.Scene {
    constructor() {
        super({ key: 'level'});
    }

    init(data) {
        this.length = data.length;
    }

    create() {
        this.num = this.length / 10;

        for (let i = 0; i < this.num; ++i) {
            this.add.image(800 * i - 100, this.scale.height, 'background')
                .setOrigin(0, 1);

            var temp_num = this.length - i * 10;

            this.add.rectangle(800 * i + 125, this.scale.height - 50, 125, 50, '#000000')
                .setStrokeStyle(3, 0xff0000, 1);

            this.add.text(800 * i + 125, this.scale.height - 50, temp_num + 'M', {
                fontFamily: 'arcade_classic', fontSize: '25px', color: '#ff0000',
            })
                .setOrigin(0.5);
        }

        this.levelMusic = this.sound.add('stage', { loop: true });
        this.levelMusic.play();
    }    
}
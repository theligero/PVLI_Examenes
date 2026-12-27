import Player from "./player.js";
import Vase from "./vase.js";

export default class Level extends Phaser.Scene {
    constructor() {
        super({ key: 'level'});
    }

    init(data) {
        this.length = data.length;
    }

    create() {
        this.cameras.main.setBounds(0, 0, 4000, 4000);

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

        this.physics.world.setBounds(0, 0, 4000, 600);

        this.player = new Player(this, 150, this.scale.height - 150);

        const floor = this.add.zone(2000, this.scale.height - 120, 4000, 10);
        this.physics.add.existing(floor, true);
        this.physics.add.collider(this.player.lion, floor);
        this.physics.add.collider(this.player.clown, floor);

        this.levelMusic = this.sound.add('stage', { loop: true });
        this.levelMusic.play();

        this.vase = new Vase(this, 350, this.scale.height - 150);
    }

    update(t, dt) {
        this.player.preUpdate(t, dt);

        const camera = this.cameras.main;

        camera.scrollX = this.player.lion.x - 150;
    }
}
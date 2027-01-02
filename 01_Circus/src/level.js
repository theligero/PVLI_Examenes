import Player from "./player.js";
import Vase from "./vase.js";

export default class Level extends Phaser.Scene {
    constructor() {
        super({ key: 'level'});
    }

    init(data) {
        this.length = data.length;
        this.highscore = data.highscore;
    }

    create() {
        // Establecemos los límites de la cámara
        this.cameras.main.setBounds(0, 0, 4000, 4000);
        this.score = this.length * 100;
        this.elapsed = 0;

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

        // Establecemos los límites del mundo físico
        this.physics.world.setBounds(0, 0, 4000, this.scale.height);

        // Añadimos el jugador
        this.player = new Player(this, 150, this.scale.height - 150);

        // Añadimos un suelo a la altura pedida por el enunciado
        const floor = this.add.zone(2000, this.scale.height - 120, 4000, 10);
        this.physics.add.existing(floor, true);
        this.physics.add.collider(this.player.lion, floor); // y lo hacemos colisionar con
        this.physics.add.collider(this.player.clown, floor); // el jugador

        // Añadimos las melodías del nivel y de victoria / derrota
        this.levelMusic = this.sound.add('stage', { loop: true });
        this.failureMusic = this.sound.add('failure', { loop: false });
        this.levelMusic.play(); // y reproducimos la del nivel

        // Añadimos el primer jarrón (de muchos)
        this.vase = new Vase(this, 350, this.scale.height - 125);
        this.physics.add.collider(this.vase, floor); // y lo añadimos como collider del suelo

        // En el caso de que el jugador (o bien el leon o el payaso) colisione con el jarrón
        this.physics.add.overlap(this.player.lion || this.player.clown, this.vase, () => {
            this.physics.pause(); // Las físicas se paran
            this.levelMusic.stop(); // La música del nivel se para
            this.failureMusic.play(); // Se inicia la melodía de derrota
            this.player.die(); // Y se llama a la función de muerte del jugador

            // Una vez finaliza la melodía de derrota
            this.failureMusic.once('complete', () => {
                this.scene.start('menu'); // Se vuelve al menú inicial
            });
        });

        // Añadimos el texto del récord total
        this.highScoreText = this.add.text(this.scale.width / 2, 75, 'highscore: ' + this.highscore, {
            fontFamily: 'arcade_classic', fontSize: '17px', color: '#ff0000'
        })
            .setOrigin(0.5)
            .setScrollFactor(0);

        // Y el del récord individual
        this.scoreText = this.add.text(this.scale.width / 2, 105, 'score: ' + this.score, {
            fontFamily: 'arcade_classic', fontSize: '17px', color: '#ffffff'
        })
            .setOrigin(0.5)
            .setScrollFactor(0);
    }

    update(t, dt) {
        this.player.preUpdate(t, dt);
        this.elapsed += dt;

        if (this.elapsed >= 1000) {
            this.elapsed = 0;
            this.score -= 50;
            this.scoreText.setText("score: " + this.score);
        }

        const camera = this.cameras.main;

        camera.scrollX = this.player.lion.x - 150;
    }
}
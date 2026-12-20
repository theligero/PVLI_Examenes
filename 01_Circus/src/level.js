export default class Level extends Phaser.Scene {

    constructor() {
        super({ key: 'level'});
    }

    create() {
        this.add.text(this.scale.width / 2, 200, 'LEVEL', {
            fontFamily: 'arcade_classic', fontSize: '46px', color: '#ffffff'
        }).setOrigin(0.5);
    }    
}
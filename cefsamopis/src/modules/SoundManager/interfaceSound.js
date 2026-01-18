import { Howl } from "../Library/howler";

const interfaceSound = function (name, volume) {
    // const url = app.config.globalProperties.$getAssetPath('sounds/interface/' + name + ".ogg");
    const url = "http://146.59.52.67/clouding/sounds/Interface/" + name + ".ogg";

    var sound = new Howl({
        src: url,
        loop: false,
        volume: volume,

        onload: function () {
            this.play();
        },
        onend: function () {
            sound.stop();
            sound.unload();
        },
    });
}

export default interfaceSound;
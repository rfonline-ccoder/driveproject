var SoundManager = {
    _2dSoundsData: {
        "intro": "./assets/sounds/intro.mp3",  
    },

    _2dSounds: {},
    Play2D(id, volume, isLooped) {
        var link = SoundManager._2dSoundsData[id];
        if (typeof(link) === 'undefined') return;

        var sound = new Pz.Sound(link, () => {
            sound.volume = volume;
            sound.loop = isLooped;
            
            sound.play();
        });

        SoundManager._2dSounds[id] = sound;
    },

    Stop2D(id, release) {
        var sound = SoundManager._2dSounds[id];
        if (!sound) return;

        sound.release = release;
        sound.stop();
        delete SoundManager._2dSounds[id];
    },

    /* ******* 3D Звук ******* */
    // Честно, я очень заебался

    _3dSounds: {}, 
    Play3D(id, link, volume, isLooped, seek) {
        var sound = new Pizzicato.Sound(link, () => {
            sound.volume = volume;
            sound.loop = isLooped;
            
            sound.play(0, seek);
        });

        var lowPassFilter = new Pizzicato.Effects.LowPassFilter({
            frequency: 600,
            peak: 10
        });

        sound._soundMngrExtra = {};
        sound._soundMngrExtra.lowpassEffect = lowPassFilter;
        sound._soundMngrExtra.isLowpassEnabled = false;

        var stereoPanner = new Pizzicato.Effects.StereoPanner({ pan: 0 });
        sound.addEffect(stereoPanner);

        sound.on("end", () => RAGE.Server('server.soundManager.tryStop', id));

        SoundManager._3dSounds[id] = sound;
    },

    Stop3D(id) {
        var sound = SoundManager._3dSounds[id];
        if (!sound) return;

        sound.stop();
        delete SoundManager._3dSounds[id];
    },

    UpdateSound3d(id, volume, pan, useLowpassEffect, strength) {
        var sound = SoundManager._3dSounds[id];
        if (typeof(sound) === 'undefined') return;

        if (sound._soundMngrExtra.isLowpassEnabled != useLowpassEffect) {
            sound._soundMngrExtra.isLowpassEnabled = useLowpassEffect;
            if (useLowpassEffect) 
                sound.addEffect(sound._soundMngrExtra.lowpassEffect)
            else
                sound.removeEffect(sound._soundMngrExtra.lowpassEffect)
        }

        sound.volume = volume;

        var panning = sound.effects.find(x => x.pan !== undefined);
        if (panning)
            panning.pan = pan;

        var lowPass = sound.effects.find(x => x.filterNode !== undefined && x.filterNode.type === 'lowpass');
        if (lowPass && lowPass.frequency != strength)
            lowPass.frequency = strength;
    },

    SetLoop3d(id, state) {
        var sound = SoundManager._3dSounds[id];
        if (typeof(sound) === 'undefined') return;

        sound.loop = state;
    },

    SetPaused3d(id, state) {
        var sound = SoundManager._3dSounds[id];
        if (!sound) return;
        
        state == true ? sound.pause() : sound.play();
    },

    SetMuted3d(id, state) {
        var sound = SoundManager._3dSounds[id];
        if (!sound) return;

        if (state) {
            sound._tempVolume = sound.volume;
            sound.volume = 0;
        }
        else {
            sound.volume = sound._tempVolume;
        }
    },

    GetTimeData3D(name) {
        var sound3d = SoundManager._3dSounds[name];
        if (typeof(sound3d) === 'undefined' || sound3d == null) return { Current: 0, Max: 1 };

        return { Current: sound3d.paused ? sound3d.offsetTime : sound3d.getRawSourceNode().context.currentTime - sound3d.lastTimePlayed, Max: sound3d.getRawSourceNode().buffer.duration };
    },
}

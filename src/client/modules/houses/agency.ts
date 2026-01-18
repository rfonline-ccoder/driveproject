// import { RageEvents } from '../../declaration/client';

class AgencyInteraction {
    private isInAgencyShape: boolean = false;

    constructor() {
        this.init();
    }

    private init() {
        mp.keys.bind(69, true, this.handleAgencyInteraction); // Клавиша "E"
        
        // Обработчики входа и выхода из колшейпа
        mp.events.add('playerEnterColshape', this.onEnterColshape);
        mp.events.add('playerExitColshape', this.onExitColshape);
    }

    private onEnterColshape = (colshape: ColshapeMp) => {
        if ((colshape as any).isAgencyShape) {
            this.isInAgencyShape = true;
        }
    }

    private onExitColshape = (colshape: ColshapeMp) => {
        if ((colshape as any).isAgencyShape) {
            this.isInAgencyShape = false;
        }
    }

    private handleAgencyInteraction = () => {
        if (this.isInAgencyShape) {
            mp.events.callRemote('agency:openInterface');
        }
    }
}

const agencyInteraction = new AgencyInteraction();
export default agencyInteraction; 
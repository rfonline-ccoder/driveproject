import './style.less';
import React, {Component} from 'react';

// Import SVG files
const svgsModules = import.meta.glob("./images/svg/*.svg", { eager: true });
const svgs: Record<string, string> = {};
for (const path in svgsModules) {
  const match = path.match(/([^/\\]+)\.svg$/);
  const name = match ? match[1] : '';
  if (name) {
    svgs[name] = (svgsModules[path] as { default: string }).default;
  }
}
import {CustomEvent} from '../../modules/custom.event';
import {CustomEventHandler} from '../../../shared/custom.event';
import {BR_COMMANDS_COLOR} from "../../../shared/battleroyale";

const MAX_KILL_LIST = 5;

export class HudPubg extends Component<{}, {
    show: boolean,
    death: number, 
    alive: number,
    killist?: Array<{killer: string, killed:string}>,
    friends?: Array<{player:string, hp: number, arm: number}>
}> {
    ev: CustomEventHandler;
    ev2: CustomEventHandler;
    ev3: CustomEventHandler;
    ev4: CustomEventHandler;
    mgTime: NodeJS.Timeout;

    constructor(props: any) {
        super(props);

        this.state = {
            show: false,
            death: 0,
            alive: 0,
            killist: [
                // {killer: 'Player Name', killed: 'Player Name'},
            ],
            friends: [
                // {player: 'Player Name', hp: 100, arm: 50},
                // {player: 'Player Name', hp: 100, arm: 50}
            ]
        }
        this.ev = CustomEvent.register('hud:pubg', (death: number, alive: number) => {
            this.setState({show: true, death, alive});
        })
        this.ev2 = CustomEvent.register('hud:pubgkill', (killer: string, killed: string, alive: number) => {
            let killist = this.state.killist;
            killist.push({killer, killed});
            this.setState({
                killist,
                friends: this.state.friends.filter((d) => d.player !== killed),
                alive
            });
        });
        this.ev3 = CustomEvent.register('hud:pubghide', () => {
            this.setState({show: false, killist: [], friends: []});
        })
        this.ev4 = CustomEvent.register('hud:pubgfriends', (data: {player: string, hp: number, arm: number}[]) => {
            this.setState({friends: data});
        })
    }

    componentWillUnmount() {
        if (this.ev) this.ev.destroy();
        if (this.ev2) this.ev2.destroy();
        if (this.ev3) this.ev3.destroy();
        if (this.ev4) this.ev4.destroy();
    }

    render() {
        if (!this.state.show) return null;
        return <>
            <section className="section-fight">
                <div className="battleroyal-compas-shadow"/>
                <div className="battleroyal-compas-info-team">
                    {this.state.friends.map((data, id) => {
                        return <div key={id}>
                            <p>{data.player}</p>
                            <div className="hparmorline flex-line right">
                                {data.arm > 0 ?
                                    <div>
                                        <div className="progress-battleroyal"><i style={{width: `${data.arm}%`}}/>
                                        </div>
                                        <img src={svgs['shield']} alt=""/>
                                    </div> : null
                                }
                                <div>
                                    <div className="progress-battleroyal"><i style={{width: `${data.hp}%`}}/></div>
                                    <img src={svgs['love']} alt=""/>
                                </div>
                            </div>
                            <i style={{background: `rgb(${BR_COMMANDS_COLOR[id][1]}, ${BR_COMMANDS_COLOR[id][2]}, ${BR_COMMANDS_COLOR[id][3]})`}}/>
                        </div>
                    })}
                </div>
                <div className="compas-info-line">
                    <div className="battleroyal-compas-info">
                        <p>Убийств</p>
                        <p className="battleroyal-compas-info-size">{this.state.death}</p>
                        <img src={svgs['death-white']} alt=""/>
                    </div>
                    <i className="phantom-compas"/>
                    <div className="battleroyal-compas-info">
                        <img src={svgs['man']} alt=""/>
                        <p className="battleroyal-compas-info-size">{this.state.alive}</p>
                        <p>Осталось</p>
                    </div>
                </div>
                <div className="killist-wrapper-pubg">
                    <ul>
                        {this.state.killist.map((data, id) => {
                            if (id < this.state.killist.length - MAX_KILL_LIST) return null;
                            return <li key={id}>
                                <p>{data.killer}</p>
                                <i/>
                                <p>{data.killed}</p>
                            </li>
                        })}
                    </ul>
                </div>
            </section>
        </>
    }
}
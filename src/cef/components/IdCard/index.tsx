import { LangString } from "../../modules/lang";
import React, {Component} from "react";
import exit from "./assets/exit.svg";

import "./assets/style.less"
import {CEF} from "../../modules/CEF";
import Draggable from "react-draggable";


export class IdCardBlock extends Component<{ level: number, userid: number, house?: string, id: number, serial?: string, name?: string, male?: boolean, partner?: string, onClose: (e: number) => void, age: number }, {}> {

    constructor(props: any) {
        super(props);
    }
    image() {
        return CEF.getSignatureURL(`idcard_${this.props.userid}`)
    }
    plural = (n: number, str1: string, str2: string, str5: string) => {
        return `${n} ${(((n % 10) == 1) && ((n % 100) != 11)) ? (str1) : (((((n % 10) >= 2) && ((n % 10) <= 4)) && (((n % 100) < 10) || ((n % 100) >= 20))) ? (str2) : (str5))}`
    }
    render() {
        return (<>
            <Draggable key={`dr_${this.props.id}`}>
                <div key={`drb_${this.props.id}`} className="passport_main">
                    <div className="passport_box">
                        <div className="passport_head">
                            <span>{LangString("components.IdCard.index.903ff58a7594b495c9ca002207fd2ca1")}</span>
                            <img src={exit} onClick={() => this.props.onClose(this.props.id)} />
                        </div>
                        <div className="passport_container">
                            <div className="passport_name">{this.props.name.replace(" ", "\n")}</div>
                            <div className="passport_number">№{this.props.serial} #{this.props.userid}</div>
                            <div className="passport_info">
                                <div>{LangString("components.IdCard.index.5d686a2f0057c8baca705eedf9275cd2")} {this.plural(this.props.level, LangString("components.IdCard.index.bce8d8c6eb96b0e71aaa9ce337a74406"), LangString("components.IdCard.index.3e2aac901244a06b872a5ec833f132cd"), LangString("components.IdCard.index.3e2aac901244a06b872a5ec833f132cd"))}</div>
                                <div>{this.plural(this.props.age, LangString("components.IdCard.index.1163e95c4a3f4b9aca1398f62f28ec46"), LangString("components.IdCard.index.3783bc01f8a521b0fcc8398af49c44eb"), LangString("components.IdCard.index.949cd124baac904ca078448dbd9bf0be"))}</div>
                                <div>{this.props.partner ? ((this.props.male ? LangString("components.IdCard.index.eb4c716666e88a8698f8a6db6a9c3313") : LangString("components.IdCard.index.2a1d2c534cd01f7396d40ddc276190f0")) + this.props.partner) : (this.props.male ? LangString("components.IdCard.index.3647916963d4b625583d14e57c219919") : LangString("components.IdCard.index.3647916963d4b625583d14e57c219919"))}</div>
                                <div>{this.props.house || LangString("components.IdCard.index.d3b9aab971dcf6bab68dd19a6b778360")}</div>
                            </div>
                            <div className="passport_sign"> {this.image().length > 0 ? <img src={this.image()} /> : ""}</div>
                        </div>
                    </div>
                </div>
            </Draggable>
        </>);
    }
}


import { LangString } from "../../modules/lang";
// input не смог потестить
import React, {Component} from "react";

import "./style.less";
import exitIcon from "./assets/images/exitIcon.svg";
import backIcon from "./assets/images/backIcon.svg";

import background from "./assets/images/registration/background.png";
import leftImage from "./assets/images/registration/leftImage.png";
import pointIcon from "./assets/images/registration/pointIcon.svg";

import flyingNumbers from "./assets/images/first/flyingNumbers.png";
import leftButton from "./assets/images/first/left.png";
import rightButton from "./assets/images/first/right.png";

import car from "./assets/images/order/car.png";
import table from "./assets/images/order/table.png";
import coin from "./assets/images/order/coin.svg";
import {CustomEvent} from "../../modules/custom.event";
import {CEF} from "../../modules/CEF";
import {systemUtil} from "../../../shared/system";


export class NumberPlate extends Component<{}, {
    frame: number,
    activeType: number,
    numberPlate: string
}> {
    constructor(props: any) {
        super(props);

        this.state = {
            frame: 0,
            activeType: 0,
            numberPlate: ""
        }
        this.formatNumberInput = this.formatNumberInput.bind(this)
    }

    formatNumberInput(e: any): void {
        let value = e.target.value;
        this.setState({
            ...this.state,
            numberPlate: systemUtil.filterInput(value)
        })
    }

    changeFrame(frame: number):void {
        this.setState({frame});
    }

    changeActiveType(activeType: number):void {
        this.setState({activeType})
    }

    exit():void {
        CEF.gui.setGui(null);
    }

    back(): void {
        if (this.state.activeType !== 0) this.changeActiveType(0);
        this.changeFrame(0);
    }

    buyNumber(isDonate: boolean):void {
        if (isDonate) {
            if (this.state.numberPlate.length > 8) return CEF.alert.setAlert("error", LangString("components.NumberPlate.NumberPlate.0aa6f83ebb06f4c9d2e97779514b4b02"));
            if (!/^[a-zA-Z0-9 ]{1,8}$/.test(this.state.numberPlate)) 
                return CEF.alert.setAlert("error", LangString("components.NumberPlate.NumberPlate.c983e800d944f9a6e0447c68bbe20eaf"));
            CustomEvent.triggerServer("vehiclenumber:buyDonate", this.state.numberPlate)
        }else{
            if (this.state.activeType === 0) return; // не выбрал тип номера
            CustomEvent.triggerServer("vehiclenumber:buy", this.state.activeType - 1)
        }
    }

    render() {
        return <>
            {
                this.state.frame === 0 &&
                <div className='numbers-first'>
                    <img src={flyingNumbers} className="numbers-first__img" alt=""/>
                    <div className="exit" onClick={() => this.exit()}>
                        <div className="exit-icon">
                            <img src={exitIcon} alt="#"/>
                        </div>
                        <div className="exit__title">
                            {LangString("components.NumberPlate.NumberPlate.8491878586e6b946c43b18dcfaa2391e")}
                        </div>
                    </div>
                    <div className="numbers-first-left" onClick={() => this.changeFrame(1)}>
                        <img src={leftButton} alt=""/>
                        <div className="numbers-first__shadow"/>
                        <span>{LangString("components.NumberPlate.NumberPlate.2a5f7f044ba27e9aa7b4770dd26cc345")} <br/>{LangString("components.NumberPlate.NumberPlate.cb1ddf5f9a72a7ec617746815345bf4f")}</span>
                    </div>
                    <div className="numbers-first-right" onClick={() => this.changeFrame(2)}>
                        <img src={rightButton} alt=""/>
                        <div className="numbers-first__shadow"/>
                    </div>
                </div>
            }
            {
                this.state.frame === 1 &&
                <div className='numbers-registration'>
                    <img src={background} className="numbers-registration__background" alt=""/>
                    <img src={leftImage} className="numbers-registration__leftImage" alt=""/>
                    <div className="exit" onClick={() => this.back()}>
                        <div className="exit-icon">
                            <img src={backIcon} alt="#"/>
                        </div>
                        <div className="exit__title">
                            {LangString("components.NumberPlate.NumberPlate.f7b8be094e0421e5d49e3687a9dec0d7")}
                        </div>
                    </div>
                    <div className="numbers-registration-content">
                        <h1>{LangString("components.NumberPlate.NumberPlate.ec4d70a1b11e3328f7bc92769c979688")}</h1>
                        <h2>{LangString("components.NumberPlate.NumberPlate.e44de35e613f24fe4b053b2315093510")}</h2>
                        <div className={`numbers-registration-content-select ${this.state.activeType === 1 ? "numbers-select-active" : ""}`} onClick={() => this.changeActiveType(1)}>
                            <span>{LangString("components.NumberPlate.NumberPlate.345d55b3d096aecc35832b8e97db5cca")} </span>
                            <span>{LangString("components.NumberPlate.NumberPlate.073e3416c931dcd07d6f786511b0eef8")}</span>
                        </div>
                        <div className={`numbers-registration-content-select ${this.state.activeType === 2 ? "numbers-select-active" : ""}`} onClick={() => this.changeActiveType(2)}>
                            <span>{LangString("components.NumberPlate.NumberPlate.a32b9b01dd5bc8cf6cc2601db14d699b")} </span>
                            <span>{LangString("components.NumberPlate.NumberPlate.f60ef3020d6c401154d2450468189d17")}</span>
                        </div>
                        <div className={`numbers-registration-content-select ${this.state.activeType === 3 ? "numbers-select-active" : ""}`} onClick={() => this.changeActiveType(3)}>
                            <span>{LangString("components.NumberPlate.NumberPlate.3bfc2cb926ca4bb931b37bbb58cd2186")} </span>
                            <span>{LangString("components.NumberPlate.NumberPlate.4f511704ff66d459ea55dbee7bc303d3")}</span>
                        </div>
                        <hr/>
                        <div className="numbers-registration-content-description">
                            <img src={pointIcon} alt=""/>
                            <div>{LangString("components.NumberPlate.NumberPlate.585eadd264d48003ec1d898ac3e3bf6d")}</div>
                        </div>
                        <div className={`numbers-registration-content__button ${this.state.activeType !== 0 ? "numbers-button-active" : ""}`} onClick={ () => this.buyNumber(false)}>
                            {LangString("components.NumberPlate.NumberPlate.4983f5791268968937b4a8af566cca40")}
                        </div>
                    </div>
                </div>
            }
            {
                this.state.frame === 2 &&
                <div className='numbers-order' style={{backgroundImage: `url(${background})`}}>
                    <div className="exit" onClick={() => this.back()}>
                        <div className="exit-icon">
                            <img src={backIcon} alt="#"/>
                        </div>
                        <div className="exit__title">
                            {LangString("components.NumberPlate.NumberPlate.8e39073a62fd23148b13f1bb1b23cfd1")}
                        </div>
                    </div>
                    <div className="numbers-order-content">
                        <img src={car} className="numbers-order-content__car" alt=""/>
                        <div className="numbers-order-content__title">
                            {LangString("components.NumberPlate.NumberPlate.f7666f67756561a00a634fde9d8fea2b")}
                        </div>
                        <div className="numbers-order-content__description">
                            <img src={pointIcon} alt=""/>
                            {LangString("components.NumberPlate.NumberPlate.b1ee63fd920bab5332a318cb579ee4da")}
                        </div>
                        <div className="numbers-order-content-table">`
                            <img src={table} alt=""/>
                            <input value={this.state.numberPlate} onChange={this.formatNumberInput}/>
                        </div>
                        <div className="numbers-order-content-price">
                            <img src={coin} alt=""/>
                            <span>{LangString("components.NumberPlate.NumberPlate.e6d223883d584923afa72b84effabf63")}</span>
                            <div className="numbers-order-content-price__button" onClick={() => this.buyNumber(true)}>
                                {LangString("components.NumberPlate.NumberPlate.068f81d963c9bddc799fa8933dafcfad")}
                            </div>
                        </div>
                    </div>
                </div>
            }
        </>
    }
}
import { LangString } from "../../modules/lang";
import React, {Component} from "react";

import "./style.less";

import closeIcon from "./assets/closeIcon.svg"

import carBackground from "./assets/carBackground.png"
import sparksBackground from "./assets/sparksBackground.png"
import tireTracksBackground from "./assets/tireTracksBackground.png"

import keyIcon from "./assets/key.svg"
 
import {CustomEvent} from "../../modules/custom.event";
import {CEF} from "../../modules/CEF";

interface rentVehicle {
    id: number
    name: string,
    cost: number
}

export class CarSharing extends Component<{}, {
    vehicles: rentVehicle[],
    rentedVehicle: rentVehicle,
}>{
    constructor(props: any) {
        super(props);
        this.state = {
            vehicles: [

            ],

            rentedVehicle: null
        }

        CustomEvent.register("carSharing:open", (availableCars: { id: number, name: string, cost: number }[], rentedCar: { id: number, name: string, cost: number }) => {
            this.setState({
                rentedVehicle: rentedCar,
                vehicles: availableCars
            })
        })
    }

    startRent(id: number) {
        CustomEvent.triggerServer("carSharing:rent", id)
    }
    
    close(): void {
        CEF.gui.setGui(null)
    }

    render() {
        return <div className='rentCar'>

            <div className="exit" onClick={() => this.close()}>
                <div className="exit__icon"><img src={closeIcon} alt="#"/></div>
                <div className="exit__title">{LangString("components.CarSharing.CarSharing.b1f8c35e6c2a0f5b214cf59b8082a3b9")}</div>
            </div>

            <img src={tireTracksBackground} className="rentCar-tireTracksBackground" alt=""/>
            <img src={sparksBackground} className="rentCar-sparksBackground" alt=""/>
            <img src={carBackground} className="rentCar-carBackground" alt=""/>

            <div className="rentCar-content">
                <div className="rentCar-content__description">{LangString("components.CarSharing.CarSharing.7503debb854118607ee5244548141dfb")}</div>
                <div className="rentCar-content__title">{LangString("components.CarSharing.CarSharing.1ed4ddc6045472823dd75eb5e7664920")}</div>
                <div className={`rentCar-content-cars ${this.state.rentedVehicle ? "" : "rentCar__active"}`}>

                    {
                        this.state.vehicles.map((el, key) => {
                            return <div className="rentCar-content-cars-block" key={key}>
                                <img src={CEF.getVehicleURL(el.name)} className="rentCar-content-cars-block__image" alt=""/>
                                <div className="rentCar-content-cars-block__name">{el.name}</div>
                                <div className="rentCar-content-cars-block__button"
                                     onClick={() => this.startRent(el.id)}>
                                    <img src={keyIcon} alt=""/>
                                    {LangString("components.CarSharing.CarSharing.11cf4c678850cb6ad2693041900501a4")}
                                </div>
                                <div className="rentCar-content-cars-block__price">${el.cost}</div>
                            </div>
                        })
                    }

                </div>
            </div>

            {this.state.rentedVehicle && <div className="rentCar-notify">
                <div className="rentCar-notify__header">
                    {LangString("components.CarSharing.CarSharing.048faac28136ff566d510fbc8c97a1dc")} { this.state.rentedVehicle.name }
                </div>
                <div className="rentCar-notify__text">
                    <span>{LangString("components.CarSharing.CarSharing.d6464eb459a8b3d81c4ce82ad8035524")}</span><br/>
                    {LangString("components.CarSharing.CarSharing.cd44b7ca872ca5193af3878284c5351c")}
                </div>
                <div className="rentCar-notify__btn" onClick={
                    () => CustomEvent.triggerServer("carSharing:stopRent", this.state.rentedVehicle.id)
                }>
                    {LangString("components.CarSharing.CarSharing.13e8452d0d2a648fef7e4cabbb182212")}
                </div>
            </div>}
        </div>
    }
}
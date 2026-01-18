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
    modelName: string,
    showName: string,
    price: number
}

interface rented {
    active: boolean,
    name: string
}

export class Rent extends Component<{}, {
    vehicles: rentVehicle[],
    rentedVehicle: rented,
    id: number,
    isLoading: boolean
}>{
    constructor(props: any) {
        super(props);
        this.state = {
            id: 0,
            vehicles: [
                {
                    modelName: "faggio2",
                    showName: "Faggio v2",
                    price: 5000
                },
                {
                    modelName: "faggio3",
                    showName: "Faggio v3",
                    price: 6500
                }
            ],

            rentedVehicle: {
                active: false,
                name: "Porsche 911"
            },
            isLoading: false
        }
        
        CustomEvent.register("rentCar:denied", (carName: string) => {
            this.setState({
                rentedVehicle: {
                    active: true,
                    name: carName
                },
                isLoading: false
            })
        })
        
        CustomEvent.register("rentCar:open", (id: number, availableCars: { name: string, model: string, cost: number }[]) => {
            const cars: any[] = [];
            availableCars.map(car => {
                cars.push({
                    modelName: car.model,
                    showName: car.name,
                    price: car.cost
                })
            })
            this.setState({
                vehicles: cars,
                id,
                isLoading: false,
                rentedVehicle: {
                    active: false,
                    name: ""
                }
            })
        })
        
        // Обработчик успешной аренды
        CustomEvent.register("rentCar:success", () => {
            this.setState({ 
                isLoading: false 
            });
            // Закрываем интерфейс через небольшую задержку
            setTimeout(() => {
                this.close();
            }, 1500);
        })
        
        // Обработчик ошибки аренды
        CustomEvent.register("rentCar:error", () => {
            this.setState({ 
                isLoading: false 
            });
        })
    }
    
    changeRentedVehicle(toggle: boolean, showName: string = "") {
        this.setState({
            ...this.state,
            rentedVehicle: {
                active: toggle,
                name: showName
            }
        })
    }

    startRent(modelName: string) {
        if (this.state.isLoading) return; // Предотвращаем множественные клики
        
        this.setState({ isLoading: true });
        
        // Отправляем запрос на сервер
        CustomEvent.triggerServer("rentCar:rent", this.state.id, modelName);
        
        // Сбрасываем состояние загрузки через 10 секунд (на случай если ответ не придет)
        setTimeout(() => {
            if (this.state.isLoading) {
                this.setState({ isLoading: false });
            }
        }, 10000);
    }
    
    close(): void {
        CEF.gui.setGui(null)
    }

    render() {
        return <div className='rentCar'>

            <div className="exit" onClick={() => this.close()}>
                <div className="exit__icon"><img src={closeIcon} alt="#"/></div>
                <div className="exit__title">{LangString("components.Rent.Rent.4c39b1cdd4763fb16677aca7eb9c8d7c")}</div>
            </div>

            <img src={tireTracksBackground} className="rentCar-tireTracksBackground" alt=""/>
            <img src={sparksBackground} className="rentCar-sparksBackground" alt=""/>
            <img src={carBackground} className="rentCar-carBackground" alt=""/>

            <div className="rentCar-content">
                <div className="rentCar-content__description">SHOP</div>
                <div className="rentCar-content__title">{LangString("components.Rent.Rent.dc3dadc9227a278ed93369071867f816")}</div>
                <div className={`rentCar-content-cars ${!this.state.rentedVehicle.active ? "rentCar__active" : ""}`}>

                    {
                        this.state.vehicles.map((el, key) => {
                            return <div className="rentCar-content-cars-block" key={key}>
                                <img src={CEF.getVehicleURL(el.modelName)} className="rentCar-content-cars-block__image" alt=""/>
                                <div className="rentCar-content-cars-block__name">{el.showName}</div>
                                <div className={`rentCar-content-cars-block__button ${this.state.isLoading ? 'loading' : ''}`}
                                     onClick={() => this.startRent(el.modelName)}
                                     style={{ 
                                         opacity: this.state.isLoading ? 0.6 : 1,
                                         cursor: this.state.isLoading ? 'not-allowed' : 'pointer'
                                     }}>
                                    <img src={keyIcon} alt=""/>
                                    {this.state.isLoading ? 
                                        LangString("components.Rent.Rent.loading") : 
                                        LangString("components.Rent.Rent.58c86a7e4560abdac99b63023b04facd")
                                    }
                                </div>
                                <div className="rentCar-content-cars-block__price">${el.price}</div>
                            </div>
                        })
                    }

                </div>
            </div>

            {this.state.rentedVehicle.active && <div className="rentCar-notify">
                <div className="rentCar-notify__header">
                    {LangString("components.Rent.Rent.aca75d1cf90a01f931e42aae99a2c291")} { this.state.rentedVehicle.name }
                </div>
                <div className="rentCar-notify__text">
                    <span>{LangString("components.Rent.Rent.c1760f3552d1899c3e500bcc8732a47e")}</span><br/>
                    {LangString("components.Rent.Rent.aea496421b0bff4c1da69133e7568321")}
                </div>
                <div className="rentCar-notify__btn" onClick={
                    () => CustomEvent.triggerServer("rentCar:stopRent")
                }>
                    {LangString("components.Rent.Rent.0852102b6b4fc9192954a7246134503f")}
                </div>
            </div>}
        </div>
    }
}
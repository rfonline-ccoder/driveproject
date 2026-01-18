import React, {Component} from "react";
import "./style.less";

import closeIcon from "./assets/closeIcon.svg";

import container from "./assets/cont.svg"
import exitIcon from "./assets/exit.svg"
import card_icon from "./assets/credit-card.svg"
import banknotes from "./assets/banknotes.svg"
import triangle from "./assets/exclamation-triangle.svg"

import arrowBack from "./assets/arrow.svg"

import {CustomEvent} from '../../modules/custom.event';
import {CustomEventHandler} from '../../../shared/custom.event';
import {CEF} from '../../modules/CEF';
import {systemUtil} from '../../../shared/system';
import { element } from "prop-types";

interface rentVehicle {
    modelName: string,
    realNameCar: string,
}

interface lastRatesTen {
    names: string,
    rate: number,
    targetId: number
}

export class Container extends Component<{}, {
    timeForEnd: number,
    toOpen: number,
    bank: number,
    numberContainer: number,
    moneyRate: number;
    lastRatesTable: lastRatesTen[],
    numberRate: number,
    vehicles: rentVehicle[],
    refInputRateAction: React.RefObject<any>,
    component: "rate" | "cars",
}> {
    private ev: CustomEventHandler;
    private ev2: CustomEventHandler;

    constructor(props: any) {
        super(props);

        this.state = {
            component: "rate",
            toOpen: 10,
            bank: 5000,
            numberRate: 0,
            timeForEnd: 30,
            moneyRate: 0,
            numberContainer: 2,
            refInputRateAction: React.createRef(), // CEF.test ?
            lastRatesTable: CEF.test ? [
                {
                    names: "Kirill Ballar",
                    rate: 1000,
                    targetId: 24141,
                },
                {
                    names: "Kirill Ballar",
                    rate: 1000,
                    targetId: 24141,
                },
                // {
                //     names: 2,
                //     rate: 10000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },
                // {
                //     names: 3,
                //     rate: 1000,
                //     date: "01.01.1970",
                //     time: "00:00",
                // },


            ]: [],
            vehicles: CEF.test ? [
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio2",
                    realNameCar: "Faggio v2",
                },
                {
                    modelName: "faggio3",
                    realNameCar: "Faggio v3",
                }
            ] : [],
        }
        
        this.ev2 =  CustomEvent.register('container:loaddata', (lastRates: {names: string, rate: number, targetId: number}[],  arrayCars: {modelName: string, realNameCar: string }[]) => {
            this.setState({
                lastRatesTable: lastRates,
                vehicles: arrayCars
            })
        })

        this.ev =  CustomEvent.register('container:open', (typeCont: number, bankCont: number, moneyToOpen: number, ticks: number, lenght: number, money: number) => {
            this.setState({...this.state, numberContainer: typeCont, timeForEnd: ticks, bank:bankCont, toOpen:moneyToOpen, numberRate: lenght, moneyRate: money });
        })
    }

    public componentWillUnmount() {
        if (this.ev) this.ev.destroy();
        if (this.ev2) this.ev2.destroy();
    }

    escClick = (event: any) => { if (event.keyCode === 27) this.close(); }

    close(): void {
        CEF.gui.setGui(null)
    }

    changeValue(money:number): void{
      this.state.refInputRateAction.current.value = money;
    }

    onClickCashAction(): void {
        const rate = this.state.refInputRateAction.current.value;
        if (rate === "") return;
        // console.log(systemUtil.parseInt(rate), this.state.numberContainer)
        CustomEvent.triggerServer('container:addRate', systemUtil.parseInt(rate), this.state.numberContainer)
        console.log("Прошел")
        this.close();
    }

    onClickCardAction(): void {
      const rate = this.state.refInputRateAction.current.value;
      if (rate === "") return;
      CustomEvent.triggerServer('container:addRateCard', systemUtil.parseInt(rate), this.state.numberContainer)
      this.close();
  }

    setComponent(component: "rate" | "cars"): void {
        this.setState({...this.state, component});
    }

    render() {

if (this.state.component === "cars")  return <div className="RateContainer"> 
    <div className="container">
    <div className="makeRates">
        
        <div className="makeRates__header">
            Сделать ставку
            <div className="makeRates__header__exit" onClick={this.close}> 

            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M5.02426 4.17574C4.78995 3.94142 4.41005 3.94142 4.17574 4.17574C3.94142 4.41005 3.94142 4.78995 4.17574 5.02426L7.15147 8L4.17574 10.9757C3.94142 11.2101 3.94142 11.59 4.17574 11.8243C4.41005 12.0586 4.78995 12.0586 5.02426 11.8243L8 8.84853L10.9757 11.8243C11.2101 12.0586 11.59 12.0586 11.8243 11.8243C12.0586 11.59 12.0586 11.2101 11.8243 10.9757L8.84853 8L11.8243 5.02426C12.0586 4.78995 12.0586 4.41005 11.8243 4.17574C11.59 3.94142 11.2101 3.94142 10.9757 4.17574L8 7.15147L5.02426 4.17574Z" fill="white"/>
                    </svg>
            </div>
        </div>
        <div className="rates__wotermark">Размер ставки</div>
        <div className="rateSize">
            <div className="rateSize__input">
                <input ref={this.state.refInputRateAction} type="number" min="0" placeholder="Введите сумму"/>
                <div className="rateSize__inputButtoms">
                    <button onClick={() => this.changeValue(100000)} >$100.000</button>
                    <button onClick={() => this.changeValue(500000)}>$500.000</button>
                    <button onClick={() => this.changeValue(1000000)}>$1.000.000</button>
                </div>
            </div>
        </div>
        <div className="fakeHr"></div>
        <button className="money__button" onClick={() => this.onClickCashAction()}>
            <img src={banknotes} alt=""/>
            <p>Оплата наличными</p>
        </button>
        <button className="card__button" onClick={() => this.onClickCardAction()}>
            <img src={card_icon} alt=""/>
            <p>Оплата картой</p>
        </button>
        <div className="fakeHr"></div>
        <div className="warning">
            <img src={triangle} alt=""/>
            <div className="warning__text">
                <div className="warning__header">ВНИМАНИЕ</div>
                <div className="warning__message">Содержимое контейнера в котором ваше выигранное имущество на аукционе, отправится на штрафстоянку. Штрафстоянку можно найти на карте</div>
            </div>
        </div>
    </div>
</div>

</div>

return <div className="mainContainer">
<div className="container">
    <div className="page">
      <section className="header">
        <div className="text"> 
        <p>Аукцион</p>
        <div className="exit__container" onClick={this.close}>
        <h1>Закрыть</h1>
        <div className="esc">ESC</div></div>
      </div>
         </section>
         <section className="center">
      <section className="left">
      <div className="image">
        <img src={container} alt=""/>
        <div className="text"> 
        <p className="name__cont">Контейнер #{this.state.numberContainer}</p>
        <div className="price"> 
        <span>Текущий банк:</span>
        <a>${this.state.bank}</a>
      </div>
      </div>
    </div> 
    <div className="cars"> 
    {
        this.state.vehicles.map((el, key) => {
            return <div className="item" key={key}>
            <img src={CEF.getVehicleURL(el.modelName)} alt=""/>
            <p>{el.realNameCar}</p>
          </div>
        })
    }
    </div>

    <div className="info"> 
      <div className="text">
        <div className="words">
        <p>Шаг ставки:</p>
        <span>$100.000</span>
      </div>
      </div>
      <div className="line"></div>
      <div className="text">
        <div className="words">
        <p>Минимальная цена:</p>
        <span>${this.state.toOpen}</span>
      </div>
      </div>
      <div className="line"></div>
      <div className="text">
        <div className="words">
        <p>Шаг ставки:</p>
        <span>{this.state.numberRate}<a>/1000</a></span>
      </div>
      </div>
      <div className="line"></div>
      <div className="text">
        <div className="words">
        <p>Осталось:</p>
        <span>{this.state.timeForEnd} м.</span>
      </div>
      </div>

    </div>
  </section>


      <section className="right">
        <div className="right__xod"> 
        <h1>Ход торгов</h1>
        <p>Первая ставка $1.000.000</p>
        </div>
        <div className="allRates"> 
        {
        this.state.lastRatesTable.map((el, key) => {
            return <div className="rates" key={key}> 
            <div className="leftText">
              <p>{el.names}</p>
              <span>Добавил в банк <a>${el.rate}</a></span>
            </div>
            <div className="rightText">
              <p>#{el.targetId}</p>
            </div>
        </div>
        })
    }
  </div>
  <div className="buttons"> 
    <div className="ratebutton" onClick={() => this.setComponent("cars")}>
      <p>Сделать ставку</p>
    </div>
    <div className="exitbutton" onClick={this.close}>
      <img src={exitIcon} alt="" />
    </div>
  </div>
     </section>
    </section>
    </div>
  </div>
</div> 


    }
}
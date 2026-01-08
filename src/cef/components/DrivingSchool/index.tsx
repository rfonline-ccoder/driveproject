import { LangString } from "../../modules/lang";
import React, {Component} from "react";
import Intro from "./Intro";
import Outro from "./Outro";
import Questions from "./Questions";
import list from "./list";
import art from "./imgs/autoschool-art.png";
import teory from "./imgs/teory.svg";
//import './autoschool.less'
import {LicensesData} from "./../../../shared/licence"
import "./style.less"
import {CEF} from "../../modules/CEF";
import {CustomEvent} from "../../modules/custom.event";
import {CustomEventHandler} from "../../../shared/custom.event";

interface DrivingSchoolState {
  page: number;
  question: number;
  miss: number;
  lic: string;
}
/** Максимально допустимое количество ошибок */
export const maxMiss = 5;

export class DrivingSchool extends Component<any, DrivingSchoolState> {
  ev: CustomEventHandler;
  constructor(props: any) {
    super(props);

    this.state = {
      page: 0,
      question: 1,
      miss: 0,
      lic: "car"
    };

    this.ev = CustomEvent.register("drivingschool", (lic: string) => {
        this.setState({page: 1, lic})
    })
  }

  go() {
    this.setState({ page: 2 });
  }
  selectLecenseType = (type:string) => {
      if( ["car", "moto", "truck"].includes( type ) ) 
          this.setState({ page: 1, lic: type });         // начать теорию
      else {
        CEF.gui.setGui(null);
        // Начать практику
      }
  }
  confirm(ans: number, callback: Function) {
    if (ans) {
      this.setState((prev: DrivingSchoolState) => {
        const state: any = {
          question: prev.question + 1,
          newQuestion: true,
        };
        if (ans != list[this.state.question - 1].correct) {
          state.miss = prev.miss + 1;
        }
        if (state.question > list.length) {
          return { miss: prev.miss, page: 3 };
        } else {
          return { ...state };
        }
      });
      callback();
    }
  }

  componentWillMount = () => 
      document.addEventListener("keydown", this.close);

  componentWillUnmount(){
      document.removeEventListener("keydown", this.close);
      if (this.ev) this.ev.destroy();
  }

  close = (e: any) => {
      if( this.state.page > 1 ) 
          return;
      if (e.keyCode == 27) {
          CustomEvent.triggerServer("client:autoschool:theory", false);
          CEF.gui.setGui(null);
      }
  }
  render() {
    if (this.state.page == 0) return <></>;
    return (
      <div className="autoschool">
        <div className="autoschool_grid"/>
        {this.state.page == 0 ? 
          <div className="autoschool_main">
              <div className="autoschool_types">
                  <h1>{LangString("components.DrivingSchool.index.d678793d5ebe4cd51e2b2873261b9500")}</h1>
                  <p style={{width: "20vh", marginTop: "3.5vh"}}> {LangString("components.DrivingSchool.index.4962b95f2369c3309ad8777d005db531")}</p>
                  <p style={{width: "25vh", marginTop: "2vh"}}>{LangString("components.DrivingSchool.index.8506360dcb63861d2a0f1f41472b6f5c")}</p>
                  <div className="autoschool_types_items">
                    {LicensesData.filter((item) => ["car", "moto", "boat", "air", "truck"].includes( item.id )).map( (item)=>{
                         return <div key={item.id} className="autoschool_types_item">
                                  <h2 style={{marginBottom:"1vh"}}>{item.ex}</h2>
                                  <p>{LangString("components.DrivingSchool.index.8b0fb7de75b5b9768b9e3e3dfeac3352")} {item.name}</p>
                                  <div onClick={()=>this.selectLecenseType(item.id)}>
                                    <img src={teory}></img>
                                    <h4>{ ["car", "moto", "truck"].includes( item.id ) ? LangString("components.DrivingSchool.index.9961446fcbab46d6ca03a724294149c3") : LangString("components.DrivingSchool.index.f79b9196baf702b7dbf35379e82364f1")}</h4>
                                  </div>
                                </div>
                    })}
                  </div>
              </div>
          </div>:
          (this.state.page == 1 ? (
            <Intro go={this.go.bind(this)} lic={this.state.lic} />
          ) : this.state.page == 2 ? (
            <Questions list={list} num={this.state.question} confirm={this.confirm.bind(this)} />
          ) : (
                <Outro miss={this.state.miss} lic={this.state.lic} />
              ))
        }
      </div>
    );
  }
}

export default DrivingSchool;

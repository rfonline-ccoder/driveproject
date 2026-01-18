import { LangString } from "../../modules/lang";
import React, {Component} from "react";
import {CustomEvent} from "../../modules/custom.event";
import {CEF} from "../../modules/CEF";
//import art from './imgs/autoschool-art-end.png';
//import close from './imgs/close.svg';
import {maxMiss} from ".";
import check from "./imgs/check.svg";
import err from "./imgs/err.svg";
import succ from "./imgs/succ.png";
import fail from "./imgs/fail.jpg";

interface OutroProps {
  miss: number;
  lic: string;
}

class Outro extends Component<OutroProps, any> {
  constructor(props: OutroProps) {
    super(props);
    console.log(this.props);
  }

  goOut() {
    CEF.gui.setGui(null);
    CustomEvent.triggerServer("client:autoschool:theory", false);
  }

  goPractise() {
    CEF.gui.setGui(null);
    // добавить this.props.lic
    CustomEvent.triggerServer("client:autoschool:theory", true);
  }

  render() {
    return (
      <div className={ this.props.miss <= maxMiss ? "autoschool_succ" : "autoschool_err"}>
          {this.props.miss <= maxMiss ? 
            <>
              <div style={{display:"flex", alignItems: "center"}}><img src={check} style={{width: "6vh", marginRight:"2vh"}}/><h1>{LangString("components.DrivingSchool.Outro.05c56ac7e50174755eafe01d8378122e")}</h1></div>
              <p>{LangString("components.DrivingSchool.Outro.34b61b69fdb0de27ed4ec68207d1bc09")} {this.props.miss} {LangString("components.DrivingSchool.Outro.5f6fdf610040b3fc69676ba059075398")}</p>
              <img src={succ} style={{height: "30vh", marginTop: "-3.5vh"}}/>
              <div className="autoschool_key" onClick={() => this.goPractise()}>{LangString("components.DrivingSchool.Outro.5abff8b5d3c5b701d1819cecab6b4caf")}</div>
            </> :
            <>
              <img src={err} style={{width: "6vh", marginBottom:"4vh"}}/>
              <h1>{LangString("components.DrivingSchool.Outro.9798aaf52d9d8139179f3d2acb1ca8b3")}</h1>
              <p style={{marginTop:"3vh"}}>{LangString("components.DrivingSchool.Outro.957ffba0441c02c1eacd8f878cd6e0cb")}</p>
              <p>{LangString("components.DrivingSchool.Outro.270afa37c4408bfe68eecb840ee57fb4")} {this.props.miss} {LangString("components.DrivingSchool.Outro.c48ec20df221063871ace92847e9a18f")}</p>
              <img src={fail} style={{width: "20vh", marginTop:"3vh", borderRadius:"5vh",  border: "2px solid #f6f6f6"}}></img>
              <div style={{marginTop:"3vh"}} className="autoschool_key" onClick={() => this.goOut()}>{LangString("components.DrivingSchool.Outro.9a98a5973cb8fb95ea1f7ff8a3368fa5")}</div>
            </>
          }
      </div>
    );
  }
}

export default Outro;

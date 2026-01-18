import { LangString } from "../../modules/lang";
import React, {Component} from "react";

import {LicensesData} from "./../../../shared/licence";
import teory from "./imgs/teory.svg";
import list from "./list";
import {maxMiss} from "./index";

interface IntroProps {
  go(): void;
  lic: string;
}

class Intro extends Component<IntroProps, any> {
  render() {
    const lic = LicensesData.find(i => i.id === this.props.lic);
    return (
      <div className="autoschool_intro">
        <div>
          <div style={{display:"flex", alignItems:"center", marginBottom:"4vh"}}>
            <h1>{lic.ex}</h1>
            <h1 style={{fontSize: "2vh", marginLeft:"2vh"}}>{LangString("components.DrivingSchool.Intro.ef6e016dad7a3471e1c6bdee078289d1")}</h1>
          </div>
          <p style={{marginBottom:"4vh", opacity: 0.9, fontSize: "1.3vh"}}>
              {LangString("components.DrivingSchool.Intro.dae26d18c1ed85ae0967c73e4b8e6bb0")}<br/>
              {LangString("components.DrivingSchool.Intro.114974082b8feab947de54facae344a5")} {lic.name}{LangString("components.DrivingSchool.Intro.6576e62bb1382b1d577755dfad3be495")}
              <ul style={{marginTop:"1vh"}}>
                <li>{LangString("components.DrivingSchool.Intro.340451b3d03976a8f061a486453c13df")}</li>
                <li>{LangString("components.DrivingSchool.Intro.ff8c503f706ed70104d0215d3dfe609b")}</li>
                <li>{LangString("components.DrivingSchool.Intro.3eb72732acc0a16af3a0f6c5315dcb33")}</li>
              </ul>
              <ul style={{marginTop:"1vh"}}>
                <li>
                  {LangString("components.DrivingSchool.Intro.33898596338c062a99d8882d0c35cab1")} {list.length} {LangString("components.DrivingSchool.Intro.a71328b51e6f0bf3fa7c49ed1cb93837")}
                  <br />
                  {LangString("components.DrivingSchool.Intro.83ee0193bfd65b33145e98057a926b95")} {list.length-maxMiss}
                </li>
                <li>
                  {LangString("components.DrivingSchool.Intro.4e83b10436642bae508cd0ca818632a7")}
                </li>
              </ul>
          </p>
          <div className="autoschool_btn" onClick={this.props.go}>
                    <img src={teory}></img>
                    <h4>{LangString("components.DrivingSchool.Intro.8eca670a741847370d891622d63366ec")}</h4>
          </div>
        </div>
      </div>
    )
/*    return (
      <section className="section-view autoschool-section">
        <div className="box-white box-autoschool posrev">
          <i className="close" style={{ marginRight: 10 }}>
            <img src={close} onClick={() => [CEF.gui.setGui(null), CustomEvent.triggerServer('client:autoschool:theory', false)]} />
          </i>
          <i className="autoschool-art">
            <img src={art} alt="" />
          </i>
          <div className="autoschool-header">
            <div className="title-wrap m0">
              <h2>
                Добро пожаловать
                <br />в автошколу!
              </h2>
              <p>
                Для того чтобы получить водительское удостоверение,
                <br />
                вам нужно выполнить следующие действия
              </p>
            </div>
          </div>
          <div className="white-box-content schoolauto">
            <ul className="list-line mb30">
              <li>ознакомится с теоретической частью дорожных правил</li>
              <li>сдать тест по теоретической части</li>
              <li>сдать практическую часть экзамена</li>
            </ul>
            <ul className="list-circle mb30">
              <li>
                В теоретической части 14 вопросов.
                <br />
                Для зачета, правильных ответов должно быть не менее 12;
              </li>
              <li>
                Для сдачи практической части, вам необходимо проехать
                <br />
                по обозначенному маршруту, на автомобиле автошколы;
              </li>
            </ul>
            <button className="primary-button go-quiz" onClick={this.props.go}>
              <span>Пройти экзамен</span>
            </button>
          </div>
        </div>
      </section>
    );*/
  }
}

export default Intro;

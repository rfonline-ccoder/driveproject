import "./speedometer.less";
import React, { Component, ErrorInfo } from "react";
// @ts-ignore
import ProgressBar from "progressbar.js";
import { CEF } from "../../modules/CEF";
import { CustomEvent } from "../../modules/custom.event";
import { defaultHotkeys } from "../../../shared/hotkeys";
import SpeedometerFuel from "./images/svg/SpeedometerFuel";
import Mileage from "./images/svg/Mileage";
import Engine from "./images/svg/Engine";
import HeadLight from "./images/svg/HeadLight";
import SeatBelt from "./images/svg/SeatBelt";
import Lock from "./images/svg/Lock";
import { LangString } from "../../modules/lang";

export class HudSpeedometerClass extends Component<
  {},
  {
    speed: number;
    show: boolean;
    fuel: number;
    locked: boolean;
    engine: boolean;
    strapped: boolean;
    headLight: boolean;
    mileage: number;
    data?: typeof defaultHotkeys;
  }
> {
  bar: ProgressBar.SemiCircle;
  constructor(props: any) {
    super(props);

    this.state = {
      show: CEF.test ? true : false,
      speed: 5,
      fuel: 0,
      mileage: 0,
      headLight: false,
      locked: false,
      engine: false,
      strapped: false,
    };
    CustomEvent.register(
      "hud:speedometer",
      (data: { [param: string]: any }) => {
        if (JSON.stringify(data).length < 5)
          return this.setState({ show: false });
        this.setState({
          show: true,
          speed: data.s,
          fuel: data.f,
          locked: data.l,
          engine: data.e,
          strapped: data.x,
        });
        if (this.bar) this.bar.animate(this.getBarLevel);
      }
    );
    CustomEvent.register("currentHotkeys", (data: typeof defaultHotkeys) => {
      this.setState({ data });
    });
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.log("WE GOT ERROR");
    CustomEvent.trigger("react:error", error, errorInfo);
  }

  get speed() {
    if (!this.state.speed) return 0;
    return Math.min(this.state.speed, 999);
  }

  get getBarLevel() {
    if (!this.speed) return 0.0;
    return Math.max(0, Math.min(Math.abs(this.speed) / 250, 1.0));
  }

  render() {
    if (!this.state.show) return <></>;
    return (
      <div className="hud-speedometer">
        <div className="hud-speedometer-info">
          <div className="hud-speedometer-info-text">
            <div className="hud-speedometer-info-text-speed">
              <span>
                {this.speed < 100 && this.speed >= 10 ? "0" : null}
                {this.speed < 10 ? "00" : null}
              </span>
              <span>{this.speed}</span>
            </div>
            <span className="hud-speedometer-info-text-class">{LangString("SPEEDOMETER_COMFORT")}</span>
          </div>
          <div className="hud-speedometer-info-stats">
            <div className="hud-speedometer-info-stats-fuel">
              <div className="hud-speedometer-info-stats-fuel-line">
                <div
                  className="hud-speedometer-info-stats-fuel-line-inner"
                  style={{ width: `${this.state.fuel}%` }}
                ></div>
              </div>
              <span>{this.state.fuel} %</span>
              <SpeedometerFuel />
            </div>
            <div className="hud-speedometer-info-stats-mileage">
              <div className="hud-speedometer-info-stats-mileage-count">
                <span>
                  {this.state.mileage < 100000 && this.state.mileage >= 10000
                    ? "0"
                    : null}
                  {this.state.mileage < 10000 && this.state.mileage >= 1000
                    ? "00"
                    : null}
                  {this.state.mileage < 1000 && this.state.mileage >= 100
                    ? "000"
                    : null}
                  {this.state.mileage < 100 && this.state.mileage >= 10
                    ? "0000"
                    : null}
                  {this.state.mileage < 10 ? "00000" : null}
                </span>
                <span>{this.state.mileage}</span>
              </div>
              <Mileage />
            </div>
            <div className="hud-speedometer-info-stats-engine">
              <span>99%</span>
              <Engine />
            </div>
          </div>
        </div>
        <div className="hud-speedometer-controllers">
          <div
            className={
              "hud-speedometer-controllers-controller " +
              (this.state.headLight
                ? "hud-speedometer-controllers-controller-active"
                : null)
            }
          >
            <HeadLight />
          </div>
          <div
            className={
              "hud-speedometer-controllers-controller " +
              (this.state.locked
                ? "hud-speedometer-controllers-controller-active"
                : null)
            }
          >
            <Lock />
          </div>
          <div
            className={
              "hud-speedometer-controllers-controller " +
              (this.state.engine
                ? "hud-speedometer-controllers-controller-active"
                : null)
            }
          >
            <Engine />
          </div>
          <div
            className={
              "hud-speedometer-controllers-controller " +
              (this.state.strapped
                ? "hud-speedometer-controllers-controller-active"
                : null)
            }
          >
            <SeatBelt />
          </div>
        </div>
      </div>
    );
  }
}

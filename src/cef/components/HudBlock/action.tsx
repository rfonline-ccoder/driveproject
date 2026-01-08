import { LangString } from "../../modules/lang";
import "./style.less";
//import './../UserMenu/assets/main-menu.less';
import React, { Component } from "react";

const png = Object.fromEntries(
	Object.entries(import.meta.glob("./images/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
import { CustomEvent } from "../../modules/custom.event";
import { CustomEventHandler } from "../../../shared/custom.event";
import "../../assets/less/animate.less";
import "../../assets/less/uikit.less";
import coin from "./images/svg/coin.svg";
import { CEF } from "../../modules/CEF";

export class HudActions extends Component<
	{},
	{
		show: boolean;
		actions?: Array<{
			type: number;
			time: number;
			desc?: string;
			amount?: number;
			pic: string;
		}>;
		current: number;
		notShow: boolean;
	}
> {
	ev: CustomEventHandler;
	timer: NodeJS.Timeout;
	constructor(props: any) {
		super(props);

		this.state = {
			show: false,
			notShow: false,
			actions: [
				//                {type:0, time: 5, desc: 'Акция действительна с 14:00 до 23:00', amount: 200, pic: 'coins-action' }
				//                {type:1, time: 20, desc:'Mercedes W140', pic: 'car-action' }
			],
			current: 0,
		};
		this.ev = CustomEvent.register(
			"hud:actions",
			(
				list: {
					type: number;
					time: number;
					desc?: string;
					amount?: number;
					pic: string;
				}[],
			) => {
				this.setState({
					...this.state,
					show: true,
					current: 0,
					actions: list,
					notShow: false,
				});
				CEF.gui.enableCusrsor();
			},
		);
	}

	componentWillUnmount() {
		if (this.ev) this.ev.destroy();
	}
	render() {
		if (this.state.show === false) return null;
		if (!this.state.actions.length) return null;
		let cur = this.state.current;
		return (
			<>
				<div className="overflow">
					<div className="action-wrapper-box">
						<div className="action-imagebox">
							<img src={png[this.state.actions[cur].pic]} alt="" />
						</div>
						<div className="action-wrapper-content">
							<div>
								<div className="action-title mb24">
									{this.state.actions[cur].type === 0 ? (
										<p>
											{LangString(
												"components.HudBlock.action.d16c18413e0cf5238d29bef69cdc41a4",
											)}
											<br />
											{this.state.actions[cur].time}{" "}
											{LangString(
												"components.HudBlock.action.637d66c862b69f19c41b711257df00d6",
											)}
											<br />
											<i className="icon-in-text">
												<img src={coin} alt="" />
											</i>
											{this.state.actions[cur].amount}{" "}
											{LangString(
												"components.HudBlock.action.945e1ec09a4354a145e27ac99d155e3c",
											)}
										</p>
									) : null}
									{this.state.actions[cur].type === 1 ? (
										<p>
											{LangString(
												"components.HudBlock.action.ad3ce1aee78ed52d5435749f580a86f9",
											)}{" "}
											{this.state.actions[cur].time}{" "}
											{LangString(
												"components.HudBlock.action.ab7ff89fb33a2fab3c1bd2792102b2bb",
											)}
										</p>
									) : null}
								</div>
								{this.state.actions[cur].type === 0 ? (
									<p className="font18 fontw400 ln-1-4 mb32">
										{this.state.actions[cur].desc}
										<br />
										{LangString(
											"components.HudBlock.action.96e5b5ab8e73aa33ea371b261e079d0e",
										)}{" "}
										<strong>M</strong>
									</p>
								) : null}
								{this.state.actions[cur].type === 1 ? (
									<p className="font18 fontw400 ln-1-4 mb32">
										{LangString(
											"components.HudBlock.action.d293a4f23b7b9bdd1ffd987c5ac746ed",
										)}{" "}
										<strong>{this.state.actions[cur].desc}</strong>
										{LangString(
											"components.HudBlock.action.73d01afd354a1f591e02d10b37acfbed",
										)}
										<br />
										{LangString(
											"components.HudBlock.action.bd4c8c64eb57219fcaed632f7cf61686",
										)}{" "}
										<strong>M</strong>
									</p>
								) : null}
								<div className="hud-flex-line">
									<button
										className="easy-button orange"
										onClick={() => {
											if (this.state.notShow)
												CustomEvent.triggerServer(
													"wintaskevent:setnotshow",
													this.state.actions[cur].type,
												);
											if (this.state.actions.length <= cur + 1) {
												this.setState({ show: false });
												CEF.gui.disableCusrsor();
											} else {
												this.setState({ current: cur + 1, notShow: false });
											}
										}}
									>
										<p>
											{LangString(
												"components.HudBlock.action.d7fd989fb6cfb27d5348ed903a4d8ecd",
											)}
										</p>
									</button>
									<div className="hud-switch-item">
										<div className="switch-wrap">
											<input
												type="checkbox"
												id="switch2"
												checked={this.state.notShow}
												onChange={(e) => {
													e.preventDefault();
													this.setState({ notShow: !this.state.notShow });
												}}
											/>
											<label htmlFor="switch2"></label>
										</div>
										<label htmlFor="switch2" className="label-p">
											<p>
												{LangString(
													"components.HudBlock.action.2097edc30f16fe0b6d41b09474b0b2b1",
												)}
											</p>
										</label>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</>
		);
	}
}

import { LangString } from "../../modules/lang";
import React, { Component } from "react";
import "./style.less";

const png = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
import { BUS_LEVELS, JobLevel } from "../../../shared/jobs/busman/config";
import { CustomEvent } from "../../modules/custom.event";
import { CustomEventHandler } from "../../../shared/custom.event";
import { CEF } from "../../modules/CEF";

export class Bus extends Component<
	{},
	{
		exp: number;
		currentType: number | null;
	}
> {
	eventHandler: CustomEventHandler;

	constructor(props: any) {
		super(props);

		this.state = {
			exp: 40,
			currentType: null,
		};

		this.eventHandler = CustomEvent.register(
			"busman:employerLoad",
			(exp: number, type: number | null) => {
				this.setState({
					...this.state,
					exp: Math.trunc(exp),
					currentType: type,
				});
			},
		);
	}

	public componentWillUnmount() {
		if (this.eventHandler) this.eventHandler.destroy();
	}

	close() {
		CEF.gui.setGui(null);
	}

	startWork(type: number) {
		CustomEvent.triggerServer("busman:startWork", type);
		this.close();
	}

	stopWork() {
		CustomEvent.triggerClient("busman:finishWork");
		this.close();
	}

	getButton(el: JobLevel): any {
		if (this.state.currentType === null) {
			if (this.state.exp < el.fromEXP) {
				return (
					<div className="bus-content-boxes-block__accept">
						<img src={svg["notAvailable"]} alt="" />{" "}
						{LangString("components.Bus.Bus.900e101734503356cbef9df0e010b2e6")}
					</div>
				);
			} else {
				return (
					<div
						className="bus-content-boxes-block__proceed"
						onClick={() => this.startWork(el.index)}
					>
						<img src={svg["helmetIcon"]} alt="" />{" "}
						{LangString("components.Bus.Bus.9befb179c082f1f9b71fb1256efd4c4b")}
					</div>
				);
			}
		} else {
			if (this.state.currentType === el.index) {
				return (
					<div
						className="bus-content-boxes-block__accept"
						onClick={() => this.stopWork()}
					>
						<img src={svg["checkMark"]} alt="" />{" "}
						{LangString("components.Bus.Bus.00d20c4d023495ca79c863daf9e4882a")}
					</div>
				);
			} else {
				return (
					<div className="bus-content-boxes-block__accept">
						<img src={svg["notAvailable"]} alt="" />{" "}
						{LangString("components.Bus.Bus.0e20a2954b5f8c9f437b55a3d50b2d5d")}
					</div>
				);
			}
		}
	}

	render() {
		return (
			<div className="bus">
				<div className="exit" onClick={() => this.close()}>
					<div className="exit__icon">
						<img src={svg["closeIcon"]} alt="#" />
					</div>
					<div className="exit__title">
						{LangString("components.Bus.Bus.7823b161b4ffa7a5b2b8f96dc19d3074")}
					</div>
				</div>

				<img src={svg["background"]} alt="" className="bus__background" />

				<img src={png["bus"]} alt="" className="bus__bus" />

				<div className="bus-content">
					<div className="bus-content__title">
						{LangString("components.Bus.Bus.87916febbf7ddab0c5a19df776568346")}{" "}
						<br />
						{LangString("components.Bus.Bus.b68e85da8dadc78654a86942eb0bc148")}
					</div>

					<div className="bus-content__text">
						{LangString("components.Bus.Bus.e993a6ed3987537d2d8a13a098cd749a")}
						<br />
						<br />
						{LangString("components.Bus.Bus.2ff806f331f0ba4e98ae1aba8d1e7505")}
					</div>

					<div className="bus-content__exp">
						{LangString("components.Bus.Bus.1876194a48adfe074f847a709a9d8210")}{" "}
						<span> {this.state.exp} exp</span>
					</div>

					<div className="bus-content-boxes">
						{BUS_LEVELS.map((el, key) => {
							return (
								<div className="bus-content-boxes-block bus-active" key={key}>
									<div className="bus-content-boxes-block__level">
										{el.index + 1}{" "}
										{LangString(
											"components.Bus.Bus.741bdaf85c2112960a1c157163ca56fb",
										)}{" "}
										<span>
											{LangString(
												"components.Bus.Bus.c0d6326f3bc519f4e253561ea2dce06b",
											)}{" "}
											{el.fromEXP} exp)
										</span>
									</div>

									<div className="bus-content-boxes-block__text">
										{LangString(
											"components.Bus.Bus.b6cbca431bfdb2904091e4aad4821d75",
										)}{" "}
										{el.index + 1}{" "}
										{LangString(
											"components.Bus.Bus.f501c55e5b25f3a3b86d489a47d15f29",
										)}
									</div>

									<div className="bus-content-boxes-block__tag">
										{LangString(
											"components.Bus.Bus.37101d0a50891d3efa9bfc4a731a986a",
										)}{" "}
										{el.payment} ₽
									</div>

									{this.getButton(el)}
								</div>
							);
						})}
					</div>
				</div>
			</div>
		);
	}
}

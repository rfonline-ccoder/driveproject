import { LangString } from "../../modules/lang";
import React, { Component } from "react";
import "./style.less";
import {
	ELECTRICIAN_LEVELS,
	JobLevel,
	WORK_TYPE,
} from "../../../shared/jobs/electrician/config";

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
import { CustomEvent } from "../../modules/custom.event";
import { CustomEventHandler } from "../../../shared/custom.event";
import { CEF } from "../../modules/CEF";

export class Electrician extends Component<
	{},
	{
		exp: number;
		currentType: WORK_TYPE | null;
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
			"electrician:employerLoad",
			(exp: number, type: WORK_TYPE | null) => {
				this.setState({ exp: Math.trunc(exp), currentType: type });
			},
		);
	}

	public componentWillUnmount() {
		if (this.eventHandler) this.eventHandler.destroy();
	}

	getButton(el: JobLevel): any {
		if (this.state.currentType === null) {
			if (this.state.exp < el.fromEXP) {
				return (
					<div className="electrician-content-boxes-block__accept">
						<img src={svg["notAvailable"]} alt="" />{" "}
						{LangString(
							"components.Electrician.Electrician.f75946fe0ca638cadff4ba29d8d47ffb",
						)}
					</div>
				);
			} else {
				return (
					<div
						className="electrician-content-boxes-block__proceed"
						onClick={() => this.startWork(el.index)}
					>
						<img src={svg["helmetIcon"]} alt="" />{" "}
						{LangString(
							"components.Electrician.Electrician.95ff8abbfe64e62b7de3d9b4445f1650",
						)}
					</div>
				);
			}
		} else {
			if (this.state.currentType === el.index) {
				return (
					<div
						className="electrician-content-boxes-block__accept"
						onClick={() => this.stopWork()}
					>
						<img src={svg["checkMark"]} alt="" />{" "}
						{LangString(
							"components.Electrician.Electrician.f10de40163f5d9d4d2f780acab33a2a3",
						)}
					</div>
				);
			} else {
				return (
					<div className="electrician-content-boxes-block__accept">
						<img src={svg["notAvailable"]} alt="" />{" "}
						{LangString(
							"components.Electrician.Electrician.45c43b2eaa0fbd9514494852ba728be1",
						)}
					</div>
				);
			}
		}
	}

	startWork(type: WORK_TYPE) {
		CustomEvent.triggerServer("electrician:check", type);
		this.close();
	}

	stopWork() {
		CustomEvent.triggerClient("electrician:finish");
		this.close();
	}

	close() {
		CEF.gui.setGui(null);
	}

	render() {
		return (
			<div className="electrician">
				<div className="exit" onClick={() => this.close()}>
					<div className="exit__icon">
						<img src={svg["closeIcon"]} alt="#" />
					</div>
					<div className="exit__title">
						{LangString(
							"components.Electrician.Electrician.6f514254b3608991b31bbd32ffd2e2fb",
						)}
					</div>
				</div>

				<img
					src={svg["background"]}
					alt=""
					className="electrician__background"
				/>

				<img src={png["person"]} alt="" className="electrician__person" />

				<img src={svg["blueFlash"]} alt="" className="electrician__flash0" />
				<img src={svg["blueFlash"]} alt="" className="electrician__flash1" />
				<img src={svg["blueFlash"]} alt="" className="electrician__flash2" />

				<div className="electrician-content">
					<img
						src={svg["title"]}
						alt=""
						className="electrician-content__title"
					/>

					<div className="electrician-content__text">
						{LangString(
							"components.Electrician.Electrician.87948de666a257a2d02dc51d93de878c",
						)}
						<br />
						<br />
						{LangString(
							"components.Electrician.Electrician.e2171361cc4cf48fa1f989040f73309f",
						)}
					</div>

					<div className="electrician-content__exp">
						{LangString(
							"components.Electrician.Electrician.9c9bc4611e15e3203a33164663ed86f6",
						)}{" "}
						<span> {this.state.exp} exp</span>
					</div>

					<div className="electrician-content-boxes">
						{ELECTRICIAN_LEVELS.map((el, key) => {
							return (
								<div
									className="electrician-content-boxes-block electrician-active"
									key={key}
								>
									<div className="electrician-content-boxes-block__level">
										{el.index + 1}{" "}
										{LangString(
											"components.Electrician.Electrician.22ba4c197da25eb7c64001a0db182137",
										)}{" "}
										<span>
											{LangString(
												"components.Electrician.Electrician.1db0d932e436266215701ba2baaf8f64",
											)}{" "}
											{el.fromEXP} exp)
										</span>
									</div>

									<div className="electrician-content-boxes-block__text">
										{el.description}
									</div>

									<div className="electrician-content-boxes-block__tag">
										{LangString(
											"components.Electrician.Electrician.91664c46b99fa22f3ae828030dc8d86a",
										)}{" "}
										{el.payment}$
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

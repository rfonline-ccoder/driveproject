import { LangString } from "../../modules/lang";
import React, { Component } from "react";
import "./style.less";

// @ts-ignore
const png = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
// @ts-ignore
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
import { CustomEventHandler } from "../../../shared/custom.event";
import { CustomEvent } from "../../modules/custom.event";
import { CEF } from "../../modules/CEF";

export class DivingEmployer extends Component<
	{},
	{
		isWorking: boolean;
	}
> {
	ev: CustomEventHandler;

	constructor(props: any) {
		super(props);

		this.state = {
			isWorking: false,
		};

		this.ev = CustomEvent.register(
			"divingEmployer:setIsWorking",
			(isWorking: boolean) => {
				this.setState({ isWorking });
			},
		);
	}

	componentWillUnmount() {
		this.ev.destroy();
	}

	onClickHandle() {
		CustomEvent.triggerClient("diving:switcher");
		CEF.gui.setGui(null);
	}

	render() {
		return (
			<div className="divingEmployer">
				<img
					src={svg["background"]}
					alt=""
					className="divingEmployer__background"
				/>
				<img src={png["chest"]} alt="" className="divingEmployer__chest" />

				<div className="exit" onClick={() => CEF.gui.setGui(null)}>
					<div className="exit__icon">
						<img src={svg["closeIcon"]} alt="#" />
					</div>
					<div className="exit__title">
						{LangString(
							"components.DivingEmployer.DivingEmployer.d962d68c1d650a6dcdc44178c3c1201d",
						)}
					</div>
				</div>

				<div className="divingEmployer-block">
					<img
						src={png["block"]}
						alt=""
						className="divingEmployer-block__background"
					/>

					<div className="divingEmployer-block__title">
						{LangString(
							"components.DivingEmployer.DivingEmployer.38baf98a649010262e9e58aec9a4e47c",
						)}{" "}
						<br />{" "}
						{LangString(
							"components.DivingEmployer.DivingEmployer.39f72696b3337bca8d0f5b06aff7db87",
						)}
					</div>

					<div className="divingEmployer-block__text">
						{LangString(
							"components.DivingEmployer.DivingEmployer.1b9247a6064e0154a66bcbeabdb17ccf",
						)}
						<br />
						<br />
						{LangString(
							"components.DivingEmployer.DivingEmployer.401d07f7b7318e285f85b2c63fd99f77",
						)}
					</div>

					{this.state.isWorking ? (
						<div
							className="divingEmployer-block__button divingEmployer-block__buttonTransparent"
							onClick={() => this.onClickHandle()}
						>
							{LangString(
								"components.DivingEmployer.DivingEmployer.01c0ebd5db76121334780bdb475ab216",
							)}
						</div>
					) : (
						<div
							className="divingEmployer-block__button"
							onClick={() => this.onClickHandle()}
						>
							{LangString(
								"components.DivingEmployer.DivingEmployer.41288fd2338866a224aa63ea684a6786",
							)}
						</div>
					)}
				</div>
			</div>
		);
	}
}

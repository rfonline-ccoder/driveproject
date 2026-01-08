import { LangString } from "../../../../../../modules/lang";
import React, { Component } from "react";

// @ts-ignore
const png = Object.fromEntries(
	Object.entries(import.meta.glob("../../assets/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
// @ts-ignore
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("../../assets/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
import { systemUtil } from "../../../../../../../shared/system";
import { CEF } from "../../../../../../modules/CEF";
import { CustomEvent } from "../../../../../../modules/custom.event";

export class GreenhouseReady extends Component<
	{},
	{
		amountRef: React.RefObject<any>;
	}
> {
	constructor(props: any) {
		super(props);

		this.state = {
			amountRef: React.createRef(),
		};
	}

	startRent(): void {
		const value = Number(
			systemUtil.filterInput(this.state.amountRef.current.value),
		);

		if (isNaN(value) || value <= 0 || value > 999999)
			return CEF.alert.setAlert(
				"error",
				LangString(
					"components.Farm.components.Entrance.components.GreenhouseReady.GreenhouseReady.d947a187b0665bf9916c4de7062f7397",
				),
			);

		CustomEvent.triggerServer("farm:capital:add", value);
	}

	render() {
		return (
			<div className="farm-entrance-block-content">
				<img
					src={png["greenhouse"]}
					className="farm-entrance-block-content__greenhouse"
					alt=""
				/>

				<div className="farm-entrance-block-content__bigName">HITZE</div>

				<div className="farm-entrance-block-content__name farm__readyTitle">
					<div>
						{LangString(
							"components.Farm.components.Entrance.components.GreenhouseReady.GreenhouseReady.a6f2fd7ba160e2b7ab8fcfc5764f166a",
						)}
					</div>
					<span>
						{" "}
						{LangString(
							"components.Farm.components.Entrance.components.GreenhouseReady.GreenhouseReady.e511e7e5daaf56a5274064c07b753882",
						)}
					</span>
				</div>

				<div className="farm-entrance-block-content__title">
					{LangString(
						"components.Farm.components.Entrance.components.GreenhouseReady.GreenhouseReady.ac8b51e3524a35af9e9c4b4473bb1b45",
					)}{" "}
					<br />
					{LangString(
						"components.Farm.components.Entrance.components.GreenhouseReady.GreenhouseReady.3090bb70cc5ac8c86c7a75fc52052afe",
					)}
				</div>

				<div className="farm-entrance-block-content-input">
					<div>$</div>
					<input
						ref={this.state.amountRef}
						type="number"
						placeholder={LangString(
							"components.Farm.components.Entrance.components.GreenhouseReady.GreenhouseReady.61ecb8defa75ad9be291a3fe71d33339",
						)}
					/>
				</div>

				<div
					className="farm-entrance-block-content__button"
					onClick={() => this.startRent()}
				>
					<div className="farm__bigButton">
						{LangString(
							"components.Farm.components.Entrance.components.GreenhouseReady.GreenhouseReady.fb2ae20573767e843a12ae3ee31dea02",
						)}
					</div>
				</div>
			</div>
		);
	}
}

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

export class CattleReady extends Component<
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
					"components.Farm.components.Entrance.components.CattleReady.CattleReady.3536bd4f3f48ad522ac67e3335b90f27",
				),
			);

		CustomEvent.triggerServer("farm:capital:add", value);
	}

	render() {
		return (
			<div className="farm-entrance-block-content">
				<img
					src={png["cow"]}
					className="farm-entrance-block-content__cow"
					alt=""
				/>

				<div className="farm-entrance-block-content__bigName">
					{LangString(
						"components.Farm.components.Entrance.components.CattleReady.CattleReady.084f74f4d6ca09a829ccd57c99d055ca",
					)}
				</div>

				<div className="farm-entrance-block-content__name farm__readyTitle">
					<div>
						{LangString(
							"components.Farm.components.Entrance.components.CattleReady.CattleReady.193659be80d8828530957a72303b12d8",
						)}
					</div>
					<span>
						{" "}
						{LangString(
							"components.Farm.components.Entrance.components.CattleReady.CattleReady.eef807ceda7d80da079e93b716116870",
						)}
					</span>
				</div>

				<div className="farm-entrance-block-content__title">
					{LangString(
						"components.Farm.components.Entrance.components.CattleReady.CattleReady.c26d3591a65e5c38c557ad8cea2c5873",
					)}{" "}
					<br />
					{LangString(
						"components.Farm.components.Entrance.components.CattleReady.CattleReady.35520760d62cc4ca23c7c23ebeee8deb",
					)}
				</div>

				<div className="farm-entrance-block-content-input">
					<div>$</div>
					<input
						ref={this.state.amountRef}
						type="number"
						placeholder={LangString(
							"components.Farm.components.Entrance.components.CattleReady.CattleReady.4a8b5db92d9ebd3f4eae16df6e0699f4",
						)}
					/>
				</div>

				<div
					className="farm-entrance-block-content__button"
					onClick={() => this.startRent()}
				>
					<div className="farm__bigButton">
						{LangString(
							"components.Farm.components.Entrance.components.CattleReady.CattleReady.6beb560ba8687e1a98cdacf234c68471",
						)}
					</div>
				</div>
			</div>
		);
	}
}

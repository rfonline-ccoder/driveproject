import React, { Component } from "react";
import { LangString } from "../../../../../../modules/lang";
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
import {
	ACTIVITY_RENT_COST,
	ACTIVITY_RENT_TIME_IN_HOURS,
} from "../../../../../../../shared/farm/progress.config";
import { systemUtil } from "../../../../../../../shared/system";
import { CustomEvent } from "../../../../../../modules/custom.event";

export class CattleOwner extends Component<{ id: number }, {}> {
	constructor(props: any) {
		super(props);
	}

	startRent(): void {
		CustomEvent.triggerServer("farm:rent", this.props.id);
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
						"components.Farm.components.Entrance.components.CattleOwner.CattleOwner.5bc0ca0db72d5daee209896978cbe61e",
					)}
				</div>

				<div className="farm-entrance-block-content__name">
					<div>
						{LangString(
							"components.Farm.components.Entrance.components.CattleOwner.CattleOwner.68ccc9fe47cc5df5392c9e13604c17f8",
						)}
					</div>
					<span>
						{LangString(
							"components.Farm.components.Entrance.components.CattleOwner.CattleOwner.c2d587440df7c119296495ba9b234578",
						)}
					</span>
				</div>

				<div className="farm-entrance-block-content__plan">
					<img src={svg["check"]} alt="" />
					<span>
						{LangString(
							"components.Farm.components.Entrance.components.CattleOwner.CattleOwner.ab220d9dad9e2e85c96bbfce0746a19f",
						)}{" "}
						<br />{" "}
						{LangString(
							"components.Farm.components.Entrance.components.CattleOwner.CattleOwner.ce113e02b72cb4189121243e6d6d066b",
						)}
					</span>
					<img src={svg["coin"]} alt="" />
					<span>
						{LangString(
							"components.Farm.components.Entrance.components.CattleOwner.CattleOwner.a31363f648471725728bc8497e90b948",
						)}{" "}
						<br />{" "}
						{LangString(
							"components.Farm.components.Entrance.components.CattleOwner.CattleOwner.bfdf305c72e1047daf63543697a3dd47",
						)}
					</span>
				</div>

				<div className="farm-entrance-block-content__title">
					{LangString(
						"components.Farm.components.Entrance.components.CattleOwner.CattleOwner.cb2d73f2e3a9fdd20bea17e54a71f7a6",
					)}
				</div>

				<div className="farm-entrance-block-content__button">
					<div onClick={() => this.startRent()}>RENT</div>
					<span>$ {systemUtil.numberFormat(ACTIVITY_RENT_COST)}</span>
					<p>
						/ {ACTIVITY_RENT_TIME_IN_HOURS}{" "}
						{LangString(
							"components.Farm.components.Entrance.components.CattleOwner.CattleOwner.b9ed95e3f74eef546c39c0aef49056a9",
						)}
					</p>
				</div>
			</div>
		);
	}
}

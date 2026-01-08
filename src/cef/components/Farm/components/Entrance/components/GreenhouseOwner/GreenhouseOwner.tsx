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

export class GreenhouseOwner extends Component<{ id: number }, {}> {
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
					src={png["greenhouse"]}
					className="farm-entrance-block-content__greenhouse"
					alt=""
				/>

				<div className="farm-entrance-block-content__bigName">HITZE</div>

				<div className="farm-entrance-block-content__name">
					<div>
						{LangString(
							"components.Farm.components.Entrance.components.GreenhouseOwner.GreenhouseOwner.f174b9cf0e92e4f94a46f5fa7589d6c6",
						)}
					</div>
					<span>
						{LangString(
							"components.Farm.components.Entrance.components.GreenhouseOwner.GreenhouseOwner.865b93d5e411f8262de23237c7eb1615",
						)}
					</span>
				</div>

				<div className="farm-entrance-block-content__plan">
					<img src={svg["check"]} alt="" />
					<span>
						{LangString(
							"components.Farm.components.Entrance.components.GreenhouseOwner.GreenhouseOwner.0486fa131d9c9c1ec3153ff0215557fd",
						)}{" "}
						<br />{" "}
						{LangString(
							"components.Farm.components.Entrance.components.GreenhouseOwner.GreenhouseOwner.6108af90720bb626f2aabb6a47b40db3",
						)}
					</span>
					<img src={svg["coin"]} alt="" />
					<span>
						{LangString(
							"components.Farm.components.Entrance.components.GreenhouseOwner.GreenhouseOwner.1367b34bdf2aaa3050ded6e474fbacd2",
						)}{" "}
						<br />{" "}
						{LangString(
							"components.Farm.components.Entrance.components.GreenhouseOwner.GreenhouseOwner.813c4c2d9518f0bc17a1b62de289ac27",
						)}
					</span>
				</div>

				<div className="farm-entrance-block-content__title">
					{LangString(
						"components.Farm.components.Entrance.components.GreenhouseOwner.GreenhouseOwner.9a54a2c86d64fb265ed46d18002fe15e",
					)}
				</div>

				<div className="farm-entrance-block-content__button">
					<div onClick={() => this.startRent()}>RENT</div>
					<span>$ {systemUtil.numberFormat(ACTIVITY_RENT_COST)}</span>
					<p>
						/ {ACTIVITY_RENT_TIME_IN_HOURS}{" "}
						{LangString(
							"components.Farm.components.Entrance.components.GreenhouseOwner.GreenhouseOwner.27a2caf0a30f39bcbf2a26019c891701",
						)}
					</p>
				</div>
			</div>
		);
	}
}

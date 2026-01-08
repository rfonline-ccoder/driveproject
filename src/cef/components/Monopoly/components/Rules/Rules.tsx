import { LangString } from "../../../../modules/lang";
import React from "react";
import "./style.less";

const svg = Object.fromEntries(
	Object.entries(import.meta.glob("../../assets/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
const png = Object.fromEntries(
	Object.entries(import.meta.glob("../../assets/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
const bigBrands = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../assets/bigBrands/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);

const Rules = (props: { hide: () => void }) => {
	return (
		<div className="monopolyRules">
			<div className="monopolyRules-gradient monopolyRules-gradient__top" />
			<div className="monopolyRules-gradient monopolyRules-gradient__bottom" />

			<div className="monopolyRules-header">
				<div className="monopolyRules-header__title">
					{LangString(
						"components.Monopoly.components.Rules.Rules.948d8eeeaec86532fc152626aa1f9e0b",
					)}
				</div>
				<div className="monopolyRules-header-close" onClick={props.hide}>
					<div>
						{LangString(
							"components.Monopoly.components.Rules.Rules.89d4278f69f6951fa09aa1e4c0c3dce6",
						)}
					</div>
					<img src={svg["close"]} alt="" />
				</div>
			</div>

			<div className="monopolyRules-text">
				{LangString(
					"components.Monopoly.components.Rules.Rules.01c5396ef9c092d010c83e1dc5034d0d",
				)}
				<br />
				<br />
				{LangString(
					"components.Monopoly.components.Rules.Rules.f472cd90b78ed87e40509d400272a05a",
				)}
				<br />
				<br />
				{LangString(
					"components.Monopoly.components.Rules.Rules.a373f5d21844a72f6ea5b25426099cdc",
				)}
				<br />
				<br />
				{LangString(
					"components.Monopoly.components.Rules.Rules.e14e3a581107582cdac800e6d9f1cb97",
				)}
			</div>
		</div>
	);
};

export default Rules;

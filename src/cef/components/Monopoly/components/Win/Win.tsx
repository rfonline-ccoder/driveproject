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
const brands = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../assets/brands/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const bigBrands = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../assets/bigBrands/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const png = Object.fromEntries(
	Object.entries(import.meta.glob("../../assets/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
import { CEF } from "../../../../modules/CEF";

const Win = () => {
	return (
		<div className="monopoly-dropCard" onClick={() => CEF.gui.setGui(null)}>
			<div className="monopoly-dropCard-gradient monopoly-dropCard-gradient__top" />
			<div className="monopoly-dropCard-gradient monopoly-dropCard-gradient__bottom" />

			<img src={svg["arrows"]} className="monopoly-dropCard__arrows" alt="" />

			<div className="monopoly-dropCard__title">
				{LangString(
					"components.Monopoly.components.Win.Win.8817693f31a4e902bfda7a2f93e5bcc2",
				)}
			</div>
			<div className="monopoly-dropCard__text">
				{LangString(
					"components.Monopoly.components.Win.Win.94c572d293d1d29d04570f3d621abe10",
				)}
			</div>

			<div className="monopoly-dropCard-list">
				<div className="monopoly-dropCard-card">
					<div className="monopoly-dropCard-card__price">
						<img src={svg["win"]} alt="" />
					</div>
					<div className="monopoly-dropCard-card__brand">
						<img src={png["person"]} alt="" />
					</div>
					<img
						src={png["card"]}
						className="monopoly-dropCard-card__background"
						alt=""
					/>
				</div>
			</div>

			<div className="monopoly-dropCard__description">
				{LangString(
					"components.Monopoly.components.Win.Win.39ac5cec79b185293d9989981df09ea6",
				)}{" "}
				<br />
				{LangString(
					"components.Monopoly.components.Win.Win.94d3773852f98492dfd8368ff15e8374",
				)}
			</div>
		</div>
	);
};

export default Win;

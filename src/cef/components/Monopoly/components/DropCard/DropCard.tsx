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
import { FIRM_ID_TO_BRAND_IMAGE } from "../../config";

const DropCard = (props: { firmId: number; hide: () => void }) => {
	return (
		<div className="monopoly-dropCard" onClick={props.hide}>
			<div className="monopoly-dropCard-gradient monopoly-dropCard-gradient__top" />
			<div className="monopoly-dropCard-gradient monopoly-dropCard-gradient__bottom" />

			<img src={svg["arrows"]} className="monopoly-dropCard__arrows" alt="" />

			<div className="monopoly-dropCard__title">
				{LangString(
					"components.Monopoly.components.DropCard.DropCard.6dda3a175b62f2204e445bea5df63939",
				)}
			</div>

			<div className="monopoly-dropCard-list">
				<div className="monopoly-dropCard-card">
					<div className="monopoly-dropCard-card__price">
						<img src={svg["new"]} alt="" />
					</div>
					<div className="monopoly-dropCard-card__brand">
						<img
							src={bigBrands[`${FIRM_ID_TO_BRAND_IMAGE.get(props.firmId)}`]}
							alt=""
						/>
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
					"components.Monopoly.components.DropCard.DropCard.f89dcba2d36aff0c31ac4952384c0d8f",
				)}{" "}
				<br />
				{LangString(
					"components.Monopoly.components.DropCard.DropCard.9159cdc73e6b6b769e88cfad8a82f5ac",
				)}
			</div>
		</div>
	);
};

export default DropCard;

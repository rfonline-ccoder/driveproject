import { LangString } from "../../../../modules/lang";
import React from "react";
import "./style.less";

const png = Object.fromEntries(
	Object.entries(import.meta.glob("../../assets/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("../../assets/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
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
const brands = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../assets/brands/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const bonuses = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../assets/bonuses/*.svg", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.svg$/)[1];
		return [name, value.default];
	}),
);
const cards = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../assets/cards/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const dice = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../assets/dice/*.svg", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.svg$/)[1];
		return [name, value.default];
	}),
);
const figurines = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../assets/figurines/*.svg", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.svg$/)[1];
		return [name, value.default];
	}),
);
import { IMonopolyPlayerDTO } from "../../../../../shared/boardGames/monopoly/playerDTO";
import {
	FIRM_ID_TO_BRAND_IMAGE,
	FIRM_ID_TO_CARD_COLOR,
	FIRM_ID_TO_COST,
	PLAYER_IDX_TO_IMAGE,
} from "../../config";

const RightSide = (props: {
	player: IMonopolyPlayerDTO;
	idx: number;
	showRules: () => void;
}) => {
	return (
		<div className="monopoly-rightSide">
			<div className="monopoly-rightSide-rules" onClick={props.showRules}>
				<img src={svg["rules"]} alt="" />
				{LangString(
					"components.Monopoly.components.RightSide.RightSide.f1b16af531f599e3e11e8af54ff7ce5a",
				)}
			</div>

			<div className="monopoly-rightSide__title">
				{LangString(
					"components.Monopoly.components.RightSide.RightSide.ae847c497a084f188e693db88430d394",
				)}
			</div>

			<div className="monopoly-rightSide-info">
				<div className="monopoly-rightSide-info__image">
					<img
						src={figurines[`${PLAYER_IDX_TO_IMAGE.get(props.idx)}`]}
						alt=""
					/>
				</div>
				<div className="monopoly-rightSide-info-text">
					<div className="monopoly-rightSide-info-text__name">
						{props.player?.name ??
							LangString(
								"components.Monopoly.components.RightSide.RightSide.29e1f5e4728992632ddb4058c7fccd1e",
							)}
					</div>
					<div className="monopoly-rightSide-info-text__balance">
						<img src={svg["wallet"]} alt="" />$ {props.player?.balance ?? 0}
					</div>
				</div>
			</div>

			<div className="monopoly-rightSide__title">
				{LangString(
					"components.Monopoly.components.RightSide.RightSide.986e692c44fb8e8dd326a235cdd07ac8",
				)}
			</div>

			<div className="monopoly-rightSide-list">
				{props.player?.ownedFirmIds.map((firmId) => {
					return (
						<div className="monopoly-rightSide-list-block">
							<div
								className={`monopoly-rightSide-list-block__line monopoly-rightSide-list-block__line-${FIRM_ID_TO_CARD_COLOR.get(firmId)}`}
							/>
							<img
								src={brands[`${FIRM_ID_TO_BRAND_IMAGE.get(firmId)}`]}
								alt=""
								className="monopoly-rightSide-list-block__logo"
							/>
							<img
								src={svg["tax"]}
								alt=""
								className="monopoly-rightSide-list-block__tax"
							/>
							<div className="monopoly-rightSide-list-block__money">
								+$ {FIRM_ID_TO_COST.get(firmId)}
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default RightSide;

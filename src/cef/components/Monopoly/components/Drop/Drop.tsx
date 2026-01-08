import { LangString } from "../../../../modules/lang";
import React, { useCallback, useEffect } from "react";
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
import { FIRM_ID_TO_BRAND_IMAGE, FIRM_ID_TO_COST } from "../../config";
import { CustomEvent } from "../../../../modules/custom.event";

const Drop = (props: { fieldId: number; hide: () => void }) => {
	const reject = useCallback(() => {
		CustomEvent.triggerServer("monopoly:buy:reject");
		props.hide();
	}, []);

	const confirm = useCallback(() => {
		CustomEvent.triggerServer("monopoly:buy:confirm");
		props.hide();
	}, []);

	useEffect(() => {
		const t = setTimeout(reject, 20000);
		return () => clearTimeout(t);
	}, []);

	return (
		<div className="monopoly-drop">
			<div className="monopoly-drop-gradient monopoly-drop-gradient__top" />
			<div className="monopoly-drop-gradient monopoly-drop-gradient__bottom" />

			<img src={svg["arrows"]} className="monopoly-drop__arrows" alt="" />

			<div className="monopoly-drop__title">
				{LangString(
					"components.Monopoly.components.Drop.Drop.89302c233d333b3ab7a2a32d296dbe83",
				)}
			</div>
			<img
				src={brands[`${FIRM_ID_TO_BRAND_IMAGE.get(props.fieldId)}`]}
				className={"monopoly-drop__image"}
				alt=""
			/>
			<div className="monopoly-drop__title">
				{LangString(
					"components.Monopoly.components.Drop.Drop.73f4c512007bfbff254abc5a48e22749",
				)}
			</div>
			<div className="monopoly-drop__text">
				{LangString(
					"components.Monopoly.components.Drop.Drop.105b388306145e986f78241d761d2a0c",
				)}{" "}
				<br />{" "}
				{LangString(
					"components.Monopoly.components.Drop.Drop.de9bb8eb13301f335d76e07ae8a18d21",
				)}
			</div>

			<div className="monopoly-drop-buttons">
				<div className="monopoly-drop-buttons__left" onClick={confirm}>
					{LangString(
						"components.Monopoly.components.Drop.Drop.a470b0a7996c9e7b3b58f9d958c6d03d",
					)}{" "}
					{FIRM_ID_TO_COST.get(props.fieldId)}
				</div>
				<div className="monopoly-drop-buttons__right" onClick={reject}>
					{LangString(
						"components.Monopoly.components.Drop.Drop.4db2818ed41380b6e8fdf0360f21842c",
					)}
				</div>
			</div>
		</div>
	);
};

export default Drop;

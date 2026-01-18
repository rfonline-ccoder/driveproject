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

const GameOver = () => {
	return (
		<div className="monopoly-gameOver">
			<div className="monopoly-gameOver-gradient gameOver-gradient__top" />
			<div className="monopoly-gameOver-gradient gameOver-gradient__bottom" />

			<img src={svg["arrows"]} className="monopoly-gameOver__arrows" alt="" />

			<div className="monopoly-gameOver__title">
				{LangString(
					"components.Monopoly.components.GameOver.GameOver.3439b03b1e5e494e6cf6e65d12648499",
				)}
			</div>
			<div className="monopoly-gameOver__text">
				{LangString(
					"components.Monopoly.components.GameOver.GameOver.cb9d221f7325b3aecf3d55beabc56a7d",
				)}{" "}
				<br />
				{LangString(
					"components.Monopoly.components.GameOver.GameOver.d7a63448b52dc8941ca9ac7b678c34ce",
				)}
			</div>

			<div className="monopoly-gameOver-buttons">
				<div className="monopoly-gameOver-buttons__left">
					{LangString(
						"components.Monopoly.components.GameOver.GameOver.fc516857f71c7bcab06f0c8cf94961c4",
					)}
				</div>
				<div className="monopoly-gameOver-buttons__right">
					{LangString(
						"components.Monopoly.components.GameOver.GameOver.4237cf892b504fd553e1e1f6958454b4",
					)}
				</div>
			</div>
		</div>
	);
};

export default GameOver;

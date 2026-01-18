import { LangString } from "../../../../modules/lang";
import React from "react";
import "./style.less";

const bigBrands = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../assets/bigBrands/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);

const Auction = () => {
	return (
		<div className="monopoly-auction">
			<div className="monopoly-auction-image">
				<img src={bigBrands["chanel"]} alt="" />
				<div className="monopoly-auction-image__title">
					{LangString(
						"components.Monopoly.components.Auction.Auction.edeeb431ed54b9b50be0afb579e7ad12",
					)}
				</div>
			</div>
			<hr />
			<div className="monopoly-auction__title">
				<div>
					{LangString(
						"components.Monopoly.components.Auction.Auction.8469be96200dccd209063d28d6f5a39b",
					)}
				</div>
				{LangString(
					"components.Monopoly.components.Auction.Auction.f8611603c12a0538e9dc2355a63d431e",
				)}
			</div>
			<div className="monopoly-auction__button monopoly-auction__button-orange">
				{LangString(
					"components.Monopoly.components.Auction.Auction.93bb4d86457aebacc9cc9c2740c1d0e4",
				)}
			</div>
			<div className="monopoly-auction__button">
				{LangString(
					"components.Monopoly.components.Auction.Auction.0f8e0b831f225fc9178b181bb5f336f2",
				)}
			</div>
		</div>
	);
};

export default Auction;

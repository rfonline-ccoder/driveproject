import React, { Component } from "react";
import "./PremiumPage.less";

interface PremiumPageProps {
	playerData: any;
	onAction: (data: any) => void;
}

interface PremiumPageState {
	sortPrice: number;
}

interface PremiumItemProps {
	id: number;
	name: string;
	price: number;
	image: string;
	advantages: string[];
	onBuy: () => void;
}

const PremiumItem: React.FC<PremiumItemProps> = ({
	name,
	price,
	image,
	advantages,
	onBuy,
}) => {
	return (
		<div className="premium-item-wrapper">
			<div className="premium-item-img">
				<img src={image} alt={name} />
			</div>
			<div className="premium-item-footer">
				<div className="premium-item-name">{name}</div>
				<div className="premium-item-price">
					{price.toLocaleString()}
					<img className="premium-item-price-img" src="./assets/coin.svg" alt="" />
				</div>
			</div>
			<button className="premium-item-buy" onClick={onBuy}>
				Купить
			</button>
			<div className="premium-item-advantages">
				{advantages.map((item, index) => (
					<div key={index} className="premium-item-advantages-box">
						<span className="premium-item-advantages-box-text">{item}</span>
					</div>
				))}
			</div>
		</div>
	);
};

export class PremiumPage extends Component<PremiumPageProps, PremiumPageState> {
	constructor(props: PremiumPageProps) {
		super(props);
		this.state = {
			sortPrice: 0,
		};
	}

	get getFilteredItems() {
		const { playerData } = this.props;
		const { sortPrice } = this.state;

		let array = [...(playerData?.premium || [])];

		// Сортировка по цене
		if (sortPrice !== null) {
			array.sort((a: any, b: any) => {
				const priceComparison = parseFloat(b.price) - parseFloat(a.price);
				return sortPrice === 0 ? priceComparison : -priceComparison;
			});
		}

		return array;
	}

	buy = (id: number) => {
		if (window.mp) {
			window.mp.trigger("cef::playerPanel:shop:premium:buy", id);
		}
	};

	render() {
		const filteredItems = this.getFilteredItems;

		return (
			<div className="premium">
				<div className="premium-list">
					{filteredItems.map((item: any, index: number) => (
						<PremiumItem
							key={index}
							id={item.id}
							name={item.name}
							price={item.price}
							image={item.img}
							advantages={item.advantages || []}
							onBuy={() => this.buy(item.id)}
						/>
					))}
				</div>
			</div>
		);
	}
}


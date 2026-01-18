import React, { Component } from "react";
import "./StartPackPage.less";

interface StartPackPageProps {
	playerData: any;
	onAction: (data: any) => void;
}

interface StartPackPageState {
	sortPrice: number;
}

interface StartPackItemProps {
	id: number;
	name: string;
	price: number;
	image: string;
	advantages: string[];
	onBuy: () => void;
}

const StartPackItem: React.FC<StartPackItemProps> = ({
	name,
	price,
	image,
	advantages,
	onBuy,
}) => {
	return (
		<div className="startPack-item-wrapper">
			<div className="startPack-item-img">
				<img src={image} alt={name} />
			</div>
			<div className="startPack-item-footer">
				<div className="startPack-item-name">{name}</div>
				<div className="startPack-item-price">
					{price.toLocaleString()}
					<img className="startPack-item-price-img" src="./assets/coin.svg" alt="" />
				</div>
			</div>
			<button className="startPack-item-buy" onClick={onBuy}>
				Купить
			</button>
			<div className="startPack-item-advantages">
				{advantages.map((item, index) => (
					<div key={index} className="startPack-item-advantages-box">
						<span className="startPack-item-advantages-box-text">{item}</span>
					</div>
				))}
			</div>
		</div>
	);
};

export class StartPackPage extends Component<
	StartPackPageProps,
	StartPackPageState
> {
	constructor(props: StartPackPageProps) {
		super(props);
		this.state = {
			sortPrice: 0,
		};
	}

	get getFilteredItems() {
		const { playerData } = this.props;
		const { sortPrice } = this.state;

		let array = [...(playerData?.startPack || [])];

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
			window.mp.trigger("cef::playerPanel:shop:startPack:buy", id);
		}
	};

	render() {
		const filteredItems = this.getFilteredItems;

		return (
			<div className="startPack">
				<div className="startPack-list">
					{filteredItems.map((item: any, index: number) => (
						<StartPackItem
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


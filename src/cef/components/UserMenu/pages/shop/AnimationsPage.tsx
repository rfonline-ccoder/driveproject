import React, { Component } from "react";
import "./AnimationsPage.less";

interface AnimationsPageProps {
	playerData: any;
	onAction: (data: any) => void;
}

interface AnimationsPageState {
	filter: string;
	sortPrice: number;
}

interface AnimationItemProps {
	id: number;
	name: string;
	price: number;
	image: string;
	discount: number;
	onClick: () => void;
}

const AnimationItem: React.FC<AnimationItemProps> = ({
	name,
	price,
	image,
	discount,
	onClick,
}) => {
	return (
		<div className="animation-item" onClick={onClick}>
			{discount > 0 && (
				<div className="animation-item-discount">-{discount}%</div>
			)}
			<div className="animation-item-image">
				<img src={image} alt={name} />
			</div>
			<div className="animation-item-info">
				<div className="animation-item-info-name">{name}</div>
				<div className="animation-item-info-price">
					{discount > 0 ? (
						<>
							<span className="animation-item-info-price-old">{price}</span>
							<span className="animation-item-info-price-new">
								{Math.round(price * (1 - discount / 100))}
							</span>
						</>
					) : (
						<span>{price}</span>
					)}
					<img className="animation-item-info-price-icon" src="./assets/coin.svg" alt="" />
				</div>
			</div>
		</div>
	);
};

export class AnimationsPage extends Component<
	AnimationsPageProps,
	AnimationsPageState
> {
	constructor(props: AnimationsPageProps) {
		super(props);
		this.state = {
			filter: "",
			sortPrice: 0,
		};
	}

	get getFilteredItems() {
		const { playerData } = this.props;
		const { filter, sortPrice } = this.state;
		const filterLowerCase = filter.toLowerCase();

		let array = [...(playerData?.animations || [])];

		// Сортировка по цене
		if (sortPrice !== null) {
			array.sort((a: any, b: any) => {
				const priceComparison = parseFloat(b.price) - parseFloat(a.price);
				return sortPrice === 0 ? priceComparison : -priceComparison;
			});
		}

		// Фильтрация по поиску
		return array.filter((item: any) => {
			if (!filterLowerCase) {
				return true;
			}
			return item?.name?.toLowerCase().includes(filterLowerCase);
		});
	}

	action = (item: any) => {
		this.props.onAction({
			itemType: "animation",
			id: item.id,
			name: item.name,
			price: item.price,
			image: item.img,
			rarity: item.rarity,
			discount: item.discount,
		});
	};

	render() {
		const { filter } = this.state;
		const filteredItems = this.getFilteredItems;

		return (
			<div className="animations">
				<div className="filter">
					<div className="search">
						<img
							className="search-img"
							src="../../../../assets/shop/search.svg"
							alt=""
						/>
						<input
							className="search-input"
							type="text"
							value={filter}
							onChange={(e) => this.setState({ filter: e.target.value })}
							placeholder="Поиск"
						/>
					</div>
				</div>
				<div className="list">
					{filteredItems.map((item: any, index: number) => (
						<AnimationItem
							key={index}
							id={item.id}
							name={item.name}
							price={item.price}
							image={item.img}
							discount={item.discount || 0}
							onClick={() => this.action(item)}
						/>
					))}
				</div>
			</div>
		);
	}
}


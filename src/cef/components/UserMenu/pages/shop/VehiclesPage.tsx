import React, { Component } from "react";
import "./VehiclesPage.less";
import vehiclesConfig from "./vehicles.config.json";

interface VehiclesPageProps {
	playerData: any;
	onAction: (data: any) => void;
}

interface VehiclesPageState {
	filter: string;
	tankTypeFilter: number;
}

interface VehicleItemProps {
	id: number;
	name: string;
	price: number;
	image: string;
	rarity: string;
	engineType: number;
	discount: number;
	onClick: () => void;
}

const VehicleItem: React.FC<VehicleItemProps> = ({
	name,
	price,
	image,
	rarity,
	engineType,
	discount,
	onClick,
}) => {
	return (
		<div className="vehicle-item" onClick={onClick}>
			{discount > 0 && (
				<div className="vehicle-item-discount">-{discount}%</div>
			)}
			<div className={`vehicle-item-rarity vehicle-item-rarity-${rarity}`}>
				{rarity}
			</div>
			<div className="vehicle-item-image">
				<img src={image} alt={name} />
			</div>
			<div className="vehicle-item-info">
				<div className="vehicle-item-info-name">{name}</div>
				<div className="vehicle-item-info-price">
					{discount > 0 ? (
						<>
							<span className="vehicle-item-info-price-old">{price}</span>
							<span className="vehicle-item-info-price-new">
								{Math.round(price * (1 - discount / 100))}
							</span>
						</>
					) : (
						<span>{price}</span>
					)}
					<img className="vehicle-item-info-price-icon" src="./assets/coin.svg" alt="" />
				</div>
			</div>
		</div>
	);
};

export class VehiclesPage extends Component<VehiclesPageProps, VehiclesPageState> {
	constructor(props: VehiclesPageProps) {
		super(props);
		this.state = {
			filter: "",
			tankTypeFilter: 0,
		};
	}

	get vehicles() {
		// Используем конфиг файл для машин
		return vehiclesConfig.vehicles || [];
	}

	get getFilteredItems() {
		const { filter, tankTypeFilter } = this.state;
		const filterLowerCase = filter.toLowerCase();

		return this.vehicles.filter((item: any) => {
			const matchesFilter = !filterLowerCase || item?.name?.toLowerCase().includes(filterLowerCase);
			const matchesType = item?.engineType === tankTypeFilter;
			return matchesFilter && matchesType;
		});
	}

	selectTank = (tank: number) => {
		this.setState({ tankTypeFilter: tank });
	};

	action = (item: any) => {
		this.props.onAction({
			itemType: "vehicle",
			id: item.id,
			name: item.name,
			price: item.price,
			image: item.img || item.image,
			rarity: item.rarity,
			add: item.engineType ? "electro" : "tank",
			discount: item.discount,
		});
	};

	render() {
		const { filter, tankTypeFilter } = this.state;
		const filteredItems = this.getFilteredItems;

		return (
			<div className="vehicles">
				<div className="filter">
					<div className="engineType">
						<div
							className={`engineType-box engineType-tank ${
								tankTypeFilter === 0 ? "engineType-box-active" : ""
							}`}
							onClick={() => this.selectTank(0)}
						>
							<svg width="18" height="18" viewBox="0 0 18 18" fill="none">
								<path
									d="M9 0L10.5 6H15L11.25 9.75L12.75 15.75L9 12L5.25 15.75L6.75 9.75L3 6H7.5L9 0Z"
									fill="white"
									fillOpacity="0.5"
								/>
							</svg>
						</div>
						<div
							className={`engineType-box engineType-electro ${
								tankTypeFilter === 1 ? "engineType-box-active" : ""
							}`}
							onClick={() => this.selectTank(1)}
						>
							<svg width="18" height="18" viewBox="0 0 10 19" fill="none">
								<path
									d="M0.948673 11.3792C0.221334 11.3792 -0.234651 10.5998 0.12621 9.97342L5.44648 0.738628C5.71306 0.275916 6.42753 0.541259 6.32215 1.06384L5.00001 7.62085H9.05133C9.77867 7.62085 10.2347 8.40021 9.87379 9.02659L4.55353 18.2614C4.28696 18.7241 3.57249 18.4587 3.67786 17.9362L5.00001 11.3792H0.948673Z"
									fill="white"
									fillOpacity="0.5"
								/>
							</svg>
						</div>
					</div>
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
						<VehicleItem
							key={index}
							id={item.id}
							name={item.name}
							price={item.price}
							image={item.img || item.image}
							rarity={item.rarity}
							engineType={item.engineType}
							discount={item.discount || 0}
							onClick={() => this.action(item)}
						/>
					))}
				</div>
			</div>
		);
	}
}


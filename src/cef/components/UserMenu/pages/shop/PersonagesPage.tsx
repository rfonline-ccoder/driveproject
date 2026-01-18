import React, { Component } from "react";
import "./PersonagesPage.less";

interface PersonagesPageProps {
	playerData: any;
	onAction: (data: any) => void;
	onOpenNickModal: () => void;
}

interface PersonagesPageState {
	filter: string;
	isNickModalOpen: boolean;
	nickName: string;
}

interface PersonageItemProps {
	id: number;
	name: string;
	price: number;
	image: string;
	discount: number;
	onClick: () => void;
}

const PersonageItem: React.FC<PersonageItemProps> = ({
	name,
	price,
	image,
	discount,
	onClick,
}) => {
	return (
		<div className="personage-item" onClick={onClick}>
			{discount > 0 && (
				<div className="personage-item-discount">-{discount}%</div>
			)}
			<div className="personage-item-image">
				<img src={image} alt={name} />
			</div>
			<div className="personage-item-info">
				<div className="personage-item-info-name">{name}</div>
				<div className="personage-item-info-price">
					{discount > 0 ? (
						<>
							<span className="personage-item-info-price-old">{price}</span>
							<span className="personage-item-info-price-new">
								{Math.round(price * (1 - discount / 100))}
							</span>
						</>
					) : (
						<span>{price}</span>
					)}
					<img className="personage-item-info-price-icon" src="./assets/coin.svg" alt="" />
				</div>
			</div>
		</div>
	);
};

export class PersonagesPage extends Component<
	PersonagesPageProps,
	PersonagesPageState
> {
	constructor(props: PersonagesPageProps) {
		super(props);
		this.state = {
			filter: "",
			isNickModalOpen: false,
			nickName: "",
		};
	}

	get getFilteredItems() {
		const { playerData } = this.props;
		const { filter } = this.state;
		const filterLowerCase = filter.toLowerCase();

		return (playerData?.personages || []).filter((item: any) => {
			if (!filterLowerCase) {
				return true;
			}
			return item?.name?.toLowerCase().includes(filterLowerCase);
		});
	}

	action = (item: any) => {
		if (item.name === "Смена ника") {
			this.setState({ isNickModalOpen: true });
			this.props.onOpenNickModal();
		} else if (item.name === "Снятие варна") {
			// Отправка на сервер для снятия варна
			if (window.mp) {
				window.mp.trigger("cef::playerPanel:shop:removeWarn");
			}
		} else {
			this.props.onAction({
				itemType: "personages",
				id: item.id,
				name: item.name,
				price: item.price,
				image: item.img,
				rarity: item.rarity,
				discount: item.discount,
			});
		}
	};

	buyNick = () => {
		const { nickName } = this.state;
		if (nickName.length === 0) return;

		if (window.mp) {
			window.mp.trigger("cef::playerPanel:shop:nick", nickName);
		}

		this.setState({ isNickModalOpen: false, nickName: "" });
	};

	closeNickModal = () => {
		this.setState({ isNickModalOpen: false, nickName: "" });
	};

	render() {
		const { filter, isNickModalOpen, nickName } = this.state;
		const filteredItems = this.getFilteredItems;

		// Добавляем стандартные опции
		const items = [
			{
				id: -1,
				name: "Смена ника",
				price: 200,
				img: "",
				discount: 0,
			},
			{
				id: -2,
				name: "Снятие варна",
				price: 0,
				img: "",
				discount: 0,
			},
			...filteredItems,
		];

		return (
			<div className="personages">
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
					{items.map((item: any, index: number) => (
						<PersonageItem
							key={index}
							id={item.id}
							name={item.name}
							price={item.price}
							image={item.img || ""}
							discount={item.discount || 0}
							onClick={() => this.action(item)}
						/>
					))}
				</div>

				{isNickModalOpen && (
					<div className="modalNick-overlay" onClick={this.closeNickModal}>
						<div className="modalNick" onClick={(e) => e.stopPropagation()}>
							<div className="modalNick-inner">
								<div className="modalNick-header">
									<span className="modalNick-header-text">Смена ника</span>
									<div
										className="modalNick-header-close"
										onClick={this.closeNickModal}
									>
										<svg
											width="24"
											height="24"
											viewBox="0 0 24 24"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M18 6L6 18M6 6L18 18"
												stroke="white"
												strokeWidth="2"
												strokeLinecap="round"
											/>
										</svg>
									</div>
								</div>
								<div className="modalNick-text">
									С помощью данного предмета, вы можете изменить свой ник
								</div>
								<div className="modalNick-nick">
									<input
										className="modalNick-nick-input"
										type="text"
										placeholder="Введите новый ник"
										value={nickName}
										onChange={(e) => this.setState({ nickName: e.target.value })}
									/>
								</div>
								<div className="modalNick-btns">
									<div className="modalNick-btns-box" onClick={this.buyNick}>
										200
										<img
											className="modalNick-btns-box-coin"
											src="./assets/coin.svg"
											alt=""
										/>
									</div>
									<div
										className="modalNick-btns-box modalNick-btns-box-cancel"
										onClick={this.closeNickModal}
									>
										Отмена
									</div>
								</div>
							</div>
						</div>
					</div>
				)}
			</div>
		);
	}
}


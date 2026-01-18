import React, { Component } from "react";
import "./ShopPage.less";
import { CasesPage } from "./CasesPage";
import { CurrencyPage } from "./CurrencyPage";
import { VehiclesPage } from "./VehiclesPage";
import { PersonagesPage } from "./PersonagesPage";
import { AnimationsPage } from "./AnimationsPage";
import { PremiumPage } from "./PremiumPage";
import { StartPackPage } from "./StartPackPage";

interface ShopPageProps {
	playerData: any;
}

interface ShopPageState {
	currentPage: string;
	modalBuy: any;
	isModalNick: boolean;
}

const pagesList = [
	{ route: "cases", name: "Кейсы" },
	{ route: "clothes", name: "Одежда" },
	{ route: "currency", name: "Валюта" },
	{ route: "vehicles", name: "Транспорт" },
	{ route: "personages", name: "Персонаж" },
	{ route: "animations", name: "Анимации" },
	{ route: "premium", name: "Премиум" },
	{ route: "startPack", name: "Стартовые наборы" },
];

export class ShopPage extends Component<ShopPageProps, ShopPageState> {
	constructor(props: ShopPageProps) {
		super(props);
		this.state = {
			currentPage: "cases",
			modalBuy: null,
			isModalNick: false,
		};
	}

	selectPage = (page: { route: string }) => {
		this.setState({ currentPage: page.route });
	};

	closeModalBuy = () => {
		this.setState({ modalBuy: null });
	};

	closeModalNick = () => {
		this.setState({ isModalNick: false });
	};

	action = (data: any) => {
		this.setState({
			modalBuy: {
				itemType: data.itemType,
				id: data.id,
				discount: data.discount,
				image: data.image,
				text: data.name,
				price: data.price,
				add: data.add,
				rarity: data.rarity,
			},
		});
	};

	renderPage = () => {
		const { currentPage } = this.state;
		const { playerData } = this.props;

		switch (currentPage) {
			case "cases":
				return <CasesPage playerData={playerData} onAction={this.action} />;
			case "currency":
				return <CurrencyPage playerData={playerData} />;
			case "vehicles":
				return <VehiclesPage playerData={playerData} onAction={this.action} />;
			case "personages":
				return (
					<PersonagesPage
						playerData={playerData}
						onAction={this.action}
						onOpenNickModal={() => this.setState({ isModalNick: true })}
					/>
				);
			case "animations":
				return <AnimationsPage playerData={playerData} onAction={this.action} />;
			case "premium":
				return <PremiumPage playerData={playerData} onAction={this.action} />;
			case "startPack":
				return <StartPackPage playerData={playerData} onAction={this.action} />;
			case "clothes":
				return <div>Одежда (НА РАЗРАБОТКЕ)</div>;
			default:
				return <CasesPage playerData={playerData} onAction={this.action} />;
		}
	};

	render() {
		const { currentPage } = this.state;

		return (
			<div className="panelMenu_conteiner_content-shop">
				<div className="panelMenu_conteiner_content-shop_header">
					<div className="panelMenu_conteiner_content-shop_header-pages">
						{pagesList.map((item, index) => (
							<div
								key={index}
								className={`panelMenu_conteiner_content-shop_header-pages__item ${
									currentPage === item.route ? "active" : ""
								}`}
								onClick={() => this.selectPage(item)}
							>
								{item.name}
							</div>
						))}
					</div>
				</div>
				<div className="panelMenu_conteiner_content-shop_content">
					{this.renderPage()}
				</div>
			</div>
		);
	}
}


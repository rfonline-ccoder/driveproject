import React, { Component } from "react";
import { CustomEvent } from "../../modules/custom.event";
import { CEF } from "../../modules/CEF";
import { systemUtil } from "../../../shared/system";
import "./panelMenu.less";
import { UserPage } from "./pages/UserPage";
import { SkillsPage } from "./pages/SkillsPage";
import { CarsPage } from "./pages/CarsPage";
import { ShopPage } from "./pages/shop/ShopPage";
import { ReportsPage } from "./pages/ReportsPage";
import { ForbesPage } from "./pages/ForbesPage";
import { BattlePassPage } from "./pages/BattlePassPage";
import { FaqPage } from "./pages/FaqPage";
import { SettingsPage } from "./pages/SettingsPage";

const svg = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/svg/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);

const pagesData = [
	{ Name: "Персонаж", icon: "user", nav: "user" },
	{ Name: "Навыки", icon: "skills", nav: "skills" },
	{ Name: "Транспорт", icon: "cars", nav: "cars" },
	{ Name: "Магазин", icon: "shop", nav: "shop" },
	{ Name: "Обращения", icon: "reports", nav: "reports" },
	{ Name: "Forbes", icon: "forbes", nav: "forbes" },
	{ Name: "Боевой пропуск", icon: "battlePass", nav: "battlepass" },
	{ Name: "Помощь", icon: "faq", nav: "faq" },
	{ Name: "Настройки", icon: "settings", nav: "settings" },
];

interface NewUserMenuState {
	page: string;
	playerData: any;
	reportData: any;
	forbesData: any;
	battlePassData: any;
	settingsData: any;
}

export class NewUserMenu extends Component<{}, NewUserMenuState> {
	constructor(props: any) {
		super(props);
		this.state = {
			page: "user",
			playerData: {
				Name: "Игрок",
				lvl: 1,
				exp: 0,
				login: "Player",
				coins: 0,
				money: 0,
				uuid: 0,
				cars: [],
				house: null,
				biz: null,
				fraction: null,
				work: null,
				license: [],
				friends: 0,
				dateRegister: "",
				arrests: 0,
				blcks: 0,
				kills: 0,
				death: 0,
				warns: 0,
				allMoneyConvert: 0,
				skillsData: [],
				cases: [],
				currency: [],
				vehicles: [],
				personages: [],
				animations: [],
				premium: [],
				startPack: [],
			},
			reportData: {
				isAdmin: false,
				reports: [],
				stats: { list: [] },
			},
			forbesData: {
				list: [],
			},
			battlePassData: {
				currentExp: 0,
				ending: 0,
				quests: [],
				rating: [],
				freeExp: { exp: 0, time: 0 },
				list: [],
			},
			settingsData: {
				aim: [],
				game: [],
				bind: [],
			},
		};
	}

	componentDidMount() {
		// Подключение к событиям сервера для получения данных
		if (window.mp) {
			// Запрос начальных данных при открытии меню
			window.mp.trigger("cef::playerPanel:open");
			CustomEvent.register(
				"server::playerPanel:character:loginSocialName",
				(data: { login: string; social: string; Name: string }) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							login: data.login,
							Name: data.Name,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:character:lvlExp",
				(data: { lvl: number; exp: number }) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							lvl: data.lvl,
							exp: data.exp,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:character:uuid",
				(data: { uuid: number }) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							uuid: data.uuid,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:character:money",
				(data: { money: number }) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							money: data.money,
						},
					});
				},
			);

			// Обработчик для донат валюты (если передается отдельно)
			CustomEvent.register(
				"server::playerPanel:character:coins",
				(data: { coins: number | string }) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							coins: typeof data.coins === 'string' ? data.coins : String(data.coins),
						},
					});
				},
			);

			// Также поддерживаем старое событие для совместимости
			if (CustomEvent && CustomEvent.register) {
				CustomEvent.register(
					"mainmenu:coins",
					(coins: number) => {
						this.setState({
							playerData: {
								...this.state.playerData,
								coins: String(coins),
							},
						});
					},
				);
			}

			CustomEvent.register(
				"server::playerPanel:character:house",
				(data: {
					name: string;
					garage: number;
					district: string;
					street: string;
				}) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							house: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:character:business",
				(data: { name: string; district: string; street: string }) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							biz: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:character:fraction",
				(data: { name: string; rank: string }) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							fraction: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:character:work",
				(data: { name: string; lvl: number }) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							work: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:character:license",
				(data: Array<{ uuid: number; img: string; text: string }>) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							license: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:skills:info",
				(data: {
					friends: number;
					dateRegister: string;
					arrests: number;
					blcks: number;
					kills: number;
					death: number;
					warns: number;
					allMoneyConvert: number;
				}) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							...data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:skills:data",
				(data: Array<{
					title: string;
					description: string;
					currentExp: number;
					maxExp: number;
					currentLvl: number;
				}>) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							skillsData: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:cars:data",
				(data: any[]) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							cars: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:shop:cases",
				(data: any[]) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							cases: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:shop:currency",
				(data: any[]) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							currency: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:shop:vehicles",
				(data: any[]) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							vehicles: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:shop:personages",
				(data: any[]) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							personages: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:shop:animations",
				(data: any[]) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							animations: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:shop:premium",
				(data: any[]) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							premium: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:shop:startPack",
				(data: any[]) => {
					this.setState({
						playerData: {
							...this.state.playerData,
							startPack: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:reports:admin",
				(data: { state: boolean }) => {
					this.setState({
						reportData: {
							...this.state.reportData,
							isAdmin: data.state,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:reports:data",
				(data: any[]) => {
					this.setState({
						reportData: {
							...this.state.reportData,
							reports: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:reports:stats",
				(data: any) => {
					this.setState({
						reportData: {
							...this.state.reportData,
							stats: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:forbes:data",
				(data: any[]) => {
					this.setState({
						forbesData: {
							list: data,
						},
					});
				},
			);

			// BattlePass события
			CustomEvent.register(
				"server::playerPanel:battlePass:currentExp",
				(currentExp: number) => {
					this.setState({
						battlePassData: {
							...this.state.battlePassData,
							currentExp: currentExp,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:battlePass:ending",
				(ending: number) => {
					this.setState({
						battlePassData: {
							...this.state.battlePassData,
							ending: ending,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:battlePass:quests",
				(quests: any) => {
					this.setState({
						battlePassData: {
							...this.state.battlePassData,
							quests: quests,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:battlePass:rating",
				(rating: any[]) => {
					this.setState({
						battlePassData: {
							...this.state.battlePassData,
							rating: rating,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:battlePass:freeExp",
				(freeExp: { exp: number; time: number }) => {
					this.setState({
						battlePassData: {
							...this.state.battlePassData,
							freeExp: freeExp,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:battlePass:list",
				(list: any[]) => {
					this.setState({
						battlePassData: {
							...this.state.battlePassData,
							list: list,
						},
					});
				},
			);

			// Settings события
			CustomEvent.register(
				"server::playerPanel:settings:aim",
				(data: any[]) => {
					this.setState({
						settingsData: {
							...this.state.settingsData,
							aim: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:settings:game",
				(data: any[]) => {
					this.setState({
						settingsData: {
							...this.state.settingsData,
							game: data,
						},
					});
				},
			);

			CustomEvent.register(
				"server::playerPanel:settings:bind",
				(data: any[]) => {
					this.setState({
						settingsData: {
							...this.state.settingsData,
							bind: data,
						},
					});
				},
			);
		}

		// Обработка ESC для закрытия
		document.addEventListener("keyup", this.handleKeyUp);
	}

	componentWillUnmount() {
		document.removeEventListener("keyup", this.handleKeyUp);
		// Очистка обработчиков событий при размонтировании компонента
		if (window.mp && window.mp.events) {
			// В RAGE:MP события автоматически очищаются при размонтировании
			// Но можно добавить явную очистку, если нужно
		}
	}

	handleKeyUp = (event: KeyboardEvent) => {
		if (event.keyCode === 27) {
			this.onClose();
		}
	};

	setPage = (page: { nav: string }) => {
		this.setState({ page: page.nav });
	};

	onClose = () => {
		if (window.mp) {
			window.mp.trigger("client.gameMenu.close");
		}
	};

	formatNumber = (num: number) => {
		return systemUtil.numberFormat(num);
	};

	renderPage = () => {
		switch (this.state.page) {
			case "user":
				return <UserPage playerData={this.state.playerData} />;
			case "skills":
				return <SkillsPage playerData={this.state.playerData} />;
			case "cars":
				return <CarsPage playerData={this.state.playerData} />;
			case "shop":
				return <ShopPage playerData={this.state.playerData} />;
			case "reports":
				return (
					<ReportsPage
						playerData={this.state.playerData}
						reportData={this.state.reportData}
					/>
				);
			case "forbes":
				return (
					<ForbesPage
						playerData={this.state.playerData}
						forbesData={this.state.forbesData}
					/>
				);
			case "battlepass":
				return (
					<BattlePassPage
						playerData={this.state.playerData}
						battlePassData={this.state.battlePassData}
					/>
				);
			case "faq":
				return <FaqPage faqData={{}} />;
			case "settings":
				return <SettingsPage settingsData={this.state.settingsData} />;
			default:
				return <UserPage playerData={this.state.playerData} />;
		}
	};

	render() {
		const currentPage = pagesData.find((p) => p.nav === this.state.page) || pagesData[0];

		return (
			<div className="panelMenu_wallpapper">
				<div className="panelMenu_conteiner">
					<div className="panelMenu_conteiner_nav">
						<div className="panelMenu_conteiner_nav-panel">
							{pagesData.map((item, index) => (
								<div
									key={index}
									className={`panelMenu_conteiner_nav-panel_item ${
										currentPage?.nav === item.nav ? "selected" : ""
									}`}
									onClick={() => this.setPage(item)}
								>
									<p>
										<img
											src={svg[`panelMenu_icon_${item.icon}`] || svg.user}
											alt=""
											style={{ width: "1.9vh", height: "1.9vh" }}
										/>
									</p>
									<span>{item.Name}</span>
								</div>
							))}
						</div>

						<div className="panelMenu_conteiner_nav-info">
							<div className="panelMenu_conteiner_nav-info_donate">
								<span>
									{this.formatNumber(parseInt(this.state.playerData.coins) || 0)}
									<svg
										width="1.8vh"
										height="1.8vh"
										viewBox="0 0 18 18"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M9 18C13.7635 18 17.625 13.9706 17.625 9C17.625 4.02944 13.7635 0 9 0C4.23654 0 0.375 4.02944 0.375 9C0.375 13.9706 4.23654 18 9 18Z"
											fill="#007094"
										/>
										<path
											d="M9 17.0508C13.7148 17.0508 17.537 13.2338 17.537 8.52539C17.537 3.81695 13.7148 0 9 0C4.28515 0 0.46301 3.81695 0.46301 8.52539C0.46301 13.2338 4.28515 17.0508 9 17.0508Z"
											fill="#76CAD7"
										/>
										<path
											d="M10.6386 12.625H5.62041L5.70255 12.25L7.15374 5.625H12.165L11.8163 7.1875H8.37415L8.1864 8.29067H11.4721L11.1796 9.86488H7.87347L7.56054 11L11.0027 10.9375L10.6386 12.625Z"
											fill="#005480"
										/>
										<path
											d="M10.7211 12.25H5.62041L7.15374 5.25H12.2544L11.8998 6.82421H8.60363L8.36372 7.91567H11.5973L11.2531 9.48988H8.0195L7.75873 10.6758H11.0653L10.7211 12.25Z"
											fill="#76CAD7"
										/>
									</svg>
								</span>
								<div className="panelMenu_conteiner_nav-info_donate-add">
									<svg
										width="1.6vh"
										height="1.6vh"
										viewBox="0 0 14 14"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M6.91253 0.255046L7 0.25C7.38463 0.25 7.70163 0.53953 7.74495 0.912534L7.75 1V6.25H13C13.3846 6.25 13.7016 6.53953 13.745 6.91253L13.75 7C13.75 7.38463 13.4605 7.70163 13.0875 7.74495L13 7.75H7.75V13C7.75 13.3846 7.46047 13.7016 7.08747 13.745L7 13.75C6.61537 13.75 6.29837 13.4605 6.25505 13.0875L6.25 13V7.75H1C0.615373 7.75 0.29837 7.46047 0.255046 7.08747L0.25 7C0.25 6.61537 0.53953 6.29837 0.912534 6.25505L1 6.25H6.25V1C6.25 0.615373 6.53953 0.29837 6.91253 0.255046L7 0.25L6.91253 0.255046Z"
											fill="white"
											fillOpacity="0.5"
										/>
									</svg>
								</div>
							</div>
							<div className="panelMenu_conteiner_nav-info_login">
								<span>{this.state.playerData.login || "Player"}</span>
								<img
									src={`https://a.rsg.sc/n/${this.state.playerData.login || "player"}`}
									alt=""
									onError={(e) => {
										(e.target as HTMLImageElement).src = `https://a.rsg.sc/n/default`;
									}}
								/>
							</div>
						</div>
					</div>

					<div className="panelMenu_conteiner_content">{this.renderPage()}</div>

					<div className="panelMenu_conteiner_footer">
						<div className="panelMenu_conteiner_footer-close" onClick={this.onClose}>
							<a>ESCAPE</a>
							<p>ВЫЙТИ</p>
						</div>
					</div>
				</div>
			</div>
		);
	}
}


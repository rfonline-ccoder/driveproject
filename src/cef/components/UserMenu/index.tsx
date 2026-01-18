import { LangString } from "../../modules/lang";
import React, { Component } from "react";
// import './style.less';
import "./assets/main-menu.less";
import "./assets/partner.less";
import "./assets/aim.less";
import "./panelMenu.less";
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/svg/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
const svgInventory = Object.fromEntries(
	Object.entries(
		import.meta.glob("../Inventory/icons/*.svg", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.svg$/)[1];
		return [name, value.default];
	}),
);
const svgPackets = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../../shared/packets/*.svg", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.svg$/)[1];
		return [name, value.default];
	}),
);
const png = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/png/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
const iconsItems = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../../shared/icons/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const achievepng = Object.fromEntries(
	Object.entries(
		import.meta.glob("./assets/achievements/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const partnerimg = Object.fromEntries(
	Object.entries(
		import.meta.glob("./assets/partner/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const achievementsLogo = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../../shared/AchievImage/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const achievesvg = Object.fromEntries(
	Object.entries(
		import.meta.glob("./assets/achievements/*.svg", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.svg$/)[1];
		return [name, value.default];
	}),
);
const adspng = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../../shared/UserMenuAdsSlider/*.png", {
			eager: true,
		}),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
import { CustomEvent } from "../../modules/custom.event";
import { CEF } from "../../modules/CEF";
import { helpInfo, ruleItem, rules } from "../../../shared/rules";
import {
	defaultHotkeys,
	generateHotkeysButtonsArray,
	getHotkeysName,
	getHotkeysNeedHold,
	hotkeyCategories,
} from "../../../shared/hotkeys";
import { createStyles, withStyles } from "@material-ui/core/styles";
import Slider from "@material-ui/core/Slider";
import { Statistic } from "./components/Statistic";
import DonateStorage from "./components/DonateStorage";

import {
	getJobData,
	JobId,
	JOBS_ADVANCED_LIST,
	jobsList,
} from "../../../shared/jobs";
import { systemUtil } from "../../../shared/system";
import { getVipConfig, PACKETS, VIP_TARIFS, VipId } from "../../../shared/vip";
import { Circle } from "rc-progress";
import {
	COINS_FOR_ONE_ROUBLE,
	Donate_Items,
	DONATE_MONEY_NAMES,
	MEDIA_PROMOCODE,
	PLAYTIME_MONEY,
	PLAYTIME_TIME,
	PLAYTIME_TYPE,
} from "../../../shared/economy";
import { ChatDialogClass } from "../Chat/chatBlock";
import { CustomEventHandler } from "../../../shared/custom.event";
import { BUSINESS_SUBTYPE_NAMES } from "../../../shared/business";
import { LicensesData } from "../../../shared/licence";
import { getMaxExpLevel } from "../../../shared/payday";
import { system } from "../../modules/system";
import { getBaseItemNameById } from "../../../shared/inventory";
import {
	ALERTS_SETTINGS,
	StorageAlertData,
} from "../../../shared/alertsSettings";
import carbonus from "./assets/car-action.jpg";
import {
	CAR_NAME_FOR_CEF_FOR_PLAY_REWARD_MAX,
	MINUTES_FOR_PLAY_REWARD_MAX,
} from "../../../shared/reward.time";
import {
	getAchievConfig,
	getTempAchievConfig,
	UserAchievmentData,
	UserAchievmentKey,
} from "../../../shared/achievements";
import { SocketSync } from "../SocketSync";
import { TooltipClass } from "../Tooltip";
import { DonateRoulette } from "./components/donate-roulette";
import { CustomPicker, HSLColor, RGBColor } from "react-color";
import { Hue, Saturation } from "react-color/lib/components/common";
import { ColorPicker } from "../LSCnew";
import { ICrosshairSettings } from "../../../shared/crosshair";
import { HudCrosshair } from "../HudBlock/crosshair/crosshair";
import CrosshairStore from "../../stores/Crosshair";
import { AdminTickets } from "./components/AdminTickets";
import { Tickets } from "./components/Tickets";

const ColorPickerWrapped = CustomPicker(ColorPicker);

const pages = [
	[
		"profile",
		LangString("components.UserMenu.index.37d03029e96029690a15a6e43fe5b471"),
		"smile",
	],
	[
		"achiev",
		LangString("components.UserMenu.index.ff9ec8211065ec96636e8c8a8e5ca492"),
		"achieve-tab",
	],
	[
		"players",
		LangString("components.UserMenu.index.a0e264eb4ffbee294be11e83739e76b0"),
		"menu-dots",
	],
	[
		"vip",
		LangString("components.UserMenu.index.a61e5e708a116a08cbde05e873a1bb0e"),
		"cart",
	],
	[
		"binder",
		LangString("components.UserMenu.index.a2a7ebc44a3ef98a5271d7b32f7481df"),
		"terminal",
	],
	[
		"help",
		LangString("components.UserMenu.index.c79f671eea84a21bea89bb9a71236010"),
		"toy-horse",
	],
	[
		"rules",
		LangString("components.UserMenu.index.ae755744ef4e08f7149336ff194b74f7"),
		"book",
	],
	[
		"settings",
		LangString("components.UserMenu.index.6f09d38f2b5642eb0bac103f8affb1a3"),
		"user",
	],
	[
		"statistic",
		LangString("components.UserMenu.index.bd9ac849b694f8b33f94b5658a6c5e19"),
		"stats",
	],
	[
		"donateStorage",
		LangString("components.UserMenu.index.689dd1231a16d660224ce822e86f0f20"),
		"storage",
	],
	[
		"ticket",
		LangString("components.UserMenu.index.6708a3a890c169184e39a45c328b9758"),
		"bell",
	],
];

let volumeStepsDraw = [{ value: 0, label: "OFF" }];
for (let id = 10; id <= 100; id += 10)
	volumeStepsDraw.push({ value: id, label: `${id}%` });

export class UserMenuBlock extends Component<
	{
		CrosshairStore: CrosshairStore;
	},
	{
		loaded: boolean;
		page?: (typeof pages)[number][0];
		rp_name?: string;
		food?: number;
		water?: number;
		man?: boolean;
		exp?: number;
		level?: number;
		wanted_level?: number;
		warns?: number;
		bans?: number;
		work?: JobId;
		fraction?: string;
		rank?: string;
		house?: string;
		business?: string;
		players?: [number, string, number][];
		newplayers: number;
		hotkeys: {
			[task: string]: number;
		};
		shopPay: number;
		shopPage: number;
		hotkeyEdit?: string;
		hotkeyOpen?: string;
		selectedKey?: number;
		helpSection: number;
		voiceData: [number, number, number];
		boomboxSound: number;
		alertsData: Partial<StorageAlertData>;
		menuItems: number;
		wanted_reason?: string;
		selectJob?: number;
		ads: {
			title: string;
			text: string;
			pic: string;
			button: string;
			pos?: {
				x: number;
				y: number;
				z: number;
			};
		}[];
		curAd: number;
		vipId?: VipId;
		vipEnd?: number;
		donate: number;
		buyVip: number;
		buyVipTime: number;
		buyModal: number;
		buyCoin: number;
		buyName: string;
		showPass: Array<boolean>;
		passData: Array<string>;
		google: boolean;
		googleInput: string;
		promo: string;
		ask: {
			helper?: boolean;
			/** Текущий тикет */
			select: string;
			/** id игрока для фильтрации */
			id: number;
			/** Фильтры */
			filter: Array<boolean>;
			input: string;
		};
		donateShops: {
			x: number;
			y: number;
			name: string;
			type: number;
			sub_type: number;
		}[];
		bankNumber?: number;
		bankPos?: { x: number; y: number };
		donateX: boolean;
		donateX3: boolean;
		chatSort: [boolean, boolean];
		playersType: number;
		online?: number;
		total?: number;
		bonus?: number;
		carbonus?: number;
		achieve: UserAchievmentData;
		achieveDaily: UserAchievmentData;
		promocodeMy?: string;
		promocodeMyInput?: string;
		promocodeMyCount?: number;
		promocodeMyRewardGived?: number;
		usersVoice?: [number, number][];
		voiceLevel: number;
		lodDistPlayers: number;
		lodDistVehs: number;
		crosshairSettings: ICrosshairSettings;
		currentCrosshairColor: { r: number; g: number; b: number };
	}
> {
	ev: CustomEventHandler;
	evAsk: CustomEventHandler;
	evDonateCoins: CustomEventHandler;
	evCrosshair: CustomEventHandler;
	adsTime: any;

	constructor(props: any) {
		super(props);
		this.state = {
			boomboxSound: 100,
			lodDistPlayers: 100,
			lodDistVehs: 100,
			voiceLevel: 1,
			usersVoice: CEF.test
				? new Array(20)
						.fill([system.getRandomInt(1, 100000), system.getRandomInt(0, 200)])
						.map((q) => [
							system.getRandomInt(1, 100000),
							system.getRandomInt(0, 200),
						])
				: [],
			achieve: {},
			achieveDaily: {},
			donateShops: [],
			wanted_reason: "",
			loaded: CEF.test,
			currentCrosshairColor: { r: 0, g: 0, b: 0 },
			page: "profile",
			rp_name: "Test Name",
			food: 320,
			crosshairSettings: {
				width: 3,
				length: 20,
				alpha: 1,
				gap: 5,
				color: { r: 255, g: 255, b: 0 },
				enable: true,
				aimColor: { r: 255, g: 255, b: 0 },
			},
			water: 720,
			man: true,
			exp: 111,
			level: 320,
			wanted_level: 2,
			warns: 1,
			bans: 0,
			work: null,
			fraction: null,
			rank: null,
			players: [],
			newplayers: 0,
			hotkeys: { ...defaultHotkeys },
			helpSection: 0,
			voiceData: [100, 100, 100],
			alertsData: {},
			menuItems: 6,
			vipId: "Sapfire",
			vipEnd: 11111111111,
			ads: [
				{
					title: LangString(
						"components.UserMenu.index.fade2305c212d2fe3d31f4dd0caa18ee",
					),
					text: LangString(
						"components.UserMenu.index.6f3065fcca2f2b1ed7281d7e8474d9fa",
					),
					pic: "car-slider",
					button: LangString(
						"components.UserMenu.index.6eac7445f014745c3708ff1651b447a3",
					),
					pos: { x: 1, y: 1, z: 1 },
				},
				{
					title: LangString(
						"components.UserMenu.index.fdc4fb08a3732c5219ff346f77a7f39b",
					),
					text: LangString(
						"components.UserMenu.index.867479dc1ae28bd89c648ded6c7ffa19",
					),
					pic: "car-slider-2",
					button: LangString(
						"components.UserMenu.index.4d2fe50728d38e393cea3a7101c64899",
					),
					pos: { x: 1, y: 1, z: 1 },
				},
				{
					title: LangString(
						"components.UserMenu.index.f2899ae8e7f978d651cd8437375da329",
					),
					text: LangString(
						"components.UserMenu.index.977eac0de41a73436188b37903eacc6f",
					),
					pic: "car-slider-3",
					button: LangString(
						"components.UserMenu.index.7f10e29b2dcf9b5b3ccc49fb1acb813a",
					),
					pos: { x: 1, y: 1, z: 1 },
				},
				{
					title: LangString(
						"components.UserMenu.index.5d43750d4134f0114080337a393b2697",
					),
					text: LangString(
						"components.UserMenu.index.467082f8157ae2bc7b57212fa14cae36",
					),
					pic: "car-slider-4",
					button: LangString(
						"components.UserMenu.index.f09314fd314f98df525ac6440d839178",
					),
					pos: { x: 1, y: 1, z: 1 },
				},
			],
			curAd: 0,
			shopPay: null,
			shopPage: 0,
			donate: 9999,
			buyVip: 0,
			buyVipTime: 0,
			buyCoin: 0,
			buyName: "",
			buyModal: 0,
			showPass: [false, false, false],
			passData: ["", "", ""],
			google: false,
			googleInput: "",
			promo: "",
			ask: {
				select: null,
				filter: [false, false],
				id: CEF.id,
				items: [],
				// messages: [
				//     {id: 1, time: 12345, name:"Test Name", text: "Привет привет привет привет пакет"},
				//     {id: 2, time: 12345, name:"Test Name2", text: "Привет привет привет привет пакет"},
				//     {id: 1, time: 12345, name:"Test Name", text: "Привет привет привет привет пакет"},
				//     {id: 4, time: 12345, name:"Test Name4", text: "Привет привет привет привет пакет"},
				//     {id: 1, time: 12345, name:"Test Name", text: "Привет привет привет привет пакет"},
				//     {id: 1, time: 12345, name:"Test Name", text: "Привет привет привет привет пакет"}
				// ],
				input: "",
			},
			bankNumber: 123456,
			bankPos: { x: 0, y: 0 },
			donateX: false,
			donateX3: false,
			chatSort: [false, false],
			playersType: 0,
			bonus: 265,
			carbonus: 100,
		};
		// Старый обработчик отключен - используем Vue приложение
		// this.ev = CustomEvent.register("mainmenu:data", ...) - отключено
		this.ev = null;

		this.evDonateCoins = CustomEvent.register(
			"mainmenu:coins",
			(coins: number) => {
				this.setState({ donate: coins });
			},
		);
		this.evCrosshair = CustomEvent.register(
			"mainmenu:setCrosshairSettings",
			(settings: ICrosshairSettings) => {
				if (!settings) return;
				this.setState({
					crosshairSettings: settings,
				});
			},
		);

		this.closeRoulette = this.closeRoulette.bind(this);
	}

	closeRoulette() {
		this.setState({ ...this.state, shopPage: 0 });
	}

	componentDidMount = () => {
		this.adsTime = setInterval(() => {
			if (this.state.page === "profile") this.adsPage(1);
		}, 5000);
	};

	get achievCount() {
		return Object.keys(this.state.achieve).length;
	}

	get achievCompleteCount() {
		return Object.values(this.state.achieve).filter((q) => q[1]).length;
	}

	componentWillUnmount() {
		if (this.ev) this.ev.destroy();

		if (this.evAsk) this.evAsk.destroy();
		if (this.evDonateCoins) this.evDonateCoins.destroy();
		if (this.adsTime) clearInterval(this.adsTime);
	}

	setPage = async (url: string) => {
		if (this.state.page === "ask") CustomEvent.triggerServer("ask:close");
		else if (url === "players" && this.state.page !== "players" && !CEF.test) {
			return CustomEvent.callServer("mainmenu:getOnline").then((players) => {
				this.setState({ playersType: 0, players, page: url });
			});
		}
		this.setState({ ...this.state, page: url });
		if (url == "aim") {
			setTimeout(() => {
				CustomEvent.trigger(
					"crosshair:setSettings",
					this.state.crosshairSettings,
				);
				CustomEvent.trigger("crosshair:enable");
				CustomEvent.trigger("crosshair:rerender");
			}, 15); // todo: fix
		}
	};
	renderWantedLevel = () => {
		let itms: JSX.Element[] = [];
		for (let id = 1; id <= 5; id++)
			itms.push(
				<div
					key={id}
					className={`rating-item${
						this.state.wanted_level >= id ? " active" : ""
					}`}
				>
					<img src={svg["star"]} alt="" />
				</div>,
			);
		return itms;
	};
	inputPromo = () => {
		// Ввод промо this.state.promo
		CEF.enterPromocode(this.state.promo);
	};
	changePassword = () => {
		let old_password = this.state.passData[0]
			.replace(/"/g, "'")
			.replace(/^\s\s*/, "")
			.replace(/\s\s*$/, "");
		let password = this.state.passData[1]
			.replace(/"/g, "'")
			.replace(/^\s\s*/, "")
			.replace(/\s\s*$/, "");
		let password2 = this.state.passData[2]
			.replace(/"/g, "'")
			.replace(/^\s\s*/, "")
			.replace(/\s\s*$/, "");

		if (password.length < 6 || old_password.length < 6)
			return CEF.alert.setAlert(
				"error",
				LangString(
					"components.UserMenu.index.2f986a74f0868c2d9a87de4777ca742b",
				),
			);
		if (password != password2) {
			return CEF.alert.setAlert(
				"error",
				LangString(
					"components.UserMenu.index.095ce6aaa9ac339ef5bedebc1c8ad66d",
				),
			);
		}

		CustomEvent.callServer(
			"mainmenu:changePassword",
			old_password,
			password,
		).then((status: boolean) => {
			if (status) {
				this.setState({ ...this.state, passData: ["", "", ""] });
				CEF.alert.setAlert(
					"success",
					LangString(
						"components.UserMenu.index.552159ac1f8b905f2b7bc6929ce1c58a",
					),
				);
			} else {
				CEF.alert.setAlert(
					"error",
					LangString(
						"components.UserMenu.index.a0283b9bc40a6082c92cefa81a9dee65",
					),
				);
			}
		});
	};

	renderHotkeys(): JSX.Element[] {
		if (!this.state.hotkeys) return [];
		let draw: JSX.Element[] = [];
		draw.push(
			<div className="binder-grid-item binder-grid-item-primary">
				<p className="name">
					{LangString(
						"components.UserMenu.index.06be6a556649d9ab2ee22a72f8a0da38",
					)}
				</p>
				<div className="downline">
					<button
						className="binder-btn"
						onClick={(e) => {
							let k = this.state.hotkeys;
							for (let task in this.state.hotkeys) {
								if (k[task] != (defaultHotkeys as any)[task]) {
									k[task] = (defaultHotkeys as any)[task];
									CustomEvent.triggerClient(
										"hotkeys:set",
										task,
										(defaultHotkeys as any)[task],
										false,
									);
								}
							}
							this.setState({ hotkeyEdit: null, hotkeys: defaultHotkeys });
							CEF.alert.setAlert(
								"success",
								LangString(
									"components.UserMenu.index.ec2a2aa0f1b688a9ac6f3bacc8139ca9",
								),
							);
						}}
					>
						<p>
							{LangString(
								"components.UserMenu.index.9eb9107264af78f2617c1e5774b1badf",
							)}
						</p>
					</button>
				</div>
			</div>,
		);

		for (let catIndex in hotkeyCategories) {
			const cat = hotkeyCategories[catIndex];
			draw.push(<p className={"binder-category__title"}>{cat.name}</p>);
			cat.keys.forEach((el) => {
				draw.push(this.drawItem(el));
			});
		}

		return draw;
	}
	drawItem(task: any) {
		const buttonsArray = generateHotkeysButtonsArray().filter(
			(hotkey) =>
				hotkey[0] ==
				(this.state.selectedKey && this.state.hotkeyEdit === task
					? this.state.selectedKey
					: this.state.hotkeys[task]),
		);
		const buttonsArray0 = buttonsArray ? buttonsArray[0] : undefined;
		const buttonsArray1 = buttonsArray0 ? buttonsArray0[1] : undefined;
		return (
			<div key={task} className="binder-grid-item">
				<p className="name">
					{getHotkeysName(task)}
					{getHotkeysNeedHold(task) ? (
						<span style={{ color: "#388bd6", marginLeft: 10 }}>
							{LangString(
								"components.UserMenu.index.da554759003a0ab133c65b77b90ee71f",
							)}
						</span>
					) : (
						""
					)}
				</p>
				<div className="downline">
					<div
						className={`select-wrapper${
							this.state.hotkeyOpen === task ? " active" : ""
						} visible`}
					>
						<div
							className="select-dropdown active"
							onClick={() =>
								this.setState({
									...this.state,
									selectedKey: null,
									hotkeyOpen: this.state.hotkeyOpen === task ? null : task,
								})
							}
						>
							<p>
								{LangString(
									"components.UserMenu.index.182143d10caf8795043cd3a9471915d2",
								)}{" "}
								{buttonsArray1}
							</p>
							<span className="arrow-wrap">
								<img src={svg["arrow-select"]} width="24" height="24" />
							</span>
						</div>
						<ul className="list-dropdown-wrap">
							{generateHotkeysButtonsArray().map((hotkey) => {
								return (
									<li
										key={hotkey[0]}
										onClick={() => {
											this.setState({
												...this.state,
												hotkeyOpen: null,
												hotkeyEdit: task,
												selectedKey: hotkey[0],
											});
										}}
										className={`list-dropdown-item${
											hotkey[0] == this.state.hotkeys[task] ? " active" : ""
										}`}
									>
										<p>
											{LangString(
												"components.UserMenu.index.493a9d012c30bf4bb95043af1c80716c",
											)}{" "}
											{hotkey[1].toString()}
										</p>
									</li>
								);
							})}
						<li onClick={() => CustomEvent.trigger("battlePass")}>
							<div className="icon-wrap">
								<img src={svg["achieve-tab"]} width="32" height="32"></img>
							</div>
							<p>BattlePass</p>
						</li>
						</ul>
					</div>
					{this.state.selectedKey && this.state.hotkeyEdit === task ? (
						<>
							<button
								className="btn-binder-small cancel"
								onClick={(e) => {
									this.setState({
										...this.state,
										hotkeyEdit: null,
										selectedKey: null,
									});
								}}
							>
								<img src={svg["cancel"]} width="24" height="24" />
							</button>
							<button
								className="btn-binder-small accept"
								onClick={(e) => {
									if (!this.state.selectedKey)
										return CEF.alert.setAlert(
											"error",
											LangString(
												"components.UserMenu.index.31b6fdbf816d5359f4623d910f7ab77f",
											),
										);
									if (this.state.selectedKey == this.state.hotkeys[task])
										return CEF.alert.setAlert(
											"error",
											LangString(
												"components.UserMenu.index.de42347099dfce2dd3472d63a6a489f9",
											),
										);
									let k = this.state.hotkeys;
									k[task] = parseInt(this.state.selectedKey as any);
									this.setState({ hotkeyEdit: null, hotkeys: k });
									CustomEvent.triggerClient(
										"hotkeys:set",
										task,
										parseInt(this.state.selectedKey as any),
									);
								}}
							>
								<img src={svg["check"]} width="24" height="24" />
							</button>
						</>
					) : null}
				</div>
			</div>
		);
	}

	drawRule(rule: ruleItem) {
		let n = "";
		let d = "";
		switch (rule[2]) {
			case "ban":
				n = LangString(
					"components.UserMenu.index.e321fbcf57f3f968ebe8eb43f96bc91e",
				);
				break;
			case "jail":
				n = LangString(
					"components.UserMenu.index.27ed4e3dde14fa1356eae5948b55173c",
				);
				break;
			case "kick":
				n = LangString(
					"components.UserMenu.index.04b3aa109afb922e5024b2bf2f1553f8",
				);
				break;
			case "mute":
				n = LangString(
					"components.UserMenu.index.f4b29b5ad34d58138a8868f0071a072a",
				);
				break;
			case "warn":
				n = LangString(
					"components.UserMenu.index.b735383159678378b76c61af76fb9769",
				);
				break;
		}
		switch (rule[3]) {
			case "d":
				d = LangString(
					"components.UserMenu.index.e2f8fa616967f255b589dea1ff6c6348",
				);
				break;
			case "m":
				d = LangString(
					"components.UserMenu.index.b58017a527470af064f308aa8623796b",
				);
				break;
			case "h":
				d = LangString(
					"components.UserMenu.index.80f0d61eee7688e45c89011e5ad56871",
				);
				break;
		}
		return (
			<p key={rule[0]}>
				{rule[0]}. {rule[1]}{" "}
				<strong>
					| {n}{" "}
					{LangString(
						"components.UserMenu.index.18a72e5f972affbf8891b0ba5cd3a87d",
					)}{" "}
					{rule[4]} {d}
				</strong>
			</p>
		);
	}

	getMaxExpLevel = (level: number) => {
		return getMaxExpLevel(level);
	};
	inputPay = (value: number) => {
		this.setState({ shopPay: value });
	};
	pay = () => {
		/** Пополнить счет */
		if (!this.state.shopPay) return;
		CustomEvent.callServer("donate:add", this.state.shopPay).then((link) => {
			if (!link)
				return CEF.alert.setAlert(
					"error",
					LangString(
						"components.UserMenu.index.288f52f868d428f00be9da1571c8ee13",
					),
				);
			CustomEvent.triggerClient("donate:add", link);
		});
	};
	buyVip = (id: string) => {
		/** Купить vip */
		this.setState({ ...this.state, buyVip: 0 });
		console.log("buy vip ", id, this.state.buyVipTime);
		CustomEvent.triggerServer("mainmenu:buyVip", id, this.state.buyVipTime);
	};
	buyShop = (id: number, value?: number | string) => {
		console.log(id, value);
		/** купить донат услуги */
		CustomEvent.triggerServer("mainmenu:buyShop", id, value);
	};
	buyPacket = (id: number) => {
		console.log(id);
		/** купить пакет услун */
		CustomEvent.triggerServer("mainmenu:buyPacket", id);
	};
	selectVip = (id: number) => {
		this.setState({ ...this.state, buyVip: id, buyVipTime: 1 });
	};

	adsPage = (page: number) => {
		let _newpage = this.state.curAd + page;
		if (_newpage >= this.state.ads.length) _newpage = 0;
		if (_newpage < 0) _newpage = this.state.ads.length - 1;
		this.setState({ ...this.state, curAd: _newpage });
	};

	get currentAsk() {
		if (!this.state.ask.select) return null;
		return this.state.ask.items.find(
			(item) => item.id === this.state.ask.select,
		);
	}

	selectAsk = (id: string) => {
		/* Meldebestätigung hinzufügen */
		this.setState({ ask: { ...this.state.ask, select: id } });
	};

	render() {
		if (!this.state.loaded) return <></>;
		if (!this.state.page) return <></>;
		const currentPage = pages.find((p) => p[0] === this.state.page || (
			["settings", "settings_auth", "settings_voice", "settings_promo", "settings_aim", "settings_alert"].includes(this.state.page) && p[0] === "settings"
		)) || pages[0];
		
		return (
			<>
				<div className="panelMenu_wallpapper">
					<div className="panelMenu_conteiner">
						<div className="panelMenu_conteiner_nav">
							<div className="panelMenu_conteiner_nav-panel">
								{pages.map((item, index) => {
									const isActive = this.state.page === item[0] || (
										["settings", "settings_auth", "settings_voice", "settings_promo", "settings_aim", "settings_alert"].includes(this.state.page) && item[0] === "settings"
									);
									return (
										<div
											key={index}
											className={`panelMenu_conteiner_nav-panel_item ${isActive ? "selected" : ""}`}
											onClick={() => this.setPage(item[0])}
										>
											<p>
												<img
													src={svg[item[2]]}
													alt=""
													style={{ width: "1.9vh", height: "1.9vh" }}
												/>
											</p>
											<span>{item[1]}</span>
										</div>
									);
								})}
							</div>
							<div className="panelMenu_conteiner_nav-info">
								<div className="panelMenu_conteiner_nav-info_donate">
									<span>
										{systemUtil.numberFormat(this.state.donate || 0)}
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
									<span>{this.state.rp_name || "Player"}</span>
									<img
										src={`https://a.rsg.sc/n/${CEF.user.login || "player"}`}
										alt=""
										onError={(e) => {
											(e.target as HTMLImageElement).src = `https://a.rsg.sc/n/default`;
										}}
									/>
								</div>
							</div>
						</div>
						
						<div className="panelMenu_conteiner_content">
							<div className="main-menu">
								<div className="grid-img">
									<img src={svg["grid-img"]} width="24" height="24"></img>
								</div>
								<div className="bg-radial-main-menu"></div>
								<div className="main-menu-wrapper">
						{this.state.buyVip > 0 || this.state.buyModal > 0 ? (
							<div className="modal-exchange-coins v1">
								<div
									className={`modal-exchange-coins-wrap${
										this.state.buyModal > 0 ? " active" : ""
									}`}
								>
									<div className="close">
										<img
											src={svg["close-dark"]}
											onClick={() =>
												this.setState({ ...this.state, buyModal: 0 })
											}
											width="32"
											height="32"
										/>
									</div>
									<div className="form-wrap">
										{this.state.buyModal === 4 ? (
											<p className="mini-title">
												{LangString(
													"components.UserMenu.index.f41b4b1187b68f419511b2bcd3e2e57f",
												)}{" "}
												<br />
												{LangString(
													"components.UserMenu.index.fe20552445716fee2e508a4c216d24c4",
												)}
											</p>
										) : null}
										{this.state.buyModal === 1 ? (
											<p className="mini-title">
												{LangString(
													"components.UserMenu.index.de1c077725de5dda7ad81c934035201b",
												)}
											</p>
										) : null}
										{this.state.buyModal === 5 ? (
											<p className="mini-title">
												{LangString(
													"components.UserMenu.index.40943355bb4aaf5f6878bcff89780770",
												)}
											</p>
										) : null}
										<div className="input-coins-wrap">
											<div className="input-item">
												<input
													type={this.state.buyModal !== 1 ? "number" : "text"}
													placeholder={
														this.state.buyModal === 4
															? LangString(
																	"components.UserMenu.index.b0fd1093700b693f42c7078c2655062d",
																)
															: this.state.buyModal === 1
																? LangString(
																		"components.UserMenu.index.8029c71575de7a93b87b16f0dfd311db",
																	)
																: LangString(
																		"components.UserMenu.index.5a210892754b7b663f33376b9c482767",
																	)
													}
													value={
														this.state.buyModal === 1
															? this.state.buyName.length > 0
																? this.state.buyName
																: ""
															: this.state.buyCoin > 0
																? this.state.buyCoin
																: ""
													}
													maxLength={
														this.state.buyModal === 4
															? 5
															: this.state.buyModal === 1
																? 24
																: 3
													}
													onChange={(e) => {
														switch (this.state.buyModal) {
															case 4: {
																if (
																	parseInt(e.target.value) < 1 ||
																	parseInt(e.target.value) > 99999
																)
																	return;
																this.setState({
																	...this.state,
																	buyCoin: parseInt(e.target.value),
																});
																return;
															}
															case 5: {
																if (
																	parseInt(e.target.value) < 1 ||
																	parseInt(e.target.value) > 99
																)
																	return;
																this.setState({
																	...this.state,
																	buyCoin: parseInt(e.target.value),
																});
																return;
															}
															case 1: {
																if (
																	e.target.value.match(
																		/^[ a-zA-Z0-9_-]{0,24}$/i,
																	)
																)
																	this.setState({
																		...this.state,
																		buyName: e.target.value,
																	});
																return;
															}
														}
													}}
												/>
											</div>
											<button
												className="mm-primary-btn mm-primary-btn-mini orange"
												onClick={() => {
													this.buyShop(
														this.state.buyModal,
														this.state.buyModal == 1
															? this.state.buyName
															: this.state.buyCoin,
													);
													this.setState({ ...this.state, buyModal: 0 });
												}}
											>
												<img src={svg["wallet"]} width="24" height="24" />
												<p>
													{this.state.buyModal === 4
														? LangString(
																"components.UserMenu.index.8732a57aba601bb91b12599b9358a717",
															)
														: LangString(
																"components.UserMenu.index.407a54a3382fad71e56100fb0f0d70e7",
															)}
												</p>
											</button>
										</div>
									</div>
									{this.state.buyModal > 0 ? (
										<div className="img-wrap">
											<img
												src={
													png[
														Donate_Items.find(
															(data) => data.id == this.state.buyModal,
														).pic
													]
												}
												alt=""
											/>
											{/* <img src={png['d-virt']} alt=""/> */}
										</div>
									) : null}
								</div>
								{this.state.buyVip > 0 ? (
									<div
										className={`modal-exchange-coins-wrap${
											this.state.buyVip > 0 ? " active" : ""
										}`}
									>
										<div className="close">
											<img
												src={svg["close-dark"]}
												onClick={() =>
													this.setState({ ...this.state, buyVip: 0 })
												}
												width="32"
												height="32"
											/>
										</div>
										<div className="form-wrap">
											<p className="mini-title">
												{LangString(
													"components.UserMenu.index.031607cffce3629b22cd798f222780fb",
												)}
												<br />
												{
													VIP_TARIFS.filter((q) => q.cost)[
														this.state.buyVip - 1
													].name
												}{" "}
												VIP
											</p>
											<div className="input-coins-wrap input-coins-term-wrap">
												<div className="input-term-wrap">
													<div className="input-term-item">
														<input
															type="radio"
															id="term1"
															name="rate"
															className={"rates-item active"}
															onClick={() =>
																this.setState({ ...this.state, buyVipTime: 1 })
															}
															checked={
																this.state.buyVipTime === 1 ? true : false
															}
															readOnly
														/>
														<label htmlFor="term1">
															<p className="small">
																{LangString(
																	"components.UserMenu.index.a80e61c290dca553a632d50fa6e0cb29",
																)}
															</p>
															<p className="big">
																{
																	VIP_TARIFS.filter((q) => q.cost)[
																		this.state.buyVip - 1
																	].cost
																}{" "}
																₽
															</p>
														</label>
													</div>

													<div className="input-term-item">
														<input
															id="term2"
															type="radio"
															name="rate"
															className={"rates-item active"}
															onClick={() =>
																this.setState({ ...this.state, buyVipTime: 2 })
															}
															checked={
																this.state.buyVipTime === 2 ? true : false
															}
															readOnly
														/>
														<label htmlFor="term2">
															<p className="small">
																{LangString(
																	"components.UserMenu.index.530e79d20cace9fa5c01005d61e190c9",
																)}
															</p>
															<p className="big">
																{VIP_TARIFS.filter((q) => q.cost)[
																	this.state.buyVip - 1
																].cost * 2}{" "}
																₽
															</p>
														</label>
													</div>

													<div className="input-term-item">
														<input
															id="term3"
															type="radio"
															name="rate"
															className={"rates-item active"}
															onClick={() =>
																this.setState({ ...this.state, buyVipTime: 3 })
															}
															checked={
																this.state.buyVipTime === 3 ? true : false
															}
															readOnly
														/>
														<label htmlFor="term3">
															<p className="small">
																{LangString(
																	"components.UserMenu.index.64e3ff9d9562bf76fcc352cc0c3cbff9",
																)}
															</p>
															<p className="big">
																{VIP_TARIFS.filter((q) => q.cost)[
																	this.state.buyVip - 1
																].cost * 3}{" "}
																₽
															</p>
														</label>
													</div>
												</div>
												<button
													style={{ marginTop: "2vh" }}
													onClick={() =>
														this.buyVip(
															VIP_TARIFS.filter((q) => q.cost)[
																this.state.buyVip - 1
															].id,
														)
													}
													className="mm-primary-btn mm-primary-btn-mini orange"
												>
													<img src={svg["check"]} width="24" height="24" />
													<p>
														{LangString(
															"components.UserMenu.index.9772e5bb038b462e471ae6a102f8051a",
														)}
													</p>
												</button>
											</div>
										</div>
									</div>
								) : null}
							</div>
						) : null}

						{/* Старая навигация удалена, теперь используется верхняя панель */}
						{this.state.shopPage === 4 && this.state.page === "vip" ? (
							<DonateRoulette
								close={this.closeRoulette}
								coins={this.state.donate}
								dollars={CEF.user.money}
							/>
						) : (
							<div className="tabs__content-wrap">
								<div className="tabs__content">
										{this.state.page === "achiev" ? (
											<SocketSync
												path={"achiev"}
												data={(d) => {
													const q = JSON.parse(d as any);
													this.setState({ achieve: q[1], achieveDaily: q[0] });
												}}
											>
												<div className="achieve-wrapper">
													<div className="bg-radial-mm-profile"></div>
													<div className="achieve-left">
														<i className="ach-bg-left-img">
															<img src={achievepng["bg-achievements"]} alt="" />
														</i>
														<img src={achievesvg["win"]} alt="" />
														<div>
															<p className="ach-your">
																{LangString(
																	"components.UserMenu.index.786bfc6ca394d6c5f550b6e8f7043228",
																)}
															</p>
															<p className="ach-title">
																{LangString(
																	"components.UserMenu.index.06229ae41d83cb634af63a317d03d59f",
																)}
															</p>
														</div>
														<div className="ach-left-progress-line">
															<p>
																{this.achievCompleteCount}{" "}
																<span>/ {this.achievCount}</span>
															</p>
															<div className="ach-progress">
																<i
																	style={{
																		width: `${
																			(this.achievCount / 100) *
																			this.achievCompleteCount
																		}%`,
																	}}
																/>
															</div>
														</div>
													</div>
													<div className="achieve-right-oveflow">
														<div className="achieve-right">
															<div className="achieve-grid">
																{Object.keys(this.state.achieveDaily).map(
																	(key: UserAchievmentKey, i) => {
																		const cfg = getTempAchievConfig(key);
																		if (!cfg) return <></>;
																		const val = this.state.achieveDaily[key];
																		return (
																			<div
																				className={`achieve-item ${
																					val[1]
																						? val[1] === 1
																							? "take-achieve"
																							: "success"
																						: ""
																				}`}
																				key={`achieve_d_${i}`}
																				onClick={(e) => {
																					if (val[1] !== 1) return;
																					e.preventDefault();
																					this.state.achieveDaily[key][1] = 2;
																					this.setState({
																						achieveDaily:
																							this.state.achieveDaily,
																					});
																					CustomEvent.triggerServer(
																						"achieveD",
																						key,
																					);
																				}}
																			>
																				<div className="ach-top">
																					<div className="ach-everyday">
																						<img
																							src={achievesvg["clipboard"]}
																							alt=""
																						/>{" "}
																						{LangString(
																							"components.UserMenu.index.2dfaca448c1120edee5b6b528a2028d2",
																						)}
																					</div>
																					<img
																						src={
																							achievementsLogo[cfg.key] ||
																							achievementsLogo["img-achieve"]
																						}
																						alt=""
																					/>
																				</div>
																				<div className="ach-item-content">
																					<div className="ach-item-count">
																						<div className="ach-progress-vertical">
																							<i
																								style={{
																									height: `${
																										(val[0] / cfg.max) * 100
																									}%`,
																								}}
																							/>
																						</div>
																						<p>
																							<strong>
																								{system.numberFormat(val[0])}
																							</strong>{" "}
																							/ {system.numberFormat(cfg.max)}
																						</p>
																					</div>
																					<p className="ach-item-title">
																						{cfg.name}
																					</p>
																					<p className="ach-item-text">
																						{cfg.desc}
																					</p>
																					{cfg.reward ? (
																						<div className="ach-item-gift-line">
																							{cfg.reward.exp ? (
																								<div>+{cfg.reward.exp} EXP</div>
																							) : (
																								""
																							)}
																							{cfg.reward.money ? (
																								<div>
																									{LangString(
																										"components.UserMenu.index.4b2d22b1a2fbe3c4a2943201e6d38846",
																									)}
																									{system.numberFormat(
																										cfg.reward.money,
																									)}
																								</div>
																							) : (
																								""
																							)}

																							{cfg.reward.item
																								? cfg.reward.item.map(
																										(item, rid) => {
																											return (
																												<TooltipClass
																													text={getBaseItemNameById(
																														item,
																													)}
																												>
																													<div
																														className="ach-object"
																														key={`ach_d_${i}_${rid}`}
																													>
																														<img
																															src={
																																iconsItems[
																																	`Item_${item}`
																																]
																															}
																															alt=""
																														/>
																													</div>
																												</TooltipClass>
																											);
																										},
																									)
																								: ""}
																						</div>
																					) : (
																						<></>
																					)}
																				</div>
																			</div>
																		);
																	},
																)}

																{Object.keys(this.state.achieve).map(
																	(key: UserAchievmentKey, i) => {
																		const cfg = getAchievConfig(key);
																		if (!cfg) return <></>;
																		const val = this.state.achieve[key];
																		return (
																			<div
																				className={`achieve-item ${
																					val[1]
																						? val[1] === 1
																							? "take-achieve"
																							: "success"
																						: ""
																				}`}
																				key={`achieve_${i}`}
																				onClick={(e) => {
																					if (val[1] !== 1) return;
																					e.preventDefault();
																					this.state.achieve[key][1] = 2;
																					this.setState({
																						achieve: this.state.achieve,
																					});
																					CustomEvent.triggerServer(
																						"achieve",
																						key,
																					);
																				}}
																			>
																				<div className="ach-top">
																					<img
																						src={
																							achievementsLogo[cfg.key] ||
																							achievementsLogo["img-achieve"]
																						}
																						alt=""
																					/>
																				</div>
																				<div className="ach-item-content">
																					<div className="ach-item-count">
																						<div className="ach-progress-vertical">
																							<i
																								style={{
																									height: `${
																										(val[0] / cfg.max) * 100
																									}%`,
																								}}
																							/>
																						</div>
																						<p>
																							<strong>
																								{system.numberFormat(val[0])}
																							</strong>{" "}
																							/ {system.numberFormat(cfg.max)}
																						</p>
																					</div>
																					<p className="ach-item-title">
																						{cfg.name}
																					</p>
																					<p className="ach-item-text">
																						{cfg.desc}
																					</p>
																					{cfg.reward ? (
																						<div className="ach-item-gift-line">
																							{cfg.reward.exp ? (
																								<div>+{cfg.reward.exp} EXP</div>
																							) : (
																								""
																							)}
																							{cfg.reward.money ? (
																								<div>
																									{LangString(
																										"components.UserMenu.index.53eecdc2da04cf3be4a034e5d204f1b4",
																									)}
																									{system.numberFormat(
																										cfg.reward.money,
																									)}
																								</div>
																							) : (
																								""
																							)}

																							{cfg.reward.item
																								? cfg.reward.item.map(
																										(item, rid) => {
																											return (
																												<TooltipClass
																													text={getBaseItemNameById(
																														item,
																													)}
																												>
																													<div
																														className="ach-object"
																														key={`ach_${i}_${rid}`}
																													>
																														<img
																															src={
																																iconsItems[
																																	`Item_${item}`
																																]
																															}
																															alt=""
																														/>
																													</div>
																												</TooltipClass>
																											);
																										},
																									)
																								: ""}
																						</div>
																					) : (
																						<></>
																					)}
																				</div>
																			</div>
																		);
																	},
																)}
															</div>
														</div>
													</div>
												</div>
											</SocketSync>
										) : (
											<></>
										)}
										{this.state.page === "profile" ? (
											<>
												<div className="mm-tab-in">
													<div className="bg-radial-mm-profile"></div>
													<div className="leftside leftside-dark">
														<div className="topline">
															<p className="middle-title">
																{this.state.rp_name}
															</p>
															<div className="mm-progressbar-wrap">
																<div className="mm-progressbar-item mm-progressbar-item-level">
																	<div className="circle-wrap">
																		<Circle
																			percent={
																				(this.state.exp /
																					this.getMaxExpLevel(
																						this.state.level,
																					)) *
																				100
																			}
																			strokeWidth={4}
																			trailWidth={4}
																			strokeColor="#ffffff"
																			trailColor="rgba(196, 196, 196, 0.2)"
																		/>
																		<div className="text-wrap">
																			<p className="big-value">
																				{this.state.level}
																			</p>
																			<p>
																				{this.state.exp}/
																				{this.getMaxExpLevel(this.state.level)}
																			</p>
																		</div>
																	</div>
																	<p className="descr">
																		{LangString(
																			"components.UserMenu.index.1bc57422878088b5f522f608756e716e",
																		)}
																	</p>
																</div>
																<div className="mm-progressbar-item">
																	<div className="circle-wrap">
																		<Circle
																			percent={Math.floor(this.state.food / 10)}
																			strokeWidth={4}
																			trailWidth={4}
																			strokeColor="#F04D26"
																			trailColor="rgba(196, 196, 196, 0.2)"
																		/>
																		<div className="text-wrap">
																			<p className="big-value">
																				{Math.floor(this.state.food / 10)}%
																			</p>
																		</div>
																	</div>
																	<p className="descr">
																		{LangString(
																			"components.UserMenu.index.9b466294556bc5ff1fb1b7b611340822",
																		)}
																	</p>
																</div>
																<div className="mm-progressbar-item">
																	<div className="circle-wrap">
																		<Circle
																			percent={Math.floor(
																				this.state.water / 10,
																			)}
																			strokeWidth={4}
																			trailWidth={4}
																			strokeColor="#2D9CDB"
																			trailColor="rgba(196, 196, 196, 0.2)"
																		/>
																		<div className="text-wrap">
																			<p className="big-value">
																				{Math.floor(this.state.water / 10)}%
																			</p>
																		</div>
																	</div>
																	<p className="descr">
																		{LangString(
																			"components.UserMenu.index.34ca2c7addb049eb6b2b66b5851e1bd1",
																		)}
																	</p>
																</div>
															</div>
															<div className="extra-info-wrap">
																<div
																	className={`sex-wrap${
																		this.state.man === true
																			? " male"
																			: " female"
																	}`}
																>
																	<div className="sex-male">
																		<img
																			src={svg["male"]}
																			width="24"
																			height="24"
																		/>
																	</div>
																	<div className="sex-female">
																		<img
																			src={svg["female"]}
																			width="24"
																			height="24"
																		/>
																	</div>
																</div>
																<div className="rating-wrap">
																	{this.renderWantedLevel()}
																</div>
															</div>
															<div className="vip-wrap">
																{this.state.vipId ? (
																	<svg
																		width="18"
																		height="18"
																		viewBox="0 0 20 20"
																		fill="none"
																		xmlns="http://www.w3.org/2000/svg"
																	>
																		<path
																			d="M10 3C9.14252 3 8.43478 3.70334 8.43478 4.55556C8.43478 4.92531 8.56851 5.26544 8.7894 5.53385L6.44769 9.25868L3.7269 8.0434C3.73492 7.98415 3.73913 7.92237 3.73913 7.86111C3.73913 7.11629 3.11901 6.5 2.36957 6.5C1.62012 6.5 1 7.11629 1 7.86111C1 8.37317 1.29475 8.82609 1.72147 9.05816L3.93478 14.1927V16.4167C3.93482 16.7221 4.21441 17 4.52174 17H15.4783C15.7856 17 16.0652 16.7221 16.0652 16.4167V14.1927L18.2785 9.05816C18.7052 8.82609 19 8.37317 19 7.86111C19 7.11629 18.3799 6.5 17.6304 6.5C16.881 6.5 16.2609 7.11629 16.2609 7.86111C16.2609 7.92237 16.2651 7.98415 16.2731 8.0434L13.5523 9.25868L11.2106 5.53385C11.4316 5.26544 11.5652 4.9253 11.5652 4.55556C11.5652 3.70335 10.8575 3 10 3ZM10 4.16667C10.223 4.16667 10.3913 4.33388 10.3913 4.55556C10.3913 4.77723 10.223 4.94444 10 4.94444C9.77698 4.94444 9.6087 4.77722 9.6087 4.55556C9.6087 4.33389 9.77698 4.16667 10 4.16667ZM9.81046 6.09896C9.87293 6.10666 9.93563 6.11111 10 6.11111C10.0644 6.11111 10.1271 6.10666 10.1895 6.09896L12.8308 10.3038C12.9788 10.5389 13.3091 10.6401 13.5645 10.5286L16.9273 9.0217C16.9519 9.03656 16.9752 9.05698 17.0007 9.07031L15.0931 13.5H4.90693L2.99932 9.07031C3.02479 9.05697 3.04814 9.03655 3.07269 9.0217L6.43546 10.5286C6.69089 10.6401 7.02124 10.5389 7.16916 10.3038L9.81046 6.09896ZM2.36957 7.66667C2.48455 7.66667 2.56522 7.74683 2.56522 7.86111C2.56522 7.9754 2.48455 8.05556 2.36957 8.05556C2.25458 8.05556 2.17391 7.9754 2.17391 7.86111C2.17391 7.74683 2.25458 7.66667 2.36957 7.66667ZM17.6304 7.66667C17.7454 7.66667 17.8261 7.74683 17.8261 7.86111C17.8261 7.9754 17.7454 8.05556 17.6304 8.05556C17.5154 8.05556 17.4348 7.9754 17.4348 7.86111C17.4348 7.74683 17.5154 7.66667 17.6304 7.66667ZM5.1087 14.6667H14.8913V15.8333H5.1087V14.6667Z"
																			fill={
																				this.state.vipId &&
																				getVipConfig(this.state.vipId)
																					? getVipConfig(this.state.vipId).color
																					: "#ffffff"
																			}
																		/>
																	</svg>
																) : null}
																<p
																	style={{
																		color: getVipConfig(this.state.vipId)
																			? getVipConfig(this.state.vipId).color
																			: null,
																	}}
																>
																	{" "}
																	{this.state.vipId &&
																	getVipConfig(this.state.vipId) &&
																	systemUtil.timestamp < this.state.vipEnd &&
																	getVipConfig(this.state.vipId) ? (
																		<>
																			{getVipConfig(this.state.vipId).name}{" "}
																			{LangString(
																				"components.UserMenu.index.c40e0debbf122b7e36a7360a03516a30",
																			)}{" "}
																			{systemUtil.timeStampString(
																				this.state.vipEnd,
																			)}
																		</>
																	) : (
																		<>
																			{LangString(
																				"components.UserMenu.index.825487186dab8f24b2a4effa8fe68452",
																			)}
																		</>
																	)}
																</p>
															</div>
														</div>
														<div className="downline">
															{this.state.carbonus ? (
																<div className="time-gaming-wrapper">
																	<div className="time-gaming-wrapper-gift">
																		<img src={carbonus} />
																	</div>
																	<p>
																		<strong>
																			{LangString(
																				"components.UserMenu.index.9a0570d5024d649a1dc40bbfa5ea9630",
																			)}{" "}
																			{Math.floor(
																				MINUTES_FOR_PLAY_REWARD_MAX / 60,
																			)}{" "}
																			{LangString(
																				"components.UserMenu.index.0a28ee6cd17b78daead7d602cc7b3c65",
																			)}
																			<br />
																			{LangString(
																				"components.UserMenu.index.9838aa919cbd1ad4aa1c78bb2922c483",
																			)}{" "}
																			{CAR_NAME_FOR_CEF_FOR_PLAY_REWARD_MAX}
																		</strong>
																		<br />
																		<span>
																			{LangString(
																				"components.UserMenu.index.27a44f6c12df29b11b978b0a48c494f1",
																			)}
																		</span>{" "}
																		{system.secondsToString(
																			MINUTES_FOR_PLAY_REWARD_MAX -
																				this.state.carbonus,
																		)}
																	</p>
																</div>
															) : null}
															{this.state.bonus ? (
																<div className="time-gaming-wrapper">
																	<div className="time-gaming-wrapper-gift">
																		<img src={png["200coins"]} />
																	</div>
																	{this.state.bonus >= PLAYTIME_TIME * 60 ? (
																		<p>
																			<strong>
																				{LangString(
																					"components.UserMenu.index.368f994a41ed656278dc013f79d725c8",
																				)}{" "}
																				{PLAYTIME_TIME}{" "}
																				{LangString(
																					"components.UserMenu.index.7fcc199bbbe67cc219599ec4b9a4dcc2",
																				)}
																			</strong>
																			<br />
																			<span>
																				{LangString(
																					"components.UserMenu.index.9fa6dd8532f950e005d4441a0d93bd75",
																				)}
																			</span>
																		</p>
																	) : (
																		<p>
																			<strong>
																				{LangString(
																					"components.UserMenu.index.65d71eb34c40fd7755961bd002538af2",
																				)}{" "}
																				{PLAYTIME_TIME}{" "}
																				{LangString(
																					"components.UserMenu.index.1cbe3310050f1f27a53c639ed856378b",
																				)}
																				<br />
																				{LangString(
																					"components.UserMenu.index.0073b6545668fb5ce9b15be916a4f1f8",
																				)}{" "}
																				{PLAYTIME_TYPE === "donate" ? "" : "$"}
																				{systemUtil.numberFormat(
																					PLAYTIME_MONEY,
																				)}{" "}
																				{PLAYTIME_TYPE === "donate"
																					? DONATE_MONEY_NAMES[2]
																					: ""}
																			</strong>
																			<br />
																			<span>
																				{LangString(
																					"components.UserMenu.index.4ee7e1f9123260c87f57d2b36ac6022b",
																				)}
																			</span>{" "}
																			{system.secondsToString(
																				PLAYTIME_TIME * 60 - this.state.bonus,
																			)}
																		</p>
																	)}
																</div>
															) : null}
															{this.state.bankNumber ? (
																<div className="mm-bank-info">
																	<img
																		src={svg["ccard"]}
																		width="24"
																		height="24"
																	/>
																	<div>
																		<p style={{ opacity: 0.5 }}>
																			№{this.state.bankNumber}
																		</p>
																		<p>${CEF.user.bank}</p>
																	</div>
																	<button
																		className="placemark"
																		onClick={() => {
																			CEF.setGPS(
																				this.state.bankPos.x,
																				this.state.bankPos.y,
																			);
																		}}
																	>
																		<img
																			src={svg["route"]}
																			width="24"
																			height="24"
																		/>
																	</button>
																</div>
															) : null}
															<div className="block-and-warn-info">
																{/* <p>{this.state.bans} блокировок</p> */}
																<p className="active">
																	{this.state.warns}{" "}
																	{LangString(
																		"components.UserMenu.index.057e088d35a776f2e2292dcb0389e266",
																	)}
																</p>
															</div>
														</div>
													</div>
													<div className="tab-main-wrap profile-tab-main-wrap">
														<div className="profile-location-grid">
															<div className="profile-location-grid-item">
																<div className="topline">
																	<p className="mini-title">
																		{this.state.house ||
																			LangString(
																				"components.UserMenu.index.04dda6b76965c21d6f32046d48f61209",
																			)}
																	</p>
																</div>
																<div className="descr-wrap">
																	<img
																		src={svg["home"]}
																		width="24"
																		height="24"
																	/>
																	<p>
																		{LangString(
																			"components.UserMenu.index.1b2db22758ef03d18847eca480447a83",
																		)}
																	</p>
																</div>
															</div>
															<div className="profile-location-grid-item">
																<div className="topline">
																	<p className="mini-title">
																		{this.state.business ||
																			LangString(
																				"components.UserMenu.index.1e86263773f130e180e9b22854bc6f31",
																			)}
																	</p>
																</div>
																<div className="descr-wrap">
																	<img
																		src={svg["presentation"]}
																		width="24"
																		height="24"
																	/>
																	<p>
																		{LangString(
																			"components.UserMenu.index.af9ddbf5fbfad77822327db6f00c553f",
																		)}
																	</p>
																</div>
															</div>
															<div className="profile-location-grid-item">
																<div className="topline">
																	<p className="mini-title">
																		{LangString(
																			"components.UserMenu.index.b189982ace75da62936cd90e0b9b9763",
																		)}
																	</p>
																	<p className="descr">
																		{this.state.work &&
																		getJobData(this.state.work)
																			? getJobData(this.state.work).name
																			: LangString(
																					"components.UserMenu.index.af41b02577533fa881ccdefb3a769832",
																				)}
																	</p>
																	<button
																		className="btn-find-job"
																		onClick={() =>
																			this.setState({
																				...this.state,
																				page: "jobs",
																				selectJob: 0,
																			})
																		}
																	>
																		<p>
																			{LangString(
																				"components.UserMenu.index.e87579824c3b781e9e7a18fb52026538",
																			)}
																		</p>
																	</button>
																</div>
																<div className="descr-wrap">
																	<img
																		src={svg["glasses"]}
																		width="24"
																		height="24"
																	/>
																	<p>
																		{LangString(
																			"components.UserMenu.index.ea19d9339216d55e964db46086a7c4ab",
																		)}
																	</p>
																</div>
															</div>
															<div className="profile-location-grid-item">
																<div className="topline">
																	<p className="mini-title">
																		{this.state.fraction ||
																			LangString(
																				"components.UserMenu.index.2c164d27e75326a01845551b3622de91",
																			)}
																	</p>
																	<p className="descr">
																		{this.state.rank
																			? `(${this.state.rank})`
																			: ""}
																	</p>
																</div>
																<div className="descr-wrap">
																	<img
																		src={svg["case"]}
																		width="24"
																		height="24"
																	/>
																	<p>
																		{LangString(
																			"components.UserMenu.index.d6f8efd0762023209dc794a7610ccb67",
																		)}
																	</p>
																</div>
															</div>
														</div>
														<div className="slider">
															<div className="profile-slider">
																<div className="profile-slider-wrapper">
																	<div
																		className="slider-item"
																		style={{ height: "100%" }}
																	>
																		<div className="profile-slider-wrap mm-slider-profile">
																			{this.state.ads.map((data, id) => {
																				return (
																					<div
																						key={id}
																						className="in-slider-item"
																						style={{
																							position: "absolute",
																							left:
																								id !== this.state.curAd
																									? `${
																											(id - this.state.curAd) *
																											19.625
																										}vw`
																									: "0.5vw",
																						}}
																					>
																						<div className="topline">
																							<p className="mini-title">
																								{data.title}
																							</p>
																							<p className="descr">
																								{data.text}
																							</p>
																						</div>
																						{data.pic ? (
																							<div className="img-wrap">
																								<img
																									src={adspng[data.pic]}
																									alt=""
																								/>
																							</div>
																						) : (
																							<></>
																						)}
																						{data.pos && data.button ? (
																							<button
																								onClick={(e) => {
																									e.preventDefault();
																									CEF.setGPS(
																										data.pos.x,
																										data.pos.y,
																									);
																								}}
																							>
																								{data.button}
																							</button>
																						) : (
																							<></>
																						)}
																					</div>
																				);
																			})}
																		</div>
																	</div>
																</div>
															</div>
															<div className="control-slider-wrap">
																<div className="arrow-wrap-slider">
																	<div
																		className="prev"
																		onClick={() => this.adsPage(-1)}
																	>
																		<img
																			src={svg["arrow-left"]}
																			width="24"
																			height="24"
																		/>
																	</div>
																	<div
																		className="next"
																		onClick={() => this.adsPage(1)}
																	>
																		<img
																			src={svg["arrow-right"]}
																			width="24"
																			height="24"
																		/>
																	</div>
																</div>
																<div className="dots-wrap-slider"></div>
															</div>
														</div>
													</div>
												</div>
											</>
										) : null}
										{this.state.page === "jobs" ? (
											<>
												<div className="mm-tab-in" style={{ opacity: 0 }}></div>
												<div className={"mm-list-work active"}>
													<div
														className="close"
														onClick={() => {
															console.log("test");
															this.setState({ ...this.state, page: "profile" });
														}}
													>
														<img src={svg["close"]} width="32" height="32" />
													</div>
													<div className="tabs__caption-mmlistwork-wrap tabs__caption-primary-wrap">
														<ul className="tabs__caption-mmlistwork tabs__caption-primary">
															{jobsList.map((item, index) => {
																return (
																	<li
																		key={`job${index}`}
																		onClick={() =>
																			this.setState({ selectJob: index })
																		}
																		className={
																			this.state.selectJob === index
																				? "active"
																				: ""
																		}
																	>
																		<p className="name">{item.name}</p>
																		<p className="descr">{item.desc}</p>
																	</li>
																);
															})}
															{JOBS_ADVANCED_LIST.map((item, index) => {
																return (
																	<li
																		key={`jobadvanced${index}`}
																		onClick={() =>
																			this.setState({ selectJob: index + 1000 })
																		}
																		className={
																			this.state.selectJob === index + 1000
																				? "active"
																				: ""
																		}
																	>
																		<p className="name">{item.name}</p>
																		<p className="descr">{item.desc}</p>
																	</li>
																);
															})}
														</ul>
													</div>
													<div className="tabs__content-wrap-mmlistwork tabs__content-wrap-primary">
														<div className="tabs__content-mmlistwork  tabs__content-primary active">
															{this.state.selectJob >= 1000 ? (
																<div className="mm-text-wrapper">
																	<div className="topline">
																		<p className="name">
																			{
																				JOBS_ADVANCED_LIST[
																					this.state.selectJob - 1000
																				].name
																			}
																		</p>
																		<button
																			className="placemark"
																			onClick={() => {
																				CEF.setGPS(
																					JOBS_ADVANCED_LIST[
																						this.state.selectJob - 1000
																					].pos.x,
																					JOBS_ADVANCED_LIST[
																						this.state.selectJob - 1000
																					].pos.y,
																				);
																			}}
																		>
																			<img
																				src={svg["route"]}
																				width="24"
																				height="24"
																			/>
																		</button>
																		<p className="descr">
																			{LangString(
																				"components.UserMenu.index.b74896b754e74697dcb74055a7ad0e46",
																			)}
																		</p>
																	</div>
																	<div className="text-wrap">
																		<p style={{ whiteSpace: "pre-line" }}>
																			{
																				JOBS_ADVANCED_LIST[
																					this.state.selectJob - 1000
																				].descFull
																			}
																		</p>
																	</div>
																</div>
															) : (
																<div className="mm-text-wrapper">
																	<div className="topline">
																		<p className="name">
																			{jobsList[this.state.selectJob].name}
																		</p>
																		<button
																			className="placemark"
																			onClick={() => {
																				CEF.setGPS(
																					jobsList[this.state.selectJob].pos.x,
																					jobsList[this.state.selectJob].pos.y,
																					jobsList[this.state.selectJob].pos.z,
																				);
																			}}
																		>
																			<img
																				src={svg["route"]}
																				width="24"
																				height="24"
																			/>
																		</button>
																		<p className="descr">
																			{LangString(
																				"components.UserMenu.index.92fcc2b0e5d0d3d911a585cd571bf192",
																			)}
																		</p>
																	</div>
																	<div className="text-wrap">
																		{jobsList[this.state.selectJob].tasks.map(
																			(data, index) => {
																				return (
																					<p
																						style={{
																							whiteSpace: "pre-line",
																							marginBottom: "1vw",
																						}}
																						key={index}
																					>
																						{data.desc}
																					</p>
																				);
																			},
																		)}
																	</div>
																</div>
															)}
														</div>
													</div>
												</div>
											</>
										) : null}
										{this.state.page === "players" ? (
											<>
												<div className="mm-tab-in">
													<div className="bg-radial-mm-profile"></div>
													<div className="leftside leftside-dark">
														<div className="topline">
															<p className="middle-title">
																{LangString(
																	"components.UserMenu.index.b80286758d9214a5fe36631f1e9b8518",
																)}
															</p>
															<ul className="tabs__caption-toplistdesign">
																<li
																	className={
																		this.state.playersType === 0 ? "active" : ""
																	}
																	onClick={() => {
																		if (this.state.playersType === 0) return;
																		CustomEvent.callServer(
																			"mainmenu:getOnline",
																		).then((players) => {
																			this.setState({
																				playersType: 0,
																				players,
																			});
																		});
																	}}
																>
																	<p className="name">
																		{LangString(
																			"components.UserMenu.index.62501b94462e54ce5672c598399b548d",
																		)}
																	</p>
																</li>
																<li
																	className={
																		this.state.playersType === 1 ? "active" : ""
																	}
																	onClick={() => {
																		if (this.state.playersType === 1) return;
																		CustomEvent.callServer(
																			"mainmenu:getRich",
																		).then((players) => {
																			this.setState({
																				playersType: 1,
																				players,
																			});
																		});
																	}}
																>
																	<p className="name">
																		{LangString(
																			"components.UserMenu.index.2b30ed0451962573fd96674d53f67392",
																		)}
																	</p>
																</li>
																<li
																	className={
																		this.state.playersType === 2 ? "active" : ""
																	}
																	onClick={() => {
																		if (this.state.playersType === 2) return;
																		CustomEvent.callServer(
																			"mainmenu:getActive",
																		).then((players) => {
																			this.setState({
																				playersType: 2,
																				players,
																			});
																		});
																	}}
																>
																	<p className="name">
																		{LangString(
																			"components.UserMenu.index.fcfb5d22b9aefc647c0dc973860b2c2f",
																		)}
																	</p>
																</li>
																<li
																	className={
																		this.state.playersType === 3 ? "active" : ""
																	}
																	onClick={() => {
																		if (this.state.playersType === 3) return;
																		CustomEvent.callServer(
																			"mainmenu:getBanlist",
																		).then((players) => {
																			this.setState({
																				playersType: 3,
																				players,
																			});
																		});
																	}}
																>
																	<p className="name">
																		{LangString(
																			"components.UserMenu.index.9f458c7603040301cddfc55f2009d868",
																		)}
																	</p>
																</li>
																<li
																	className={
																		this.state.playersType === 4 ? "active" : ""
																	}
																	onClick={() => {
																		if (this.state.playersType === 4) return;
																		CustomEvent.callServer(
																			"mainmenu:getFamilies",
																		).then((players) => {
																			this.setState({
																				playersType: 4,
																				players,
																			});
																		});
																	}}
																>
																	<p className="name">
																		{LangString(
																			"components.UserMenu.index.5ee5df679f304a98926f4f3353a5148e",
																		)}
																	</p>
																</li>
															</ul>
														</div>
														<div className="downline">
															<div className="user-count-online-item">
																<p className="middle-title">
																	{this.state.online}
																</p>
																<p className="descr">
																	{LangString(
																		"components.UserMenu.index.f7b37da5de055da8d59928359b99b4f7",
																	)}
																</p>
															</div>
															<div className="user-count-online-item">
																<p className="middle-title">
																	{this.state.total}
																</p>
																<p className="descr">
																	{LangString(
																		"components.UserMenu.index.f8e662c736ef7817b18b6f90fd154550",
																	)}
																</p>
															</div>
														</div>
													</div>
													<div className="tab-main-wrap">
														<ul className="mm-players-list">
															{this.state.players
																? this.state.players.map((item) => {
																		return (
																			<li key={item[0]}>
																				<div className="id-player">
																					<p>#{item[0]}</p>
																				</div>
																				<div className="name">
																					<p>{item[1]}</p>
																				</div>
																				<div className="level-player">
																					<p>{item[2]}</p>
																				</div>
																			</li>
																		);
																	})
																: null}
														</ul>
													</div>
												</div>
											</>
										) : null}
										{this.state.page === "vip" ? (
											<>
												<div className="mm-tab-in">
													<div className="bg-radial-mm-profile"></div>
													<div className="mm-shop-leftside">
														<div className="girl-img">
															<img src={png["girl"]} alt="" />
														</div>
														<div className="donat-wrapp">
															<div className="donat-wrapper">
																<h4>
																	{LangString(
																		"components.UserMenu.index.4754a21603e86ba9d7eabf3604ff7792",
																	)}
																</h4>
																<p>
																	{LangString(
																		"components.UserMenu.index.35968acd1b111a0898922d6044cb2cc1",
																	)}
																</p>
																<span>
																	{LangString(
																		"components.UserMenu.index.9b82cddd25b98e0dc2e18d604d99a9cf",
																	)}{" "}
																	{COINS_FOR_ONE_ROUBLE}{" "}
																	{LangString(
																		"components.UserMenu.index.e0909f9a91b780b949be22970f020878",
																	)}
																</span>
															</div>
														</div>
													</div>
													<div className="mm-shop-wrapper">
														<div className="topline">
															<p className="p-title">
																{LangString(
																	"components.UserMenu.index.df5885fa637991897b0e847070ba7120",
																)}
															</p>
															<div className="mm-balance-wrapper">
																<p className="descr">
																	{LangString(
																		"components.UserMenu.index.032935820f935c5a947bd8e3807553f7",
																	)}
																</p>
																<div className="sum-wrap">
																	<img
																		src={svg["player-stop-white"]}
																		width="32"
																		height="32"
																	/>
																	<p className="mini-title">
																		{systemUtil.numberFormat(this.state.donate)}
																	</p>
																</div>
															</div>
														</div>
														<ul className="tabs__caption-mmshop">
															<li
																className={
																	this.state.shopPage === 0 ? "active" : ""
																}
																onClick={() =>
																	this.setState({ ...this.state, shopPage: 0 })
																}
															>
																<p>
																	{LangString(
																		"components.UserMenu.index.2deebfbee446cfbb6f599dbe61405ee2",
																	)}
																</p>
															</li>
															<li
																className={
																	this.state.shopPage === 1 ? "active" : ""
																}
																onClick={() =>
																	this.setState({ ...this.state, shopPage: 1 })
																}
															>
																<p>VIP</p>
															</li>
															<li
																className={
																	this.state.shopPage === 2 ? "active" : ""
																}
																onClick={() =>
																	this.setState({ ...this.state, shopPage: 2 })
																}
															>
																<p>
																	{LangString(
																		"components.UserMenu.index.bd72e62de2dcfffd1eff4d53b761f9c3",
																	)}
																</p>
															</li>
															<li
																className={
																	this.state.shopPage === 3 ? "active" : ""
																}
																onClick={() =>
																	this.setState({ ...this.state, shopPage: 3 })
																}
															>
																<p>
																	{LangString(
																		"components.UserMenu.index.7029e6ce147a3eb02991e0c4ea19b8bc",
																	)}
																</p>
															</li>
															{
																<li
																	className={
																		this.state.shopPage === 4 ? "active" : ""
																	}
																	onClick={() =>
																		this.setState({
																			...this.state,
																			shopPage: 4,
																		})
																	}
																>
																	<p>Roulette</p>
																</li>
															}
														</ul>

														<div className={"tabs__content-wrap-mmshop"}>
															<div
																className={`tabs__content-mmshop${
																	this.state.shopPage === 0 ? " active" : ""
																}`}
															>
																<div className="mm-shop-general-wrap">
																	{Donate_Items.map((item, index) => {
																		return (
																			<div
																				key={index}
																				className="mm-shop-general-item"
																			>
																				<div className="general-main-wrap">
																					<div className="text-wrap">
																						<p className="p-title">
																							{item.name}
																						</p>
																						<p className="p-descr">
																							{item.desc}
																						</p>
																					</div>
																					<div className="downline">
																						<button
																							className="mm-primary-btn mm-primary-btn-maxi orange"
																							onClick={() => {
																								if (
																									[4, 1, 5].includes(item.id)
																								) {
																									return this.setState({
																										...this.state,
																										buyModal: item.id,
																										buyCoin: 0,
																										buyName: "",
																									});
																								}
																								this.buyShop(item.id);
																							}}
																						>
																							<img
																								src={svg["cart"]}
																								width="32"
																								height="32"
																							/>
																							<p>
																								{LangString(
																									"components.UserMenu.index.0bcdd89542f53d95e4a05dd5c56c5ba1",
																								)}
																							</p>
																						</button>
																						<div className="sum-wrap">
																							<img
																								src={svg["player-stop-white"]}
																								width="32"
																								height="32"
																							/>
																							<p className="mini-title">
																								{item.id == 4 ? 1 : item.price}
																							</p>
																							{item.id == 4 ? (
																								<>
																									<p
																										className="mini-title"
																										style={{
																											marginLeft: "0.3vw",
																										}}
																									>
																										{" "}
																										={" "}
																										{this.state.donateX3
																											? item.price * 3
																											: this.state.donateX
																												? item.price * 2
																												: item.price}
																									</p>
																									<p
																										className="mini-title"
																										style={{
																											marginLeft: "0.2vw",
																										}}
																									>
																										$
																									</p>
																								</>
																							) : null}
																						</div>
																					</div>
																				</div>
																				<div className="img-wrap">
																					<img src={png[item.pic]} alt="" />
																				</div>
																			</div>
																		);
																	})}
																</div>
															</div>
															<div
																className={`tabs__content-mmshop${
																	this.state.shopPage === 1 ? " active" : ""
																}`}
															>
																<div className="mm-vip-wrap" id="yourDiv">
																	<div
																		className="mm-vip-items"
																		onWheel={(e) => {
																			e.currentTarget.scrollLeft +=
																				e.deltaY / 3;
																		}}
																	>
																		{VIP_TARIFS.filter((q) => q.cost).map(
																			(item, id) => {
																				return (
																					<div
																						key={id}
																						className={`mm-vip-item ${item.id.toLowerCase()}`}
																						// style={{
																						//     background: `linear-gradient(180deg, ${item.color}bb 0%, ${item.color}00 100%)`,
																						// }}
																					>
																						<div className="content-wrap">
																							<div className="title-wrap">
																								<img
																									className={item.id.toLowerCase()}
																									src={png[item.id]}
																								/>
																							</div>
																							<ul className="mm-vip-adv-wrap">
																								{item.payday_donate ? (
																									<li>
																										<p>
																											<span>
																												+
																												{systemUtil.numberFormat(
																													item.payday_donate,
																												)}
																											</span>{" "}
																											{LangString(
																												"components.UserMenu.index.69a96e5119c72619ccbef12d13b97a2e",
																											)}
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																								{item.payday_money ? (
																									<li>
																										<p>
																											<span>
																												+
																												{systemUtil.numberFormat(
																													item.payday_money,
																												)}{" "}₽
																											</span>{" "}
																											{LangString(
																												"components.UserMenu.index.b8f99fbe16186a434f86cc61ac37fee7",
																											)}
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																								{item.payday_exp ? (
																									<li>
																										<p>
																											<span>
																												+{item.payday_exp}
																											</span>{" "}
																											{LangString(
																												"components.UserMenu.index.94509d3c2de295a323eab030a1aa7df7",
																											)}
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																								{item.job_skill_multipler ? (
																									<li>
																										<p>
																											<span>
																												+
																												{
																													item.job_skill_multipler
																												}
																												%
																											</span>{" "}
																											{LangString(
																												"components.UserMenu.index.0fbf88b6219d0c8807d1d660653978f0",
																											)}
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																								{item.healmultipler ? (
																									<li>
																										<p>
																											{LangString(
																												"components.UserMenu.index.15ac6640b16c24bea80c00573950ff1f",
																											)}
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																								{item.afkminutes ? (
																									<li>
																										<p>
																											{LangString(
																												"components.UserMenu.index.167ccf3fc93621ecfdb5653f8cc907de",
																											)}{" "}
																											<span>
																												{item.afkminutes}
																											</span>
																											{""}
																											{LangString(
																												"components.UserMenu.index.04e960cd952d0542cacb1121aaf841b3",
																											)}
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																								{item.sitepay ? (
																									<li>
																										<p>
																											{LangString(
																												"components.UserMenu.index.d37b65cd704c4ff235a2f6804b3fe2af",
																											)}
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																								{item.vipuninvite ? (
																									<li>
																										<p>
																											{LangString(
																												"components.UserMenu.index.d420f29acabc7220c5c1e1cc449d4760",
																											)}
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																								{item.casino ? (
																									<li>
																										<p>
																											{LangString(
																												"components.UserMenu.index.54c74fc77d152145f059c17b7a5090d1",
																											)}
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																								{item.taxPropertyMaxDays ? (
																									<li>
																										<p>
																											{LangString(
																												"components.UserMenu.index.b8666e06b1e132d4a4ef93ae3a45f9ce",
																											)}{" "}
																											<span>
																												{
																													item.taxPropertyMaxDays
																												}
																											</span>{" "}
																											{LangString(
																												"components.UserMenu.index.1179e605e70cd5d1d5f3090cc594bb54",
																											)}
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																								{item.jobPaymentMultiplier ? (
																									<li>
																										<p>
																											{LangString(
																												"components.UserMenu.index.df483edcdfa4bb0e56dd4d5c820eae78",
																											)}
																											<span>
																												{
																													item.jobPaymentMultiplier
																												}
																											</span>{" "}
																											mal
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																								{item.deathScreenTime ? (
																									<li>
																										<p>
																											{LangString(
																												"components.UserMenu.index.43fddb8ab83e15b77abdeb43be206849",
																											)}{" "}
																											<span>
																												{item.deathScreenTime /
																													1000}
																											</span>{" "}
																											{LangString(
																												"components.UserMenu.index.5aa962ef2f1f3d3acb8140d8ad922564",
																											)}
																										</p>
																									</li>
																								) : (
																									<></>
																								)}
																							</ul>
																						</div>
																						<div className="mm-vip-buy-wrap">
																							<button
																								onClick={() =>
																									this.selectVip(id + 1)
																								}
																								className="mm-primary-btn mm-primary-btn-mini mm-primary-btn-noicon semi-bold vip-buy-btn"
																							>
																								<p>
																									{LangString(
																										"components.UserMenu.index.adb4e820d7801cf2a53f7b0391f76285",
																									)}
																								</p>
																							</button>
																							<div className="mm-vip-cost">
																								<svg
																									width="22"
																									height="22"
																									viewBox="0 0 22 22"
																									fill="none"
																									xmlns="http://www.w3.org/2000/svg"
																								>
																									<path
																										fillRule="evenodd"
																										clipRule="evenodd"
																										d="M0 11C0 17.0751 4.92487 22 11 22C17.0751 22 22 17.0751 22 11C22 4.92487 17.0751 0 11 0C4.92487 0 0 4.92487 0 11ZM20 11C20 15.9706 15.9706 20 11 20C6.02944 20 2 15.9706 2 11C2 6.02944 6.02944 2 11 2C15.9706 2 20 6.02944 20 11ZM14 6C15.1046 6 16 6.89543 16 8V14C16 15.1046 15.1046 16 14 16H8C6.89543 16 6 15.1046 6 14V8C6 6.89543 6.89543 6 8 6H14ZM8 14V8H14V14H8Z"
																										fill="white"
																									/>
																								</svg>
																								{item.cost}
																							</div>
																						</div>
																					</div>
																				);
																			},
																		)}
																	</div>
																</div>
															</div>
															<div
																className={`tabs__content-mmshop${
																	this.state.shopPage === 3 ? " active" : ""
																}`}
															>
																<div
																	className="mm-great-offer-wrap"
																	id="yourDiv2"
																	onWheel={(e) =>
																		(e.currentTarget.scrollLeft += e.deltaY / 3)
																	}
																>
																	{PACKETS.map((data, id) => {
																		return (
																			<div
																				className={`mm-great-offer-item ${
																					data.class
																				} ${data.popular ? "popular" : ""}`}
																			>
																				<div className="icon-wrap">
																					<img
																						src={
																							svgPackets[
																								`great-offer-${data.class}`
																							]
																						}
																						width="24"
																						height="24"
																					/>
																				</div>
																				<p className="p-title">{data.name}</p>
																				<div className="bage-great-offer-wrapper">
																					<div className="bage-great-offer-wrap">
																						{data.items.vip ? (
																							<div className="bage-great-offer-item">
																								<p>
																									VIP{" "}
																									{
																										getVipConfig(
																											data.items.vip.type,
																										).name
																									}{" "}
																									für {data.items.vip.time}{" "}
																									{LangString(
																										"components.UserMenu.index.3fc1da709da7dbc4abc13f0bc32e6fe7",
																									)}
																								</p>
																							</div>
																						) : null}
																						{data.items.money ? (
																							<div className="bage-great-offer-item">
																								<p>
																									$
																									{system.numberFormat(
																										data.items.money,
																									)}
																								</p>
																							</div>
																						) : null}
																						{data.items.licenses &&
																							data.items.licenses.map((lic) => {
																								return (
																									<div className="bage-great-offer-item">
																										<p>
																											Lizenz{" "}
																											{
																												LicensesData.find(
																													(q) =>
																														q.id === lic.id,
																												).name
																											}{" "}
																											{LangString(
																												"components.UserMenu.index.0609526952f0481ee7a9bf8dfe750b62",
																											)}{" "}
																											{lic.days} Tage
																										</p>
																									</div>
																								);
																							})}
																						{data.items.items ? (
																							data.items.items.map(
																								(item, i) => {
																									return (
																										<div
																											key={`packet_${data.id}_${i}`}
																											className="bage-great-offer-item"
																										>
																											<p>
																												{getBaseItemNameById(
																													item,
																												)}
																											</p>
																										</div>
																									);
																								},
																							)
																						) : (
																							<></>
																						)}
																					</div>
																				</div>
																				<div className="downline">
																					<button
																						className="mm-primary-btn mm-primary-btn-mini mm-primary-btn-noicon white bold"
																						onClick={() =>
																							this.buyPacket(data.id)
																						}
																					>
																						<p>
																							{LangString(
																								"components.UserMenu.index.611c4f626ea87229bb2cf7e17cd08259",
																							)}
																						</p>
																					</button>
																					<div className="sum-wrap">
																						<img
																							src={svg["player-stop-white"]}
																							width="32"
																							height="32"
																						/>
																						<p className="mini-title">
																							{data.price}
																							<i>{data.full_price}</i>
																						</p>
																					</div>
																				</div>
																			</div>
																		);
																	})}
																</div>
															</div>
															<div
																className={`tabs__content-mmshop${
																	this.state.shopPage === 2 ? " active" : ""
																}`}
															>
																<div className="mm-shop-general-wrap">
																	{this.state.donateShops.map((item, index) => {
																		return (
																			<div
																				key={index}
																				className="mm-shop-general-item"
																			>
																				<div className="general-main-wrap">
																					<div className="text-wrap">
																						<p className="p-title">
																							{
																								BUSINESS_SUBTYPE_NAMES[
																									item.type
																								][item.sub_type]
																							}
																						</p>
																						<p className="p-descr">
																							{item.name}
																						</p>
																					</div>
																					<div className="downline">
																						<button
																							className="mm-primary-btn mm-primary-btn-maxi orange"
																							onClick={() => {
																								CEF.setGPS(item.x, item.y);
																							}}
																						>
																							<img
																								src={svg["cart"]}
																								width="32"
																								height="32"
																							/>
																							<p>
																								{LangString(
																									"components.UserMenu.index.d49134cde19045ac3a6422991d4cf8d6",
																								)}
																							</p>
																						</button>
																					</div>
																				</div>
																				<div className="img-wrap">
																					<img
																						src={
																							png[`shop_${item.type}`] ||
																							png["d-face"]
																						}
																						alt=""
																					/>
																				</div>
																			</div>
																		);
																	})}
																</div>
															</div>
														</div>
													</div>
												</div>
											</>
										) : null}
										{this.state.page === "binder" ? (
											<>
												<div className="mm-tab-in mm-notab">
													<div className="bg-radial-mm-profile"></div>
													<div className="tab-main-wrap">
														<div className="binder-grid-wrap">
															{this.renderHotkeys()}
														</div>
													</div>
												</div>
											</>
										) : null}
										{this.state.page === "rules" ? (
											<>
												<div className="mm-tab-in mm-tab-in-nosize">
													<div className="bg-radial-mm-profile"></div>
													<div className="mm-only-text-wrap">
														<p className="middle-title">
															{LangString(
																"components.UserMenu.index.45a4060abeb17de6528bd8afc1d25adb",
															)}
														</p>
														<div className="text-wrap">
															{rules.map((rule) => {
																return (
																	<p style={{ whiteSpace: "pre-line" }}>
																		{rule}
																	</p>
																);
															})}
														</div>
													</div>
												</div>
											</>
										) : null}
										{this.state.page === "help" ? (
											<>
												<div className="mm-list-help active">
													<div className="tabs__caption-mmlisthelp-wrap tabs__caption-primary-wrap">
														<ul className="tabs__caption-mmlisthelp tabs__caption-primary">
															{helpInfo.map(([title, text], index) => {
																return (
																	<li
																		key={index}
																		onClick={(e) => {
																			this.setState({ helpSection: index });
																		}}
																		className={`${
																			this.state.helpSection == index
																				? "active"
																				: ""
																		}`}
																	>
																		{title}
																	</li>
																);
															})}
														</ul>
													</div>
													<div className="tabs__content-wrap-mmlisthelp tabs__content-wrap-primary">
														<div className="tabs__content-mmlisthelp tabs__content-primary active">
															<div className="mm-text-wrapper">
																<div className="topline">
																	<p className="name">
																		{helpInfo[this.state.helpSection][0]}
																	</p>
																</div>
																<div className="text-wrap">
																	<p style={{ whiteSpace: "pre-line" }}>
																		{helpInfo[this.state.helpSection][1]}
																	</p>
																</div>
															</div>
														</div>
													</div>
												</div>
											</>
										) : null}
										{[
											"settings",
											"mypromo",
											"settings_auth",
											"settings_voice",
											"voiceBlance",
											"settings_promo",
											"settings_aim",
											"settings_alert",
										].includes(this.state.page) ? (
											<>
												<div className="mm-tab-in mm-tab-in-nosize">
													<div className="bg-radial-mm-profile"></div>
													<div className="mm-account-wrapper">
														{/* <p className="middle-title">Кабинет</p> */}
														<div className="tabs__caption-mmaccount-wrap">
															<ul className="tabs__caption-mmaccount">
																<li
																	className={
																		this.state.page == "settings"
																			? "active"
																			: ""
																	}
																	onClick={() => this.setPage("settings")}
																>
																	<p>
																		{LangString(
																			"components.UserMenu.index.f2eadbfd08828e00f7cf164dfbf67ed1",
																		)}
																	</p>
																</li>
																{/*<li className={this.state.page == "settings_auth" ? "active":""} onClick={()=>this.setPage("settings_auth")}>*/}
																{/*    <p>Google Authenticator</p>*/}
																{/*</li>*/}
																<li
																	className={
																		this.state.page == "settings_voice"
																			? "active"
																			: ""
																	}
																	onClick={() => this.setPage("settings_voice")}
																>
																	<p>
																		{LangString(
																			"components.UserMenu.index.28c23a38bd9eef6b06fe64ce69a22aa1",
																		)}
																	</p>
																</li>
																<li
																	className={
																		this.state.page == "voiceBlance"
																			? "active"
																			: ""
																	}
																	onClick={() => this.setPage("voiceBlance")}
																>
																	<p>
																		{LangString(
																			"components.UserMenu.index.8fef1885e1ac3de3355c001de322c353",
																		)}
																	</p>
																</li>
																<li
																	className={
																		this.state.page == "settings_promo"
																			? "active"
																			: ""
																	}
																	onClick={() => this.setPage("settings_promo")}
																>
																	<p>
																		{LangString(
																			"components.UserMenu.index.1dfe707dea3554e20533b83fde359c83",
																		)}
																	</p>
																</li>
																<li
																	className={
																		this.state.page == "mypromo" ? "active" : ""
																	}
																	onClick={() => this.setPage("mypromo")}
																>
																	<p>
																		{LangString(
																			"components.UserMenu.index.8e94f8d1ec42633041798ef3422532a5",
																		)}
																	</p>
																</li>
																<li
																	className={
																		this.state.page == "settings_aim"
																			? "active"
																			: ""
																	}
																	onClick={() => this.setPage("aim")}
																>
																	<p>
																		{LangString(
																			"components.UserMenu.index.fad9a7a3a8b3c3f65999192de6cf9055",
																		)}
																	</p>
																</li>
																<li
																	className={
																		this.state.page == "settings_alert"
																			? "active"
																			: ""
																	}
																	onClick={() => this.setPage("settings_alert")}
																>
																	<p>
																		{LangString(
																			"components.UserMenu.index.2fed5a7a7887507739964eae8f77f1d6",
																		)}
																	</p>
																</li>
															</ul>
														</div>
														<div className="tabs__content-wrap-mmaccount">
															{this.state.page === "mypromo" ? (
																<div className="promosystem-modal active">
																	<div className="promo-user-add-info">
																		<p className="strong-in ln-1-4">
																			<strong>
																				<span className="upper">
																					{LangString(
																						"components.UserMenu.index.73a8e713ff139f25ecc1f38fb7dd6ac2",
																					)}
																				</span>
																			</strong>
																			<br />+{" "}
																			<strong>
																				{LangString(
																					"components.UserMenu.index.7cfeaed8be01e9d2488f0daca4f34dae",
																				)}
																			</strong>{" "}
																			{LangString(
																				"components.UserMenu.index.4e24a2f27469fb017f6eb9ed5d7b7d2a",
																			)}
																			<br />+{" "}
																			<strong>
																				{LangString(
																					"components.UserMenu.index.ef7cdfb13b79b94606f3ba14cd08ae15",
																				)}
																			</strong>{" "}
																			{LangString(
																				"components.UserMenu.index.d4dd6fa9f494f4ff1499c9b17aee981e",
																			)}
																			<br />+{" "}
																			<strong>
																				{LangString(
																					"components.UserMenu.index.4bf287dd06b95adcd724f6baa9fe8da6",
																				)}
																			</strong>{" "}
																			{LangString(
																				"components.UserMenu.index.0f6c0f16784185963e8f379dd4bbd3c0",
																			)}
																		</p>
																	</div>
																	<SocketSync
																		path={"mymediapromo"}
																		data={(e) => {
																			let {
																				promocodeMy,
																				promocodeMyCount,
																				promocodeMyRewardGived,
																			} = JSON.parse(e);
																			this.setState({
																				promocodeMy,
																				promocodeMyCount,
																				promocodeMyRewardGived,
																			});
																		}}
																	>
																		<button
																			className="promosystem-close"
																			onClick={() => this.setPage("settings")}
																		>
																			<div>
																				<img
																					src={svgInventory["close"]}
																					alt=""
																				/>
																			</div>
																		</button>
																		<i className="fly-promosystem-girl">
																			<img src={partnerimg["art"]} alt="" />
																		</i>
																		<div className="promosystem-width-wrap">
																			<div>
																				<div className="flex-line left mb40 title-partner">
																					<p className="font40 fontw600 mr24">
																						{LangString(
																							"components.UserMenu.index.f4288ec5020796ce1a62281ecf957fae",
																						)}
																						<br />
																						{LangString(
																							"components.UserMenu.index.105e6dfa6be04ef3a388ac2d47720b52",
																						)}
																					</p>
																					{!this.state.promocodeMy ? (
																						<p className="font16 fontw400 ln-1-4 strong-in">
																							{LangString(
																								"components.UserMenu.index.3d41a51947297eb9a48c5a677b1e3a38",
																							)}
																						</p>
																					) : (
																						<p className="font16 fontw400 ln-1-4 strong-in">
																							{LangString(
																								"components.UserMenu.index.d4c18678d3382354c42960a714feae2e",
																							)}
																							<br />
																							<strong>
																								<span className="font24">
																									{system.numberFormat(
																										this.state.promocodeMyCount,
																									)}
																								</span>
																							</strong>
																						</p>
																					)}
																				</div>
																				<p className="font14 fontw600 upper mb24">
																					{LangString(
																						"components.UserMenu.index.a5635010b1c0047c1593c72291d24e5b",
																					)}
																				</p>
																				<ul className="promosystem-list">
																					{MEDIA_PROMOCODE.REWARD_STAGE_LIST.map(
																						(q, key) => {
																							return (
																								<li
																									key={`media_reward_${key}`}
																									className={
																										this.state
																											.promocodeMyCount >=
																											q.count &&
																										this.state
																											.promocodeMyRewardGived >
																											key
																											? "success"
																											: ""
																									}
																								>
																									{this.state
																										.promocodeMyCount >=
																										q.count &&
																									this.state
																										.promocodeMyRewardGived ===
																										key ? (
																										<button
																											onClick={(e) => {
																												e.preventDefault();
																												CustomEvent.triggerServer(
																													"mediapromo:takereward",
																													key,
																												);
																											}}
																										>
																											{LangString(
																												"components.UserMenu.index.48261f2c350afa58df19d18e72c331f8",
																											)}
																										</button>
																									) : (
																										<></>
																									)}
																									<div className="promosystem-count">
																										{q.count}
																									</div>
																									<div>
																										<p
																											className={q.class}
																											dangerouslySetInnerHTML={{
																												__html: q.name,
																											}}
																										/>
																									</div>
																								</li>
																							);
																						},
																					)}
																				</ul>
																			</div>

																			<div className="flex-line left form-partner">
																				<div className="input-wrap input-labelin">
																					<p>
																						{this.state.promocodeMy
																							? LangString(
																									"components.UserMenu.index.a73a4530feb4170babf1a01b91a75b3b",
																								)
																							: LangString(
																									"components.UserMenu.index.67ca33583522e660ee3a02f2cd7ff190",
																								)}
																					</p>
																					<input
																						type="text"
																						placeholder="******"
																						value={
																							this.state.promocodeMy ||
																							this.state.promocodeMyInput ||
																							""
																						}
																						onChange={(e) => {
																							e.preventDefault();
																							if (this.state.promocodeMy)
																								return;
																							this.setState({
																								promocodeMyInput:
																									system.filterInput(
																										e.currentTarget.value || "",
																									),
																							});
																						}}
																					/>
																				</div>
																				{this.state.promocodeMy ? (
																					<button
																						className="hud-main-btn easy"
																						onClick={() => {
																							CEF.copy(this.state.promocodeMy);
																						}}
																					>
																						<p>
																							{LangString(
																								"components.UserMenu.index.602b80dbd33254baa107ceaa22418c4d",
																							)}
																						</p>
																					</button>
																				) : (
																					<button
																						className="hud-main-btn"
																						onClick={(e) => {
																							e.preventDefault();
																							if (this.state.promocodeMy)
																								return;
																							if (!this.state.promocodeMyInput)
																								return;
																							CustomEvent.triggerServer(
																								"mediapromo:create",
																								this.state.promocodeMyInput,
																							);
																						}}
																					>
																						<p>
																							{LangString(
																								"components.UserMenu.index.c1971787ec5b209bbd11b87eedd0ddb9",
																							)}
																						</p>
																					</button>
																				)}
																			</div>
																		</div>
																	</SocketSync>
																</div>
															) : (
																<div className="tabs__content-mmaccount voice-size-gamers-tab active">
																	{this.state.page === "voiceBlance" ? (
																		<>
																			<div className="voice-settings-item">
																				<div>
																					<p className="font16 fontw600">
																						{LangString(
																							"components.UserMenu.index.16b8633177a55c5970dfb41175b0aa84",
																						)}
																					</p>
																				</div>
																				<div>
																					<div className="slider-xanderwp-suda">
																						{addSlider(
																							this.state.voiceLevel,
																							(e, val) => {
																								this.setState({
																									voiceLevel: val,
																								});
																								CustomEvent.triggerClient(
																									"voiceUser:voiceLevel",
																									val,
																								);
																							},
																							1,
																							10,
																							1,
																							" LVL",
																						)}
																					</div>
																				</div>
																			</div>
																			<h2 className="mb24 fontw600 font16">
																				{LangString(
																					"components.UserMenu.index.39da1dcb7a1033d6243089f5669b1ef2",
																				)}
																			</h2>
																			<div className="overflow-voicesize">
																				<div className="voice-settings-overflow mb16">
																					{this.state.usersVoice.map(
																						([id, val]) => {
																							return (
																								<div
																									className="voice-settings-item"
																									key={`voice_user_item_${id}`}
																								>
																									<div>
																										<p className="font16 fontw600">
																											<span className="op4">
																												{LangString(
																													"components.UserMenu.index.3497e7bde0864fb44ad6510fe987fe11",
																												)}
																											</span>{" "}
																											{id}
																										</p>
																									</div>
																									<div>
																										<div className="slider-xanderwp-suda">
																											{addSlider(
																												val,
																												(e, val) => {
																													let usersVoice = [
																														...this.state
																															.usersVoice,
																													];
																													usersVoice.find(
																														(q) => q[0] === id,
																													)[1] = val;
																													this.setState({
																														usersVoice,
																													});
																													CustomEvent.triggerClient(
																														"voiceUser:set",
																														id,
																														val,
																													);
																												},
																												0,
																												200,
																												1,
																											)}
																										</div>
																									</div>
																								</div>
																							);
																						},
																					)}
																				</div>
																			</div>
																		</>
																	) : (
																		<></>
																	)}
																	{this.state.page === "settings" ? (
																		<>
																			<div className="input-wrapper">
																				<div className="topline">
																					<p>
																						{LangString(
																							"components.UserMenu.index.aa3b71ac7b83a3074d34359d46a47637",
																						)}
																					</p>
																				</div>
																				<div className="input-wrap input-labelin change-pincode">
																					<p>
																						{LangString(
																							"components.UserMenu.index.c2ef99ad30bf77f077ddbb7a43bb7f0b",
																						)}
																					</p>
																					<input
																						type={
																							this.state.showPass[0] === true
																								? "text"
																								: "password"
																						}
																						placeholder="************"
																						value={this.state.passData[0]}
																						onChange={(e) => {
																							let passData =
																								this.state.passData;
																							passData[0] = e.target.value;
																							this.setState({
																								...this.state,
																								passData: passData,
																							});
																						}}
																					/>
																					<button
																						className={`eyepass${
																							this.state.showPass[0] === true
																								? " active"
																								: ""
																						}`}
																						onClick={() => {
																							let showPass =
																								this.state.showPass;
																							showPass[0] = !showPass[0];
																							this.setState({
																								...this.state,
																								showPass: showPass,
																							});
																						}}
																					/>
																				</div>
																				<div className="input-wrap input-labelin change-pincode">
																					<p>
																						{LangString(
																							"components.UserMenu.index.3c1c9e2882f7a4b6e61a85789201a327",
																						)}
																					</p>
																					<input
																						type={
																							this.state.showPass[1] === true
																								? "text"
																								: "password"
																						}
																						placeholder="************"
																						value={this.state.passData[1]}
																						onChange={(e) => {
																							let passData =
																								this.state.passData;
																							passData[1] = e.target.value;
																							this.setState({
																								...this.state,
																								passData: passData,
																							});
																						}}
																					/>
																					<button
																						className={`eyepass${
																							this.state.showPass[1] === true
																								? " active"
																								: ""
																						}`}
																						onClick={() => {
																							let showPass =
																								this.state.showPass;
																							showPass[1] = !showPass[1];
																							this.setState({
																								...this.state,
																								showPass: showPass,
																							});
																						}}
																					/>
																				</div>
																				<div className="input-wrap input-labelin change-pincode">
																					<p>
																						{LangString(
																							"components.UserMenu.index.6570b6e0c40e0ee190661b2dd1214109",
																						)}
																					</p>
																					<input
																						type={
																							this.state.showPass[2] === true
																								? "text"
																								: "password"
																						}
																						placeholder="************"
																						value={this.state.passData[2]}
																						onChange={(e) => {
																							let passData =
																								this.state.passData;
																							passData[2] = e.target.value;
																							this.setState({
																								...this.state,
																								passData: passData,
																							});
																						}}
																					/>

																					<button
																						className={`eyepass${
																							this.state.showPass[2] === true
																								? " active"
																								: ""
																						}`}
																						onClick={() => {
																							let showPass =
																								this.state.showPass;
																							showPass[2] = !showPass[2];
																							this.setState({
																								...this.state,
																								showPass: showPass,
																							});
																						}}
																					/>
																				</div>
																				<button
																					className="hud-main-btn"
																					onClick={this.changePassword}
																				>
																					<p>
																						{LangString(
																							"components.UserMenu.index.eed566875512b282c2719c58bcf1eb78",
																						)}
																					</p>
																				</button>
																			</div>
																		</>
																	) : null}
																	{this.state.page === "settings_auth" ? (
																		<>
																			{this.state.google === true ? (
																				<div className="authenticator-v1 active">
																					<div className="topline">
																						<p>
																							{LangString(
																								"components.UserMenu.index.6511690a1d799342a329204d23480de7",
																							)}
																						</p>
																					</div>
																					<p className="p-descr">
																						{LangString(
																							"components.UserMenu.index.6fdc7dba21c6df7b6a1b55287f525d63",
																						)}
																					</p>
																					<button
																						className="hud-main-btn"
																						style={{ maxWidth: "12vw" }}
																						onClick={() => {
																							//отключить гугл
																							this.setState({
																								...this.state,
																								google: false,
																							});
																						}}
																					>
																						<p>
																							{LangString(
																								"components.UserMenu.index.866ffc507f268f001031c9a6c563bfe5",
																							)}
																						</p>
																					</button>
																				</div>
																			) : (
																				<div className="authenticator-v2 active">
																					<div className="topline">
																						<p>
																							{LangString(
																								"components.UserMenu.index.42296fa58bc02ff7e9a23111568a9fda",
																							)}
																						</p>
																					</div>
																					<div className="qr-wrap">
																						<img src={png["qr-code"]} alt="" />
																					</div>
																					<div className="input-wrap change-pincode input-tc input-labelin">
																						<p>
																							{LangString(
																								"components.UserMenu.index.70fceea322da934bc0d7dc151b35546d",
																							)}
																						</p>
																						<input
																							type="text"
																							placeholder="******"
																							onChange={(e) => {
																								this.setState({
																									...this.state,
																									googleInput: e.target.value,
																								});
																							}}
																						/>
																					</div>
																					<button
																						className="hud-main-btn"
																						onClick={() => {
																							//Sende einen Google-Code
																							this.setState({
																								...this.state,
																								google: true,
																							});
																						}}
																					>
																						<p>
																							{LangString(
																								"components.UserMenu.index.3707e8058891e16d8e31f95108fada27",
																							)}
																						</p>
																					</button>
																				</div>
																			)}
																		</>
																	) : null}
																	{this.state.page === "settings_voice" ? (
																		<>
																			<div className="tick-slider">
																				<div
																					id="tick-slider-header-1"
																					className="tick-slider-header"
																				>
																					<h5>
																						{LangString(
																							"components.UserMenu.index.41883b57da8e9e0ba2eb0dc48c8ae3ee",
																						)}
																					</h5>
																				</div>
																				{addSlider(
																					this.state.voiceData[0] / 1.5,
																					(e, val) =>
																						this.setState({
																							voiceData: [
																								(val as number) * 1.5,
																								this.state.voiceData[1],
																								this.state.voiceData[2],
																							],
																						}),
																				)}
																			</div>
																			<div className="tick-slider">
																				<div
																					id="tick-slider-header-1"
																					className="tick-slider-header"
																				>
																					<h5>
																						{LangString(
																							"components.UserMenu.index.d493f050c7e31d0470341fad960bb6c4",
																						)}
																					</h5>
																				</div>
																				{addSlider(
																					this.state.voiceData[1] / 1.5,
																					(e, val) =>
																						this.setState({
																							voiceData: [
																								this.state.voiceData[0],
																								(val as number) * 1.5,
																								this.state.voiceData[2],
																							],
																						}),
																				)}
																			</div>
																			<div className="tick-slider">
																				<div
																					id="tick-slider-header-1"
																					className="tick-slider-header"
																				>
																					<h5>
																						{LangString(
																							"components.UserMenu.index.a0a245b36aef2b08618486c99b9fbc18",
																						)}
																					</h5>
																				</div>
																				{addSlider(
																					this.state.voiceData[2] / 1.5,
																					(e, val) =>
																						this.setState({
																							voiceData: [
																								this.state.voiceData[0],
																								this.state.voiceData[1],
																								(val as number) * 1.5,
																							],
																						}),
																				)}
																			</div>

																			<div className="tick-slider">
																				<div
																					id="tick-slider-header-1"
																					className="tick-slider-header"
																				>
																					<h5>
																						{LangString(
																							"components.UserMenu.index.10f03bd351ee766f1c296ecb66370129",
																						)}
																					</h5>
																				</div>
																				{addSlider(
																					this.state.boomboxSound,
																					(e, val) =>
																						this.setState({
																							boomboxSound: val,
																						}),
																					0,
																					100,
																					1,
																				)}
																			</div>

																			<button
																				className="hud-main-btn"
																				style={{
																					marginLeft: "25%",
																					width: "50%",
																				}}
																				onClick={() => {
																					CustomEvent.triggerClient(
																						"saveVoiceSettings",
																						JSON.stringify(
																							this.state.voiceData,
																						),
																						this.state.boomboxSound,
																					);
																				}}
																			>
																				<p>
																					{LangString(
																						"components.UserMenu.index.4ba191e19b3ba2c82a8cc6e9fa061b3d",
																					)}
																				</p>
																			</button>
																		</>
																	) : null}
																	{this.state.page === "settings_promo" ? (
																		<>
																			<div
																				className="input-wrapper"
																				style={{ marginTop: "4vw" }}
																			>
																				<div className="topline">
																					<p>
																						{LangString(
																							"components.UserMenu.index.f235e23cc744e5284d6ae0d7c6b791ef",
																						)}
																					</p>
																				</div>
																				<div className="input-wrap input-labelin change-pincode">
																					<p>
																						{LangString(
																							"components.UserMenu.index.6fe6da5cc8157f304d3c7a3af9db8d86",
																						)}
																					</p>
																					<input
																						type="text"
																						placeholder=""
																						value={this.state.promo}
																						onChange={(e) => {
																							this.setState({
																								...this.state,
																								promo: e.target.value,
																							});
																						}}
																					/>
																				</div>
																				<button
																					className="hud-main-btn"
																					onClick={this.inputPromo}
																				>
																					<p>
																						{LangString(
																							"components.UserMenu.index.12a4e463571d47c8e1f05d399503f4d4",
																						)}
																					</p>
																				</button>
																			</div>
																		</>
																	) : null}
																	{this.state.page === "settings_alert" ? (
																		<>
																			<div className="voice-settings-item">
																				<div>
																					<p className="font16 fontw600">
																						{LangString(
																							"components.UserMenu.index.1f8ae939beda4326a52bd13268d6309f",
																						)}
																					</p>
																				</div>
																				<div>
																					<div className="slider-xanderwp-suda">
																						{addSlider(
																							this.state.lodDistPlayers,
																							(e, val) => {
																								this.setState({
																									lodDistPlayers: val,
																								});
																								CustomEvent.triggerClient(
																									"setLod:players",
																									val,
																								);
																							},
																							1,
																							400,
																							20,
																							" m",
																						)}
																					</div>
																				</div>
																			</div>
																			<div className="voice-settings-item">
																				<div>
																					<p className="font16 fontw600">
																						{LangString(
																							"components.UserMenu.index.fc6cde7e835bd9e5e7efe6bf21a76e3a",
																						)}
																					</p>
																				</div>
																				<div>
																					<div className="slider-xanderwp-suda">
																						{addSlider(
																							this.state.lodDistVehs,
																							(e, val) => {
																								this.setState({
																									lodDistVehs: val,
																								});
																								CustomEvent.triggerClient(
																									"setLod:vehs",
																									val,
																								);
																							},
																							1,
																							400,
																							20,
																							" m",
																						)}
																					</div>
																				</div>
																			</div>
																			{Object.keys(this.state.alertsData).map(
																				(key) => {
																					const value = (
																						this.state.alertsData as any
																					)[key];
																					return (
																						<div
																							key={`alert_settings_${key}`}
																							className="mm-switch-item"
																						>
																							<div className="switch-wrap">
																								<input
																									checked={!!value}
																									type="checkbox"
																									id={`alert_settings_label_${key}`}
																									onChange={() => {
																										let alertsData = this.state
																											.alertsData as any;
																										alertsData[key] =
																											!alertsData[key];
																										this.setState({
																											...this.state,
																											alertsData,
																										});
																										CustomEvent.triggerClient(
																											"saveAlertSettings",
																											JSON.stringify(
																												this.state.alertsData,
																											),
																										);
																									}}
																								/>
																								<label
																									htmlFor={`alert_settings_label_${key}`}
																								/>
																							</div>
																							<label
																								htmlFor={`alert_settings_label_${key}`}
																								className="label-p"
																							>
																								{(ALERTS_SETTINGS as any)[key]}
																							</label>
																						</div>
																					);
																				},
																			)}
																		</>
																	) : null}
																</div>
															)}
														</div>
													</div>
												</div>
											</>
										) : null}
										{this.state.page === "ticket" ? (
											CEF.admin ? (
												<AdminTickets />
											) : (
												<Tickets />
											)
										) : (
											<></>
										)}
										{this.state.page === "aim" ? (
											<>
												<div className="aim">
													<div className="aim__title">
														{LangString(
															"components.UserMenu.index.959cbb76c8715d4c453320c9a15cb02f",
														)}
													</div>

													<div className="aim-row">
														<div className="aim-row__title">
															{LangString(
																"components.UserMenu.index.822fea17c49854039badf833e7a94e0c",
															)}
														</div>

														<div className="aim-row-slider">
															<div className="aim-row-slider__title">
																<div>
																	{LangString(
																		"components.UserMenu.index.f4af81a50b5da30e187f353dc57165a3",
																	)}
																</div>
																<div>
																	30{" "}
																	<span>
																		{LangString(
																			"components.UserMenu.index.b95e011050b62fcbd9ebce02f35a02a5",
																		)}
																	</span>
																</div>
															</div>

															{addSliderAim(
																this.state.crosshairSettings.length,
																(e, val) => {
																	this.setState({
																		crosshairSettings: {
																			...this.state.crosshairSettings,
																			length: val,
																		},
																	});
																	CustomEvent.trigger(
																		"crosshair:setSettings",
																		this.state.crosshairSettings,
																	);
																	CustomEvent.trigger("crosshair:rerender");
																},
																1,
																30,
																1,
															)}
														</div>

														<div className="aim-row-slider">
															<div className="aim-row-slider__title">
																<div>
																	{LangString(
																		"components.UserMenu.index.0905fb74584e787890c2cea4e6bf340f",
																	)}
																</div>
																<div>
																	30{" "}
																	<span>
																		{LangString(
																			"components.UserMenu.index.e82adf2f406542670976fde53402e68e",
																		)}
																	</span>
																</div>
															</div>

															{addSliderAim(
																this.state.crosshairSettings.width,
																(e, val) => {
																	this.setState({
																		crosshairSettings: {
																			...this.state.crosshairSettings,
																			width: val,
																		},
																	});
																	CustomEvent.trigger(
																		"crosshair:setSettings",
																		this.state.crosshairSettings,
																	);
																	CustomEvent.trigger("crosshair:rerender");
																},
																1,
																30,
																1,
															)}
														</div>

														<div className="aim-row-slider">
															<div className="aim-row-slider__title">
																<div>
																	{LangString(
																		"components.UserMenu.index.b0d2582efdd0c66420bd387e0148d3f7",
																	)}
																</div>
																<div>
																	10{" "}
																	<span>
																		{LangString(
																			"components.UserMenu.index.bee7862ff1e5bee6d0d7a695df841913",
																		)}
																	</span>
																</div>
															</div>

															{addSliderAim(
																this.state.crosshairSettings.gap,
																(e, val) => {
																	this.setState({
																		crosshairSettings: {
																			...this.state.crosshairSettings,
																			gap: val,
																		},
																	});
																	CustomEvent.trigger(
																		"crosshair:setSettings",
																		this.state.crosshairSettings,
																	);
																	CustomEvent.trigger("crosshair:rerender");
																},
																1,
																10,
																1,
															)}
														</div>

														<div className="aim-row-slider">
															<div className="aim-row-slider__title">
																<div>
																	{LangString(
																		"components.UserMenu.index.d8af01a83697d76342c554fc0f204a06",
																	)}
																</div>
																<div>
																	100 <span>%</span>
																</div>
															</div>

															{addSliderAim(
																this.state.crosshairSettings.alpha,
																(e, val) => {
																	this.setState({
																		crosshairSettings: {
																			...this.state.crosshairSettings,
																			alpha: val,
																		},
																	});
																	CustomEvent.trigger(
																		"crosshair:setSettings",
																		this.state.crosshairSettings,
																	);
																	CustomEvent.trigger("crosshair:rerender");
																},
																0,
																1,
																0.1,
															)}
														</div>
													</div>

													<div className="aim-row">
														<div className="aim-row__title">
															{LangString(
																"components.UserMenu.index.a1ad09f213449a4cdf24064ebeaa8b52",
															)}
														</div>

														<div className="aim-row__name">
															{LangString(
																"components.UserMenu.index.43ba0c6ad5fc636ca9276b792855315a",
															)}
														</div>

														<ColorPickerWrapped
															color={this.state.crosshairSettings.color}
															onChange={(e: any) => {
																this.setState({
																	crosshairSettings: {
																		...this.state.crosshairSettings,
																		color: e.rgb,
																	},
																});
																CustomEvent.trigger(
																	"crosshair:setSettings",
																	this.state.crosshairSettings,
																);
																CustomEvent.trigger("crosshair:rerender");
															}}
															onChangeComplete={(e: any) => {}}
														/>

														<div className="aim-row__name">
															{LangString(
																"components.UserMenu.index.595c06a13baf2eec3ecb21e72115a334",
															)}
														</div>

														<ColorPickerWrapped
															color={this.state.crosshairSettings.aimColor}
															onChange={(e: any) => {
																this.setState({
																	crosshairSettings: {
																		...this.state.crosshairSettings,
																		aimColor: e.rgb,
																	},
																});
																CustomEvent.trigger(
																	"crosshair:setSettings",
																	this.state.crosshairSettings,
																);
															}}
															onChangeComplete={(e: any) => {}}
														/>

														<div className="aim-row__name">
															{LangString(
																"components.UserMenu.index.691490e8b67020c4b16685d81d0ed515",
															)}
														</div>

														<div className="aim-row-buttons">
															<div
																className={
																	this.state.crosshairSettings.enable
																		? "aim-active"
																		: ""
																}
																onClick={() => {
																	const s = this.state.crosshairSettings;
																	s.enable = true;
																	this.setState({
																		crosshairSettings: s,
																	});
																	CustomEvent.trigger(
																		"crosshair:setSettings",
																		this.state.crosshairSettings,
																	);
																	CustomEvent.trigger("crosshair:rerender");
																}}
															>
																{LangString(
																	"components.UserMenu.index.e1ee971587b49076105c4a6e2434b88e",
																)}
															</div>
															<div
																className={
																	!this.state.crosshairSettings.enable
																		? "aim-active"
																		: ""
																}
																onClick={() => {
																	const s = this.state.crosshairSettings;
																	s.enable = false;
																	this.setState({
																		crosshairSettings: s,
																	});
																	CustomEvent.trigger(
																		"crosshair:setSettings",
																		this.state.crosshairSettings,
																	);
																	//CustomEvent.trigger('crosshair:rerender')
																}}
															>
																{LangString(
																	"components.UserMenu.index.dd50870d8d562e225d32f347884e15d7",
																)}
															</div>
														</div>
													</div>

													<div className="aim-row">
														<div className="aim-row__title">
															{LangString(
																"components.UserMenu.index.1dbb29887a83c8b2c4956c517aeed9d8",
															)}
														</div>

														<div className="aim-row-preview">
															<img src={png["gamePreview"]} alt="" />
															<HudCrosshair store={this.props.CrosshairStore} />
														</div>

														<div className="aim-row-save">
															<div
																onClick={() => {
																	CustomEvent.triggerClient(
																		"crosshair:save",
																		JSON.stringify(
																			this.state.crosshairSettings,
																		),
																	);
																	CustomEvent.trigger(
																		"crosshair:setSettings",
																		this.state.crosshairSettings,
																	);
																	CustomEvent.trigger("crosshair:rerender");
																}}
															>
																{LangString(
																	"components.UserMenu.index.1d197a8eae55a898114293ee3f81a668",
																)}
															</div>
															<div onClick={() => this.setPage("settings")}>
																{LangString(
																	"components.UserMenu.index.815fa5415dfa6d7e99fa1c9b2302a969",
																)}
															</div>
														</div>
													</div>
												</div>
											</>
										) : null}
										{this.state.page === "statistic" ? <Statistic /> : null}
										{this.state.page === "donateStorage" ? (
											<DonateStorage />
										) : null}
									</div>
								</div>
							)}
						</div>
					</div>
				</div>
						
						<div className="panelMenu_conteiner_footer">
							<div className="panelMenu_conteiner_footer-close" onClick={() => {
								if (window.mp) {
									window.mp.trigger("client.gameMenu.close");
								}
							}}>
								<a>ESCAPE</a>
								<p>ВЫЙТИ</p>
							</div>
						</div>
					</div>
				</div>
			</>
		);
	}
}

const addSlider = (
	value: number,
	onChange: (e: any, val: any) => void,
	min = 0,
	max = 100,
	step = 1,
	addText = "%",
	zeroText = "OFF",
) => {
	let volumeStepsDraw = [{ value: 0, label: zeroText }];
	for (let id = max / 10; id <= max; id += max / 10)
		volumeStepsDraw.push({ value: id, label: id + addText });
	return (
		<div>
			<NewSliderStyles
				min={min}
				max={max}
				step={step}
				value={value}
				valueLabelDisplay="off"
				marks={volumeStepsDraw}
				getAriaValueText={(value: number) => {
					return `${value}${addText}`;
				}}
				onChange={(e, val) => {
					if (val == value) return;
					onChange(e, val);
				}}
			/>
		</div>
	);
};

const addSliderAim = (
	value: number,
	onChange: (e: any, val: any) => void,
	min = 0,
	max = 100,
	step = 1,
	addText = "",
	zeroText = "",
) => {
	let volumeStepsDraw = [{ value: 0, label: zeroText }];
	for (let id = max; id <= max; id += max)
		volumeStepsDraw.push({ value: id, label: id + addText });
	return (
		<div>
			<NewSliderAimStyles
				min={min}
				max={max}
				step={step}
				value={value}
				valueLabelDisplay="off"
				marks={volumeStepsDraw}
				getAriaValueText={(value: number) => {
					return `${value}${addText}`;
				}}
				onChange={(e, val) => {
					if (val == value) return;
					onChange(e, val);
				}}
			/>
		</div>
	);
};

const SliderStyles = createStyles({
	colorPrimary: {
		color: "#000000",
	},
	root: {
		marginTop: 5,
		color: "#C4C4C4",
		height: 16,
		"&$vertical": {
			width: 8,
		},
	},
	markLabel: {
		color: "#FFFFFFaa",
		fontSize: "0.7vw",
	},
	markLabelActive: {
		color: "#FFFFFFee",
	},
	thumb: {
		height: 8,
		width: 8,
		borderRadius: 4,
		backgroundColor: "#F04D26",
		marginTop: -3,
		"&:focus, &:hover, &$active": {
			boxShadow: "0px 0px 30px #F04D26",
		},
	},
	track: {
		backgroundColor: "#F04D26",
		boxShadow: "0px 0px 3px #F04D26",
	},
});

const SliderAimStyles = createStyles({
	colorPrimary: {
		color: "#000000",
	},
	root: {
		marginTop: "2vw",
		color: "#C4C4C4",
		height: "0.83vw",
		"&$vertical": {
			width: "0.41vw",
		},
	},
	markLabel: {
		color: "#FFFFFFaa",
		fontSize: "0.7vw",
		display: "flex",
	},
	markLabelActive: {
		color: "#FFFFFFee",
	},
	thumb: {
		height: "0.83vw",
		width: "0.2vw",
		left: 0,
		borderRadius: "0.2vw",
		backgroundColor: "#F04D26",
		marginTop: "-0.41vw",
		"&:focus, &:hover, &$active": {
			boxShadow: "0px 0px 30px #F04D26",
		},
	},
	track: {
		backgroundColor: "#F04D26",
		boxShadow: "0px 0px 3px #F04D26",
	},
});

const NewSliderStyles = withStyles(SliderStyles)(Slider);
const NewSliderAimStyles = withStyles(SliderAimStyles)(Slider);

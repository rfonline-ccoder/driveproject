import { LangString } from "../../modules/lang";
import React, { Component } from "react";
import "./style.less";

import closeIcon from "./assets/closeIcon.svg";

import ammunition from "./assets/matchList/ammunition.png";
import bigRevolver from "./assets/matchList/bigRevolver.png";
import bigRevolverBlur from "./assets/matchList/bigRevolverBlur.png";
import bigRifle from "./assets/matchList/bigRifle.png";
import clock from "./assets/matchList/clock.svg";
import deathmatch from "./assets/matchList/deathmatch.svg";
import fire from "./assets/matchList/fire.svg";
import gps from "./assets/matchList/gps.svg";
import gungame from "./assets/matchList/gungame.svg";
import player from "./assets/matchList/player.svg";
import randomgun from "./assets/matchList/randomgun.svg";
import revolver from "./assets/matchList/revolver.png";
import rifle from "./assets/matchList/rifle.png";

import info from "./assets/matchCreate/info.svg";
import arrow from "./assets/matchCreate/arrow.svg";

import acceptImage from "./assets/accept.svg";
import deleteImage from "./assets/delete.svg";
import backIcon from "./assets/backIcon.svg";
const imgPlaces = Object.fromEntries(
	Object.entries(
		import.meta.glob("./assets/places/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const imgLocations = Object.fromEntries(
	Object.entries(
		import.meta.glob("./assets/locations/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const iconsItems = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../../shared/icons/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);

const weapons_images = Object.fromEntries(
	Object.entries(
		import.meta.glob("./assets/weapons/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
import { CustomEvent } from "../../modules/custom.event";
import {
	IGunGameLobbySettings,
	IGunGameSession,
} from "../../../shared/gungame";
import { CEF } from "../../modules/CEF";
import { weapon_list } from "../../../shared/inventory";
import { systemUtil } from "../../../shared/system";

type sessionType = "deathmatch" | "gungame" | "teamfight";

export class GunGame extends Component<
	{},
	{
		component: "select" | "create" | "enterPass";
		sessions: IGunGameSession[];

		createType: sessionType;
		createLocation: number;
		createFreeEnter: boolean;
		refRoomName: React.RefObject<any>;
		refRoomPass: React.RefObject<any>;
		refRoomPrice: React.RefObject<any>;
		selectedSession: number;
		selectedSessionName: string;
		refPassInput: React.RefObject<any>;
		selectedGun: number;
		useArmour: boolean;
		rebornAfterDeath: boolean;
		refKillsForEnd: React.RefObject<any>;
	}
> {
	description: any = {
		deathmatch: LangString(
			"components.GunGame.GunGame.0c2b33ff100811d2e3991fcd0e0b470b",
		),
		gungame: LangString(
			"components.GunGame.GunGame.c7a9f01882579252c47a86e4b82c4bd7",
		),
		teamfight: LangString(
			"components.GunGame.GunGame.54fdff0b1beb5b57b0ee68145e0e8636",
		),
	};

	places: any = [
		{
			name: LangString(
				"components.GunGame.GunGame.72b5e2a2d3c0053b81bb7f07defa41ef",
			),
			imgPlace: imgPlaces["lager"],
			imgLocation: imgLocations["lager"],
		},
		{
			name: LangString(
				"components.GunGame.GunGame.d86f17a4de154fefa44d04d79a23632d",
			),
			imgPlace: imgPlaces["svalka"],
			imgLocation: imgLocations["svalka"],
		},
		{
			name: LangString(
				"components.GunGame.GunGame.f3ee9f88b902c4838c5cd2f52db92b47",
			),
			imgPlace: imgPlaces["baraki"],
			imgLocation: imgLocations["baraki"],
		},
		{
			name: LangString(
				"components.GunGame.GunGame.29d7f7a84369a4c6a22d728fba5b427d",
			),
			imgPlace: imgPlaces["fontan"],
			imgLocation: imgLocations["fontan"],
		},
	];

	DM_WEAPONS: {
		/** Модель оружия. {@link DUELS_WEAPON Пример} есть в файле <b>/duels.ts</b>*/
		weapon: string;
		/** Название оружия */
		name: string;
		img: string;
	}[] = [
		{
			weapon: "weapon_machinepistol",
			name: LangString(
				"components.GunGame.GunGame.a180418d9f2be50e80bc00fe796a70c8",
			),
			img: "item",
		},
		{
			weapon: "weapon_combatpdw",
			name: LangString(
				"components.GunGame.GunGame.3112bd01c9c5d9a908454a23f5a10c15",
			),
			img: "item",
		},
		{
			weapon: "weapon_smg",
			name: LangString(
				"components.GunGame.GunGame.c80e7c193cd39e793bebc6e91506b444",
			),
			img: "item",
		},
		{
			weapon: "weapon_musket",
			name: LangString(
				"components.GunGame.GunGame.c3cd64e3fd3dc06eaca1d13bd88f6b09",
			),
			img: "item",
		},
		{
			weapon: "weapon_dbshotgun",
			name: LangString(
				"components.GunGame.GunGame.c0ad26fbe8c4d49b67f298a32b122290",
			),
			img: "item",
		},
		{
			weapon: "weapon_heavyshotgun",
			name: LangString(
				"components.GunGame.GunGame.b743ab4d983dd15938a5b8fb2aed6ec6",
			),
			img: "item",
		},
		{
			weapon: "weapon_bullpuprifle_mk2",
			name: LangString(
				"components.GunGame.GunGame.6eb0575855aad46270de9869594e5252",
			),
			img: "item",
		},
		{
			weapon: "weapon_militaryrifle",
			name: LangString(
				"components.GunGame.GunGame.2905c782c330925eaea3b2b05cb9b4c7",
			),
			img: "item",
		},
		{
			weapon: "weapon_carbinerifle",
			name: LangString(
				"components.GunGame.GunGame.a056efe185b18ddf831a513c5baa476d",
			),
			img: "item",
		},
		{
			weapon: "weapon_assaultrifle_mk2",
			name: LangString(
				"components.GunGame.GunGame.2b34e3b2590bba6e3958f970a1bc07b4",
			),
			img: "item",
		},
		{
			weapon: "weapon_sniperrifle",
			name: LangString(
				"components.GunGame.GunGame.eeb4c7bc71804b8eab87bcc4b3e1119d",
			),
			img: "item",
		},
		{
			weapon: "weapon_mg",
			name: LangString(
				"components.GunGame.GunGame.8b84000a984992e3ed65e4a6531b008d",
			),
			img: "item",
		},
		{
			weapon: "weapon_combatmg_mk2",
			name: LangString(
				"components.GunGame.GunGame.0b11ec762e04676f2acc93345b0f1850",
			),
			img: "item",
		},
		{
			weapon: "weapon_pistol50",
			name: LangString(
				"components.GunGame.GunGame.1dadadbed43dc161240aced93c688d0d",
			),
			img: "item",
		},
		{
			weapon: "weapon_revolver",
			name: LangString(
				"components.GunGame.GunGame.a4bdfdf802a11a0e03f3b68f5078afe3",
			),
			img: "item",
		},
	];

	mapTypeToMode: Map<sessionType, number> = new Map<sessionType, number>([
		["deathmatch", 0],
		["gungame", 1],
		["teamfight", 3],
	]);

	constructor(props: any) {
		super(props);

		this.state = {
			component: "select",
			sessions: [
				{
					id: 228,
					name: LangString(
						"components.GunGame.GunGame.1af44239306c5b6a29702c3cdfe960c7",
					),
					type: "deathmatch",
					place: 0,
					btnType: "connect",
					online: 5,
					maxPlayers: 40,
					price: 22000,
					time: "04:20",
					password: false,
				},
			],
			createType: "deathmatch",
			createLocation: 0,
			createFreeEnter: false,
			refRoomName: React.createRef(),
			refRoomPass: React.createRef(),
			refRoomPrice: React.createRef(),
			selectedSession: null,
			selectedSessionName: "",
			refPassInput: React.createRef(),
			selectedGun: 0,
			useArmour: false,
			rebornAfterDeath: false,
			refKillsForEnd: React.createRef(),
		};

		CustomEvent.register("gg:init", (sessions: IGunGameSession[]) => {
			this.setState({
				...this.state,
				component: "select",
				sessions,
			});
		});
	}

	setComponent(component: any): void {
		this.setState({
			...this.state,
			component,
		});
	}

	close(): void {
		CEF.gui.setGui(null);
	}

	setUseArmour(toggle: boolean) {
		this.setState({ ...this.state, useArmour: toggle });
	}

	setRebornAfterDeath(toggle: boolean) {
		this.setState({ ...this.state, rebornAfterDeath: toggle });
	}

	sessionAction(key: number): void {
		const session = this.state.sessions.find((s) => s.id == key);
		if (session.password && session.btnType === "connect") {
			this.setState({
				...this.state,
				selectedSession: key,
				selectedSessionName: session.name,
				component: "enterPass",
			});
		} else if (session.btnType === "cancel") {
			CustomEvent.triggerServer("gg:leave");
		} else if (session.btnType === "create") {
			CustomEvent.triggerServer("gg:start");
		} else {
			CustomEvent.triggerServer("gg:join", key, "");
		}
	}

	changeCreateType(type: any): void {
		this.setState({ ...this.state, createType: type });
	}

	changeCreateLocation(toggle: boolean): void {
		if (toggle) {
			if (this.state.createLocation === this.places.length - 1) {
				this.setState({ ...this.state, createLocation: 0 });
			} else {
				this.setState({
					...this.state,
					createLocation: this.state.createLocation + 1,
				});
			}
		} else {
			if (this.state.createLocation === 0) {
				this.setState({
					...this.state,
					createLocation: this.places.length - 1,
				});
			} else {
				this.setState({
					...this.state,
					createLocation: this.state.createLocation - 1,
				});
			}
		}
	}

	changeCreateFreeEnter(): void {
		if (!this.state.createFreeEnter) this.state.refRoomPass.current.value = "";

		this.setState({
			...this.state,
			createFreeEnter: !this.state.createFreeEnter,
		});
	}

	createMatch(): void {
		const name = this.state.refRoomName.current.value,
			freeEnter = this.state.createFreeEnter,
			pass = this.state.refRoomPass.current.value,
			price = this.state.refRoomPrice.current.value,
			type = this.state.createType,
			location = this.state.createLocation,
			useArmour = this.state.useArmour,
			reborn = this.state.rebornAfterDeath;

		if (!name)
			return CEF.alert.setAlert(
				"error",
				LangString(
					"components.GunGame.GunGame.23fae16c43c8f6b0c3760c8320747e3c",
				),
			);
		if (type === "deathmatch") {
			const selectedGun = this.state.selectedGun;
		}

		const killsForEnd = this.state.refKillsForEnd.current.value;

		if (killsForEnd < 5 || killsForEnd > 100) {
			return CEF.alert.setAlert(
				"error",
				LangString(
					"components.GunGame.GunGame.5fb11cf9050adfbacffcc708263d5f6c",
				),
			);
		}

		if (price > 50000)
			return CEF.alert.setAlert(
				"error",
				LangString(
					"components.GunGame.GunGame.2df72d2b4affab48b8f7ba176b4ce8d4",
					systemUtil.numberFormat(50000),
				),
			);

		const settings: IGunGameLobbySettings = {
			map: location,
			bet: price,
			password: pass,
			mode: this.mapTypeToMode.get(type),
			armour: useArmour,
			kills: killsForEnd,
			weapon: this.state.selectedGun,
			regen: reborn,
			name: systemUtil.filterInput(name),
		};

		CustomEvent.triggerServer("gg:create", settings);
	}

	addSymbolToPassword(value: number): void {
		if (this.state.refPassInput.current.value.length >= 6) return;
		this.state.refPassInput.current.value += `${value}`;
	}

	deleteLastSymbol(): void {
		if (this.state.refPassInput.current.value.length === 0) return;

		this.state.refPassInput.current.value =
			this.state.refPassInput.current.value.substring(
				0,
				this.state.refPassInput.current.value.length - 1,
			);
	}

	afterEnterPassword(): void {
		const sessionId = this.state.selectedSession,
			password = this.state.refPassInput.current.value;

		CustomEvent.triggerServer("gg:join", sessionId, password.toString());
	}

	changePasswordInput(): void {
		if (this.state.refPassInput.current.value.length > 6)
			this.state.refPassInput.current.value =
				this.state.refPassInput.current.value.substring(0, 6);
		this.state.refPassInput.current.value =
			this.state.refPassInput.current.value.replaceAll(/[^0-9.]/g, "");
	}

	changeSelectedGun(toggle: boolean) {
		let state: number;

		if (toggle) {
			if (this.state.selectedGun === this.DM_WEAPONS.length - 1) {
				state = 0;
			} else {
				state = this.state.selectedGun + 1;
			}
		} else {
			if (this.state.selectedGun === 0) {
				state = this.DM_WEAPONS.length - 1;
			} else {
				state = this.state.selectedGun - 1;
			}
		}

		this.setState({ ...this.state, selectedGun: state });
	}

	render() {
		return (
			<>
				{this.state.component === "enterPass" && (
					<div className="gunGame-password">
						<div
							className="exit"
							onClick={() => {
								this.setState({ ...this.state, component: "select" });
								this.state.refPassInput.current.value = "";
							}}
						>
							<div className="exit__icon">
								<img src={backIcon} alt="#" />
							</div>
							<div className="exit__title">
								{LangString(
									"components.GunGame.GunGame.e7709464d4d6056418a4b607af7372bb",
								)}
							</div>
						</div>

						<img
							src={bigRevolver}
							className="gunGame-password__bigRevolver"
							alt=""
						/>
						<img
							src={bigRevolverBlur}
							className="gunGame-password__bigRevolverBlur"
							alt=""
						/>

						<div className="gunGame-password__title">
							{LangString(
								"components.GunGame.GunGame.860482dbc749e896a8e8a227902e152f",
							)}
							<div>{this.state.selectedSessionName}</div>
						</div>

						<div className={"gunGame-password-content"}>
							<div className="gunGame-password-content-row">
								<input
									spellCheck="false"
									type="password"
									ref={this.state.refPassInput}
									onChange={() => this.changePasswordInput()}
								/>
								<div className="gunGame-password-content-row__placeholder">
									{LangString(
										"components.GunGame.GunGame.d6487ee2231f341792f6d761f0d40494",
									)}
								</div>
							</div>

							<div className="gunGame-password-content-buttons">
								<div onClick={() => this.addSymbolToPassword(1)}>1</div>
								<div onClick={() => this.addSymbolToPassword(2)}>2</div>
								<div onClick={() => this.addSymbolToPassword(3)}>3</div>
								<div onClick={() => this.addSymbolToPassword(4)}>4</div>
								<div onClick={() => this.addSymbolToPassword(5)}>5</div>
								<div onClick={() => this.addSymbolToPassword(6)}>6</div>
								<div onClick={() => this.addSymbolToPassword(7)}>7</div>
								<div onClick={() => this.addSymbolToPassword(8)}>8</div>
								<div onClick={() => this.addSymbolToPassword(9)}>9</div>
								<div onClick={() => this.deleteLastSymbol()}>
									<img src={deleteImage} alt="" />
								</div>
								<div onClick={() => this.addSymbolToPassword(0)}>0</div>
								<div onClick={() => this.afterEnterPassword()}>
									<img src={acceptImage} alt="" />
								</div>
							</div>
						</div>
					</div>
				)}

				{(this.state.component === "select" ||
					this.state.component === "enterPass") && (
					<div className="gunGame-matchList">
						{this.state.component === "select" && (
							<div className="exit" onClick={() => this.close()}>
								<div className="exit__icon">
									<img src={closeIcon} alt="#" />
								</div>
								<div className="exit__title">
									{LangString(
										"components.GunGame.GunGame.523203eccaca2ba3a3857529068206a4",
									)}
								</div>
							</div>
						)}

						<div className="gunGame-matchList-body">
							<img
								src={bigRifle}
								className="gunGame-matchList-body__bigRifle"
								alt=""
							/>
							<img
								src={bigRevolver}
								className="gunGame-matchList-body__bigRevolver"
								alt=""
							/>
							<img
								src={bigRevolverBlur}
								className="gunGame-matchList-body__bigRevolverBlur"
								alt=""
							/>

							<div className="gunGame-matchList-body__shadow" />

							<div className="gunGame-matchList-body-head">
								<div className="gunGame-matchList-body-head__title">
									{LangString(
										"components.GunGame.GunGame.536173624f20ed46cdf575a23282f317",
									)}
									<span>
										{LangString(
											"components.GunGame.GunGame.43b9c5fa324ca80790ecb9f862c1f489",
										)}
									</span>
								</div>
								<div
									className="gunGame-matchList-body-head__button"
									onClick={() => this.setComponent("create")}
								>
									<img src={fire} alt="" />
									{LangString(
										"components.GunGame.GunGame.60fda112fea268c01f1b4608fa897c5e",
									)}
								</div>
							</div>

							<div className="gunGame-matchList-body-content">
								{this.state.sessions.map((el, key) => {
									return (
										<div
											className={`gunGame-matchList-body-content-block
                                        ${el.type === "deathmatch" ? "gunGame-mode-deathmatch" : ""}
                                        ${el.type === "gungame" ? "gunGame-mode-gungame" : ""}
                                        ${el.type === "teamfight" ? "gunGame-mode-randomgun" : 0}
                                    `}
											key={key}
										>
											<div className="gunGame-matchList-body-content-block-left">
												<img
													src={this.places[el.place].imgPlace}
													alt=""
													className="gunGame-matchList-body-content-block-left__map"
												/>
												<img
													src={revolver}
													alt=""
													className="gunGame-matchList-body-content-block-left__weapon gunGame-deathmatch"
												/>
												<img
													src={rifle}
													alt=""
													className="gunGame-matchList-body-content-block-left__weapon gunGame-gungame"
												/>
												<img
													src={ammunition}
													alt=""
													className="gunGame-matchList-body-content-block-left__weapon gunGame-randomgun"
												/>
											</div>

											<div className="gunGame-matchList-body-content-block-right">
												<div className="gunGame-matchList-body-content-block-right-row">
													<div className="gunGame-matchList-body-content-block-right-row__name">
														{el.name}
													</div>
												</div>

												<div className="gunGame-matchList-body-content-block-right-row">
													<div className="gunGame-matchList-body-content-block-right-row__mode">
														<img
															src={deathmatch}
															alt=""
															className="gunGame-deathmatch"
														/>
														<img
															src={gungame}
															alt=""
															className="gunGame-gungame"
														/>
														<img
															src={randomgun}
															alt=""
															className=" gunGame-randomgun"
														/>

														<p className="gunGame-deathmatch">
															{LangString(
																"components.GunGame.GunGame.efe15bbbb67bf1c4bb21424a40cc230f",
															)}
														</p>
														<p className="gunGame-gungame">
															{LangString(
																"components.GunGame.GunGame.55b70d95921dd969d85febe07c488e17",
															)}
														</p>
														<p className="gunGame-randomgun">
															{LangString(
																"components.GunGame.GunGame.d59a597d09f20947cc9003d322675b29",
															)}
														</p>

														<span className="gunGame-matchList-body-content-block-right-row__mode__help">
															{this.description[el.type]}
															<div />
														</span>
													</div>

													<div className="gunGame-matchList-body-content-block-right-row__location">
														<img src={gps} alt="" />
														{this.places[el.place].name}
													</div>
												</div>

												<div className="gunGame-matchList-body-content-block-right-row">
													<div className="gunGame-matchList-body-content-block-right-row-counter">
														<img src={player} alt="" />
														<div>
															{el.online} <span>/{el.maxPlayers}</span>
														</div>
													</div>

													<div className="gunGame-matchList-body-content-block-right-row-counter">
														<img src={clock} alt="" />
														<div>{el.time}</div>
													</div>
												</div>

												<div
													className={`gunGame-matchList-body-content-block-right-row
                                                ${el.btnType === "cancel" ? "gunGame-button__cancel" : ""}
                                                ${el.btnType === "create" ? "gunGame-button__create" : ""}
                                                ${el.btnType === "connect" ? "gunGame-button__connect" : ""}
                                            `}
												>
													<div
														className="gunGame-matchList-body-content-block-right-row__button"
														onClick={() => this.sessionAction(el.id)}
													>
														<img
															src={closeIcon}
															className="gunGame-button__connect gunGame-button__cancel"
															alt=""
														/>
														<img
															src={fire}
															className="gunGame-button__create"
															alt=""
														/>
														<div className="gunGame__cancel">
															{LangString(
																"components.GunGame.GunGame.2a4f45b9560b175da14a0ece8817c94b",
															)}
														</div>
														<div className="gunGame__connect">
															{LangString(
																"components.GunGame.GunGame.e23f7adb15120b21735290e811908cdc",
															)}
														</div>
														<div className="gunGame__create">
															{LangString(
																"components.GunGame.GunGame.b4ccb02e8ca7a4f756a322fe1a7609de",
															)}
														</div>
													</div>
													<div className="gunGame-matchList-body-content-block-right-row__price">
														<span className="gunGame__connect">
															{LangString(
																"components.GunGame.GunGame.e72d6b03e6ddd02a9eb2daff787f1721",
															)}
														</span>
														<span className="gunGame__create">
															{LangString(
																"components.GunGame.GunGame.ec265fedd36c66fc680a6c2d369ff2b2",
															)}
														</span>
														<div>
															$
															{`${el.price}`.replace(
																/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g,
																" ",
															)}
														</div>
													</div>
												</div>
											</div>
										</div>
									);
								})}
							</div>
						</div>
					</div>
				)}

				{this.state.component === "create" && (
					<div className="gunGame-matchCreate">
						<div className="exit" onClick={() => this.close()}>
							<div className="exit__icon">
								<img src={closeIcon} alt="#" />
							</div>
							<div className="exit__title">
								{LangString(
									"components.GunGame.GunGame.6817d9f2f3473dc920b370c73e00f035",
								)}
							</div>
						</div>

						<img
							src={bigRifle}
							className="gunGame-matchCreate__bigRifle"
							alt=""
						/>
						<img
							src={bigRevolver}
							className="gunGame-matchCreate__bigRevolver"
							alt=""
						/>
						<img
							src={bigRevolverBlur}
							className="gunGame-matchCreate__bigRevolverBlur"
							alt=""
						/>

						<div className="gunGame-matchCreate__title">
							{LangString(
								"components.GunGame.GunGame.5f71fd25917bd2ad8aa385f6e8a0217a",
							)}
							<div>
								{LangString(
									"components.GunGame.GunGame.df39730a3824beca6d9f0700beb95254",
								)}
							</div>
						</div>

						<div
							className={`gunGame-matchCreate-content
                    ${this.state.createType === "deathmatch" ? "gunGame-matchCreate-deathmatch" : ""}
                    ${this.state.createType === "gungame" ? "gunGame-matchCreate-gungame" : ""}
                    ${this.state.createType === "teamfight" ? "gunGame-matchCreate-randomgun" : ""}
                `}
						>
							<div className="gunGame-matchCreate-content-row">
								<div
									className={`gunGame-matchCreate-content-row-modeButton ${this.state.createType === "deathmatch" ? "gunGame-matchCreate-modeButton-active" : ""}`}
									onClick={() => this.changeCreateType("deathmatch")}
								>
									<img src={deathmatch} alt="" />
									{LangString(
										"components.GunGame.GunGame.7304a89f2581323336fdffe8ffce1796",
									)}
								</div>
								<div
									className={`gunGame-matchCreate-content-row-modeButton ${this.state.createType === "gungame" ? "gunGame-matchCreate-modeButton-active" : ""}`}
									onClick={() => this.changeCreateType("gungame")}
								>
									<img src={gungame} alt="" />
									{LangString(
										"components.GunGame.GunGame.3a52c673b1fdf91c4ac161e7314f0b76",
									)}
								</div>
								<div
									className={`gunGame-matchCreate-content-row-modeButton ${this.state.createType === "teamfight" ? "gunGame-matchCreate-modeButton-active" : ""}`}
									onClick={() => this.changeCreateType("teamfight")}
								>
									<img src={randomgun} alt="" />
									{LangString(
										"components.GunGame.GunGame.0293776ac3bf7dba12cdcb204710473a",
									)}
								</div>
							</div>

							<div className="gunGame-matchCreate-content-row">
								<div className="gunGame-matchCreate-content-row__information">
									<img src={info} alt="" />
									<p>{this.description[this.state.createType]}</p>
								</div>
							</div>

							<div className="gunGame-matchCreate-content-row">
								<div className="gunGame-matchCreate-content-row-textLocation">
									<div />
									<p>
										{LangString(
											"components.GunGame.GunGame.180c2b1c581445b5e2caa258d40e923f",
										)}
									</p>
									<div />
								</div>
							</div>

							<div className="gunGame-matchCreate-content-row">
								<div className="gunGame-matchCreate-content-row-location">
									<img
										src={this.places[this.state.createLocation].imgLocation}
										className="gunGame-matchCreate-content-row-location__map"
										alt=""
									/>
									<div onClick={() => this.changeCreateLocation(false)}>
										<img src={arrow} alt="" />
									</div>
									<p>{this.places[this.state.createLocation].name}</p>
									<div onClick={() => this.changeCreateLocation(true)}>
										<img src={arrow} alt="" />
									</div>
								</div>
							</div>

							<div className="gunGame-matchCreate-content-row">
								<input
									ref={this.state.refRoomName}
									spellCheck="false"
									type="text"
									defaultValue={LangString(
										"components.GunGame.GunGame.c8b9a24f3bbd2fa797380ca9f1902ef4",
										CEF.user.name,
									)}
								/>
								<div className="gunGame-matchCreate-content-row__placeholder">
									{LangString(
										"components.GunGame.GunGame.b31a64512c717bb493cc8733d505aeba",
									)}
								</div>
							</div>

							<div
								className={`gunGame-matchCreate-content-row ${this.state.createFreeEnter ? "gunGame-matchCreate-active" : ""}`}
							>
								<div
									className="gunGame-matchCreate-content-row__checkbox"
									onClick={() => this.changeCreateFreeEnter()}
								>
									<div />
									<span>
										{LangString(
											"components.GunGame.GunGame.912c8fc18fe4e4ed8e563d36bfc80666",
										)}
									</span>
								</div>
							</div>

							<div
								className={`gunGame-matchCreate-content-row ${this.state.createFreeEnter ? "gunGame-matchCreate-deActive" : ""}`}
							>
								<input
									ref={this.state.refRoomPass}
									spellCheck="false"
									type="password"
								/>
								<div className="gunGame-matchCreate-content-row__placeholder">
									{LangString(
										"components.GunGame.GunGame.47c10db3fced3d771fab7b88a3134863",
									)}
								</div>
							</div>

							<div className="gunGame-matchCreate-content-row">
								<input
									ref={this.state.refRoomPrice}
									spellCheck="false"
									type="text"
									defaultValue={0}
								/>
								<div className="gunGame-matchCreate-content-row__placeholder">
									{LangString(
										"components.GunGame.GunGame.90f0ac36673261e3ec0886977b40ac50",
									)}
								</div>
							</div>

							<div className="gunGame-matchCreate-content-row">
								<div className="gunGame-matchCreate-content-row__information">
									<img src={info} alt="" />
									<p>
										{LangString(
											"components.GunGame.GunGame.615fdffba236124317372c50267c3e06",
										)}
									</p>
								</div>
							</div>
						</div>

						<div
							className={`gunGame-matchCreate-content
                    ${this.state.createType === "deathmatch" ? "gunGame-matchCreate-deathmatch" : ""}
                    ${this.state.createType === "gungame" ? "gunGame-matchCreate-gungame" : ""}
                    ${this.state.createType === "teamfight" ? "gunGame-matchCreate-randomgun" : ""}
                `}
						>
							<div className="gunGame-matchCreate-content-row2">
								<div className="gunGame-matchCreate-content-row2__title">
									{LangString(
										"components.GunGame.GunGame.e9e2ea205b3f13e47a1051b6e6f54527",
									)}{" "}
									<span>
										{LangString(
											"components.GunGame.GunGame.e17368335dcb9a10a250a2d7182921d2",
										)}
									</span>
								</div>
								<div className="gunGame-matchCreate-content-row2-block">
									<input
										type="number"
										ref={this.state.refKillsForEnd}
										defaultValue={5}
									/>
								</div>
							</div>

							<div className="gunGame-matchCreate-content-row2">
								<div className="gunGame-matchCreate-content-row2__title">
									{LangString(
										"components.GunGame.GunGame.5e7d3a3c5c4d2acb3e0c409d5f24f13a",
									)}
								</div>
								<div className="gunGame-matchCreate-content-row2-block">
									<div
										onClick={() => this.setUseArmour(true)}
										className={`gunGame-matchCreate-content-row2-block__button ${this.state.useArmour ? "gunGame-matchCreate-content-row2__active" : null}`}
									>
										{LangString(
											"components.GunGame.GunGame.de29caae8b49aea06431ab04802c7616",
										)}
									</div>
									<div
										onClick={() => this.setUseArmour(false)}
										className={`gunGame-matchCreate-content-row2-block__button ${this.state.useArmour ? null : "gunGame-matchCreate-content-row2__active"}`}
									>
										{LangString(
											"components.GunGame.GunGame.55480c9f84d2055a96b00402440c1253",
										)}
									</div>
								</div>
							</div>

							<div className="gunGame-matchCreate-content-row2">
								<div className="gunGame-matchCreate-content-row2__title">
									{LangString(
										"components.GunGame.GunGame.ce3d3eba76548fde641a709cb93c9704",
									)}
								</div>
								<div className="gunGame-matchCreate-content-row2-block">
									<div
										onClick={() => this.setRebornAfterDeath(true)}
										className={`gunGame-matchCreate-content-row2-block__button ${this.state.rebornAfterDeath ? "gunGame-matchCreate-content-row2__active" : null}`}
									>
										{LangString(
											"components.GunGame.GunGame.93bf382fdbe6ec9a077774e4da8de30b",
										)}
									</div>
									<div
										onClick={() => this.setRebornAfterDeath(false)}
										className={`gunGame-matchCreate-content-row2-block__button ${this.state.rebornAfterDeath ? null : "gunGame-matchCreate-content-row2__active"}`}
									>
										{LangString(
											"components.GunGame.GunGame.02fa8614575540a929ef2200bc5bb158",
										)}
									</div>
								</div>
							</div>

							{this.state.createType === "deathmatch" && (
								<div className="gunGame-matchCreate-content-row2">
									<div className="gunGame-matchCreate-content-row2__title">
										{LangString(
											"components.GunGame.GunGame.727644cb833332a08ec211ca6286a5ac",
										)}{" "}
										<br />
										{LangString(
											"components.GunGame.GunGame.e70f0164b3f2bd17614f51317ee40067",
										)}
									</div>
									<div className="gunGame-matchCreate-content-row2-block gunGame-matchCreate-content-row2-block_big">
										<div
											className="gunGame-matchCreate-content-row2-block__arrowLeft"
											onClick={() => this.changeSelectedGun(false)}
										>
											<img src={arrow} alt="" />
										</div>

										<div className="gunGame-matchCreate-content-row2-block__item">
											<img
												src={
													iconsItems[
														`Item_${weapon_list.find((w) => w.hash == this.DM_WEAPONS[this.state.selectedGun].weapon).weapon}`
													]
												}
												alt=""
											/>
										</div>

										<div
											className="gunGame-matchCreate-content-row2-block__arrowRight"
											onClick={() => this.changeSelectedGun(true)}
										>
											<img src={arrow} alt="" />
										</div>
									</div>
								</div>
							)}

							<div className="gunGame-matchCreate-content-row">
								<div
									className="gunGame-matchCreate-content-row__startButton"
									onClick={() => this.createMatch()}
								>
									{LangString(
										"components.GunGame.GunGame.41ecd61b43605b1c2fd1d50212134e30",
									)}
								</div>
							</div>
						</div>
					</div>
				)}
			</>
		);
	}
}

import { LangString } from "../../modules/lang";
import React, { Component } from "react";
import { CustomEvent } from "../../modules/custom.event";
import "./style.less";
import { CEF } from "../../modules/CEF";
import { CustomEventHandler } from "../../../shared/custom.event";
import { system } from "../../modules/system";
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("./images/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
const gif = Object.fromEntries(
	Object.entries(import.meta.glob("./images/*.gif", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.gif$/)[1];
			return [name, value.default];
		},
	),
);
import close from "../HudBlock/images/svg/close.svg";
import { SocketSync } from "../SocketSync";
import {
	MUSIC_GUI_SONG_TYPE,
	MUSIC_GUI_TASKS,
	MusicGuiData,
} from "../../../shared/musicPlayer";
import { createStyles, withStyles } from "@material-ui/core/styles";
import Slider from "@material-ui/core/Slider";

export const genRandArray = (len: number) => {
	let q: { id: string; name: string; duration: number }[] = [];
	for (let z = 0; z < len; z++) {
		const z = system.randomStr(7);
		q.push({ id: z, name: z, duration: system.getRandomInt(120, 250) });
	}
	return q;
};

// Это пример компонента под реакт для быстрого создания уже рабочего экземпляра
export class Boombox extends Component<
	{},
	{
		/** Legt den Anzeigestatus fest. Nützlich, wenn Sie nicht nur die Komponente einschalten, sondern auch einige Daten vom Client oder Server empfangen müssen */
		show: boolean;
		id: string;
		right?: number;
		loading: boolean;
		url: string;
		playList: { id: string; name: string; duration: number }[];
		currentSong: {
			id: string;
			time: number;
		};
		volumeTimer: number;
		searchQuery: string;
		searchService: "youtube" | "vk" | "url";
		searchLoading: boolean;
		searchResults: any[];
	} & MusicGuiData
> {
	/** Dies ist unser Ereignis, über das die Schnittstelle Daten vom Client oder Server empfangen kann */
	private ev: CustomEventHandler;
	private clearUrlEv: CustomEventHandler;
	private searchResultsEv: CustomEventHandler;
	private searchErrorEv: CustomEventHandler;
	private int: any;
	constructor(props: any) {
		let qpl = genRandArray(15);
		super(props);
		this.state = {
			volumeTimer: 0,
			volume: 100,
			public: false,
			paused: false,
			repeate: false,
			rand: false,
			url: "",
			loading: false,
			/** Der Standardwert ist CEF.test. true wird sein, wenn wir im Browser sind und die Schnittstelle testen.*/
			show: CEF.test,
			id: CEF.test ? "123223" : "0",
			currentSong: CEF.test
				? {
						id: system.randomArrayElement(qpl).id,
						time: 10,
					}
				: null,
			playList: CEF.test ? qpl : [],
			playListLast: CEF.test ? genRandArray(55) : [],
			playListMy: CEF.test ? genRandArray(55) : [],
			searchQuery: "",
			searchService: "youtube",
			searchLoading: false,
			searchResults: [],
		};
		// Falls erforderlich, können Sie ein Ereignis deklarieren, um Daten vom Client oder Server zu empfangen.
		this.ev = CustomEvent.register("boombox:init", (data: MusicGuiData) => {
			this.loadData(data);
		});

		// Событие для очистки поля URL после добавления трека
		this.clearUrlEv = CustomEvent.register("boombox:clearUrl", (id: string) => {
			if (this.state.id === id) {
				this.setState({ url: "", loading: false });
			}
		});

		this.searchResultsEv = CustomEvent.register(
			"boombox:searchResults",
			(tracks: any[]) => {
				this.setState({
					searchLoading: false,
					searchResults: tracks || [],
				});
				if (!tracks || !tracks.length) {
					CEF.alert.setAlert("info", LangString("boombox.no_results_found"));
				}
			},
		);

		this.searchErrorEv = CustomEvent.register(
			"boombox:searchError",
			(message: string) => {
				this.setState({ searchLoading: false });
				if (message) {
					CEF.alert.setAlert("error", message);
				}
			},
		);

		this.int = setInterval(() => {
			if (this.state.volumeTimer > 0) {
				if (this.state.volumeTimer === 100)
					this.sendTask("volume", this.state.volume);
				this.setState({ volumeTimer: this.state.volumeTimer - 100 });
			}
			if (!this.currentSongData) return;
			if (this.state.paused) return;
			this.setState({
				currentSong: {
					...this.state.currentSong,
					time: Math.min(
						this.currentSongData.duration,
						this.state.currentSong.time + 0.1,
					),
				},
			});
		}, 100);
	}

	setVolume(val: number) {
		this.setState({ volume: val, volumeTimer: 600 });
	}

	loadData(e: MusicGuiData) {
		this.setState({
			show: true,
			...e,
		});
	}

	componentWillUnmount() {
		// Удаляем ивент при выгрузке компонента, при новом вызове этого компонента ивент будет создан повторно
		if (this.ev) this.ev.destroy();
		if (this.clearUrlEv) this.clearUrlEv.destroy();
		if (this.searchResultsEv) this.searchResultsEv.destroy();
		if (this.searchErrorEv) this.searchErrorEv.destroy();
		if (this.int) clearInterval(this.int);
	}

	get currentInputSongType(): MUSIC_GUI_SONG_TYPE {
		if (!this.state.url) return null;
		
		const url = this.state.url.toLowerCase();
		
		// YouTube
		if (url.includes("youtube") || url.includes("youtu.be")) {
			return "youtube";
		}
		
		// Spotify
		if (url.includes("spotify")) {
			return "spotify";
		}
		
		// Яндекс.Музыка
		if (url.includes("music.yandex")) {
			return "yandex";
		}
		
		// VK Music
		if (url.includes("vk.com") && url.includes("audio")) {
			return "vk";
		}
		
		// SoundCloud
		if (url.includes("soundcloud")) {
			return "soundcloud";
		}
		
		// Радио России
		if (url.includes("radio.ru") || url.includes("101.ru") || url.includes("nashe.ru")) {
			return "radio";
		}
		
		// Прямые ссылки на аудио файлы
		if (url.match(/\.(mp3|wav|ogg|m4a|aac|flac)(\?|$)/)) {
			return "direct";
		}
		
		// Player ID (W123456)
		if (url.indexOf("w") === 0) {
			let q = String(this.state.url);
			let id = parseInt(q.substr(1));
			if (id && !isNaN(id) && id > 0 && id < 9999999999) return "player";
		}
		
		return null;
	}

	get currentSongData() {
		if (!this.state.currentSong) return null;
		return this.state.playList.find((q) => q.id === this.state.currentSong.id);
	}

	private sendSearch() {
		if (!this.state.searchQuery || !this.state.searchQuery.trim()) return;
		if (this.state.searchLoading) return;

		this.setState({ searchLoading: true, searchResults: [] });
		CustomEvent.triggerServer(
			"boombox:search",
			this.state.searchService,
			this.state.searchQuery.trim(),
		);
	}

	private addFromSearch(item: any) {
		if (!item) return;
		const service = item.serviceType || this.state.searchService;
		if (!service || !item.id) return;
		CustomEvent.triggerServer(
			"boombox:addFromService",
			this.state.id,
			service,
			item.id,
		);
	}

	sendTask(task: MUSIC_GUI_TASKS, ...args: any[]) {
		CustomEvent.triggerServer("boombox:task", this.state.id, task, ...args);
	}

	render() {
		// Пока мы не получили данные через ивент (либо мы не тестируем интерфейс через браузер) мы не будем отображать интерфейс
		if (!this.state.show) return <></>;
		// Тут уже идёт return самого интерфейса (с примером некоторых данных об игроке, которые уже хранятся в интерфейсах без необходимости их дополнительного получения через ивенты)
		return (
			<section className="boombox-section">
				<SocketSync
					path={`boombox_${this.state.id}`}
					data={(e) => {
						if (!e) return CEF.gui.setGui(null);
						this.loadData(JSON.parse(e));
					}}
				>
					<button
						className="all-close"
						onClick={(e) => {
							CEF.gui.setGui(null);
						}}
					>
						<div>
							<img src={close} alt="" />
						</div>
						<p>
							{LangString(
								"components.Boombox.index.6b35b6115822cc8e70c2b20a16c9e2c2",
							)}
						</p>
					</button>
					<div className="boombox-wrapper">
						<button
							className="boombox-take"
							onClick={(e) => {
								e.preventDefault();
								CEF.gui.setGui(null);
								CustomEvent.triggerServer("boombox:take", this.state.id);
							}}
						>
							<p>
								{LangString(
									"components.Boombox.index.66abe0368e735b9f0ff84a671b302327",
								)}
							</p>
						</button>
						<div className="boom-topline">
							<div className="boom-input">
								<i 
									className="boom-faq"
									onClick={(e) => {
										e.preventDefault();
										CEF.alert.setAlert(
											"info",
											LangString("boombox.help.title") + "\n\n" +
											LangString("boombox.help.youtube") + "\n" +
											LangString("boombox.help.spotify") + "\n" +
											LangString("boombox.help.yandex") + "\n" +
											LangString("boombox.help.vk") + "\n" +
											LangString("boombox.help.soundcloud") + "\n" +
											LangString("boombox.help.radio") + "\n" +
											LangString("boombox.help.direct") + "\n" +
											LangString("boombox.help.player") + "\n\n" +
											LangString("boombox.help.footer")
										);
									}}
									style={{ cursor: "pointer" }}
									                    title={LangString("boombox.tooltip.help")}
								>
									<img src={svg["question"]} alt="" />
								</i>

								<div className="boom-music-icons">
									<i
										className={`${this.currentInputSongType == "spotify" ? (this.state.loading ? "disabled" : "") : "hide"}`}
									>
										<img src={svg["spotify"]} alt="" />
									</i>
									<i
										className={`${this.currentInputSongType == "youtube" ? (this.state.loading ? "disabled" : "") : "hide"}`}
									>
										<img src={svg["youtube"]} alt="" />
									</i>
									<i
										className={`${this.currentInputSongType == "yandex" ? (this.state.loading ? "disabled" : "") : "hide"}`}
										                        title={LangString("boombox.tooltip.yandexMusic")}
									>
										🎵
									</i>
									<i
										className={`${this.currentInputSongType == "vk" ? (this.state.loading ? "disabled" : "") : "hide"}`}
										title="VK Music"
									>
										🎶
									</i>
									<i
										className={`${this.currentInputSongType == "soundcloud" ? (this.state.loading ? "disabled" : "") : "hide"}`}
										title="SoundCloud"
									>
										☁️
									</i>
									<i
										className={`${this.currentInputSongType == "radio" ? (this.state.loading ? "disabled" : "") : "hide"}`}
										                        title={LangString("boombox.tooltip.radio")}
									>
										📻
									</i>
									<i
										className={`${this.currentInputSongType == "direct" ? (this.state.loading ? "disabled" : "") : "hide"}`}
										                        title={LangString("boombox.tooltip.directLink")}
									>
										🔗
									</i>
									<i
										className={`${this.currentInputSongType == "player" ? (this.state.loading ? "disabled" : "") : "hide"}`}
										                        title={LangString("boombox.tooltip.playerId")}
									>
										🎯
									</i>
									<i className={`${!this.state.loading ? "disabled" : ""}`}>
										<img src={gif["load"]} alt="" />
									</i>
								</div>

								{this.state.loading ? (
									<>
										<input
											type="text"
											disabled
											value={LangString(
												"components.Boombox.index.f0caf7be26459af661cdf8372a0f0c12",
											)}
										/>
									</>
								) : (
									<>
										<input
											type="text"
											placeholder={LangString(
												"components.Boombox.index.9baa3263c1c4e6f0ee308c7268d5b9cd",
											)}
											value={this.state.url}
											onChange={(e) => {
												e.preventDefault();
												this.setState({ url: e.currentTarget.value });
											}}
										/>
									</>
								)}
							</div>
							<button
								disabled={this.state.loading || !this.currentInputSongType}
								onClick={(e) => {
									e.preventDefault();
									if (this.state.loading) return;
									if (!this.currentInputSongType) return;
									if (
										this.currentInputSongType === "player" &&
										this.state.url.substr(1) === this.state.id.toString()
									)
										return CEF.alert.setAlert(
											"error",
											LangString(
												"components.Boombox.index.2194a5f49f3e0733f254e3f511dde80c",
											),
										);
									
									// Проверяем, не добавлен ли уже этот трек
									const existingTrack = this.state.playList.find(
										(track: any) =>
											track.url &&
											track.url.toLowerCase() === this.state.url.toLowerCase(),
									);
									
									if (existingTrack) {
										return CEF.alert.setAlert(
											"warning",
											LangString("boombox.error.trackExists"),
										);
									}
									
									this.setState({ loading: true });
									// Новый путь: используем общий task "load" через boombox:task
									this.sendTask(
										"load",
										this.currentInputSongType,
										this.state.url,
									);
									
									// Устанавливаем таймаут для сброса loading состояния
									setTimeout(() => {
										if (this.state.loading) {
											this.setState({ loading: false });
											                CEF.alert.setAlert("error", LangString("boombox.error.loadingFailed"));
										}
									}, 5000);
								}}
								className={this.state.loading ? "loading" : ""}
							>
								{!this.state.loading ? <img src={svg["add"]} alt="" /> : ""}
								<p>
									{!this.state.loading
										? LangString(
												"components.Boombox.index.42a3d5fde3faa39ceba4d9abc4085b77",
											)
										: LangString(
												"components.Boombox.index.4adeea2dadb1db997415038f6b57d19c",
											)}
								</p>
							</button>
						</div>
						<div className="boom-playlist">
							<div className="boom-playlist-shadow"></div>
							{/* <div className="boom-playlist-clear disabled">
                        <img src={svg["musical_notes"]} alt=""/>
                        <p>Füge Lieder zu deiner Wiedergabeliste hinzu,<br />um sie zu reproduzieren</p>
                    </div> */}
							<div className="boom-playlist-list-wrapper">
								<div className="boom-playlist-id">
									<div>
										<p>
											{LangString(
												"components.Boombox.index.62d5bcae1ae182ffef5e667257c4c2bf",
											)}
										</p>
										<p className="bp-id">
											<strong>W{this.state.id}</strong>
										</p>
									</div>
									<button
										onClick={(e) => {
											e.preventDefault();
											CEF.alert.setAlert(
												"info",
												LangString(
													"components.Boombox.index.bf9bbbd0721249dfdea687a1a4fa0e21",
												),
											);
											CEF.copy(`W${this.state.id}`);
										}}
									>
										<img src={svg["copy"]} alt="" />
									</button>
								</div>
								<div className="boom-playlist-list">
									{this.state.playList.map((item, itemid) => (
										<div
											className={`bp-item-wrap ${this.state.currentSong && this.state.currentSong.id === item.id ? "play-item" : ""}`}
											key={`playlist_play_${itemid}`}
										>
											<div
												className="bp-item"
												onContextMenu={(e) => {
													e.preventDefault();
													this.setState({ right: itemid });
												}}
												onClick={(e) => {
													e.preventDefault();
													this.setState({ right: null });
													// Для существующего трека используем task "play" по его id
													this.sendTask("play", item.id);
												}}
											>
												<div>
													<p className="bp-item-name">{item.name}</p>
													<p className="bp-item-time">
														{system.secondsToString(item.duration)}
													</p>
												</div>
												<div className="bp-item-manage">
													<div
														className={`bp-delete ${this.state.right !== itemid ? "disabled" : ""}`}
														onClick={(e) => {
															e.preventDefault();
															this.setState({ right: null });
															
															// Подтверждение удаления
															if (confirm(`Удалить трек "${item.name}" из плейлиста?`)) {
																this.sendTask("delete", item.id);
																
																// Локальное обновление для мгновенной реакции
																const newPlayList = this.state.playList.filter(track => track.id !== item.id);
																this.setState({ playList: newPlayList });
																
																// Если удаляем текущий трек
																if (this.state.currentSong && this.state.currentSong.id === item.id) {
																	this.setState({ 
																		currentSong: null,
																		paused: true 
																	});
																}
															}
														}}
													>
														<button title={LangString("boombox.button.deleteTrack")}>
														<img src={svg["trash"]} alt="" />
													</button>
													</div>
													<div
														className={`bp-position ${this.state.right === itemid ? "disabled" : ""}`}
													>
														<button
															disabled={itemid == 0}
															onClick={(e) => {
																e.preventDefault();
																this.sendTask("moveUp", item.id);
																
																// Локальное обновление для мгновенной реакции
																if (itemid > 0) {
																	const newPlayList = [...this.state.playList];
																	[newPlayList[itemid], newPlayList[itemid - 1]] = 
																	[newPlayList[itemid - 1], newPlayList[itemid]];
																	this.setState({ playList: newPlayList });
																}
															}}
															title={LangString("boombox.button.moveUp")}
														>
															<img src={svg["up"]} alt="" />
														</button>
														<button
																disabled={
																	itemid >= this.state.playList.length - 1
																}
															onClick={(e) => {
																e.preventDefault();
																this.sendTask("moveDown", item.id);
																
																// Локальное обновление для мгновенной реакции
																if (itemid < this.state.playList.length - 1) {
																	const newPlayList = [...this.state.playList];
																	[newPlayList[itemid], newPlayList[itemid + 1]] = 
																	[newPlayList[itemid + 1], newPlayList[itemid]];
																	this.setState({ playList: newPlayList });
																}
															}}
														title={LangString("boombox.button.moveDown")}
														>
															<img src={svg["down"]} alt="" />
														</button>
													</div>
												</div>
											</div>
										</div>
									))}
								</div>
							</div>
						</div>
						<div className="boom-content">
							<div className="boom-search">
								<p className="boom-mini-title">
									{LangString("boombox.search.title")}
								</p>
								<div className="boom-search-controls">
									<select
										value={this.state.searchService}
										onChange={(e) => {
											this.setState({ searchService: e.target.value as any });
										}}
									>
										<option value="youtube">
											{LangString("boombox.service.youtube")}
										</option>
										<option value="vk">
											{LangString("boombox.service.vk")}
										</option>
										<option value="url">
											{LangString("boombox.service.url")}
										</option>
									</select>
									<input
										type="text"
										placeholder={LangString("boombox.search.placeholder")}
										value={this.state.searchQuery}
										onChange={(e) =>
											this.setState({ searchQuery: e.currentTarget.value })
										}
									/>
									<button
										onClick={(e) => {
											e.preventDefault();
											this.sendSearch();
										}}
										disabled={
											this.state.searchLoading ||
											!this.state.searchQuery.trim()
										}
									>
										{this.state.searchLoading
												? LangString("boombox.search.loading")
												: LangString("boombox.search.button")}
									</button>
								</div>
								<div className="boom-main-list">
									{this.state.searchResults.map((item, id) => {
										return (
											<div
												className="bp-item mini"
												key={`search_${id}`}
											>
												<div>
													<p className="bp-item-name">
														{item.title || item.name}
													</p>
													<p className="bp-item-time">
														{system.secondsToString(item.duration || 0)}
													</p>
												</div>
												<div className="bp-item-buttons">
													<button
														className="bp-add"
														onClick={(e) => {
															e.preventDefault();
															this.addFromSearch(item);
														}}
													>
														<img src={svg["add"]} alt="" />
													</button>
												</div>
											</div>
										);
									})}
								</div>
							</div>
							<div className="boom-main-list-wrapper">
								<p className="boom-mini-title">
									{LangString(
										"components.Boombox.index.69928db1b928a44304044b3b628f6c63",
									)}
								</p>
								{/* Admins können so viele haben, wie sie wollen (es gibt eine Schriftrolle) */}
								<div className="boom-main-list">
									{this.state.playListLast.map((item, id) => {
										return (
											<div className="bp-item mini" key={`playlist_last_${id}`}>
												<div>
													<p className="bp-item-name">{item.name}</p>
													<p className="bp-item-time">
														{system.secondsToString(item.duration)}
													</p>
												</div>
												<div className="bp-item-buttons">
													<button
														className="bp-add"
														onClick={(e) => {
															e.preventDefault();
															this.sendTask("load", item.id);

															const newPlaylist = [
																...this.state.playList,
																item,
															];
															this.setState({
																playlist: newPlaylist,
															});
														}}
													>
														<img src={svg["add"]} alt="" />
													</button>
													{CEF.admin ? (
														<button
															className="red"
															onClick={(e) => {
																e.preventDefault();
																this.sendTask("block", item.id);
															}}
														>
															<img src={svg["trash"]} alt="" />
														</button>
													) : (
														<></>
													)}
												</div>
											</div>
										);
									})}
								</div>
							</div>
							<div className="boom-main-list-wrapper add-composition-list">
								<p className="boom-mini-title">
									{LangString(
										"components.Boombox.index.b50d73dbc649b30f6dabe0f3fe2ec599",
									)}
								</p>
								{/* Admins können so viele haben, wie sie wollen (es gibt eine Schriftrolle) */}
								<div className="boom-main-list">
									{this.state.playListMy.map((item, id) => {
										return (
											<div
												className="bp-item mini"
												key={`playlist_lastmy_${id}`}
											>
												<div>
													<p className="bp-item-name">{item.name}</p>
													<p className="bp-item-time">
														{system.secondsToString(item.duration)}
													</p>
												</div>
												<div className="bp-item-buttons">
													<button
														className="bp-add"
														onClick={(e) => {
															e.preventDefault();
															this.sendTask("load", item.id);

															const newPlaylist = [
																...this.state.playList,
																item,
															];
															this.setState({
																playlist: newPlaylist,
															});
														}}
													>
														<img src={svg["add"]} alt="" />
													</button>
													{CEF.admin ? (
														<button
															className="red"
															onClick={(e) => {
																e.preventDefault();
																this.sendTask("block", item.id);
															}}
														>
															<img src={svg["trash"]} alt="" />
														</button>
													) : (
														<></>
													)}
												</div>
											</div>
										);
									})}
								</div>
							</div>
						</div>
						<div className="boom-botline">
							<div className="centered"></div>
							{this.currentSongData ? (
								<div 
									className="composition-progress"
									onClick={(e) => {
										e.preventDefault();
										if (!this.currentSongData) return;
										
										const rect = e.currentTarget.getBoundingClientRect();
										const clickX = e.clientX - rect.left;
										const progressWidth = rect.width;
										const clickPercent = clickX / progressWidth;
										const newTime = clickPercent * this.currentSongData.duration;
										
										// Обновляем локальное состояние
										this.setState({
											currentSong: {
												...this.state.currentSong,
												time: Math.max(0, Math.min(this.currentSongData.duration, newTime))
											}
										});
										
										// Отправляем команду на сервер для синхронизации
										this.sendTask("seek", newTime);
									}}
									style={{ cursor: "pointer" }}
									                title={LangString("boombox.button.seekHint")}
								>
									<i
										style={{
											width: `${Math.min(100, (this.state.currentSong.time / this.currentSongData.duration) * 100)}%`,
										}}
									/>
								</div>
							) : (
								<></>
							)}

							{this.state.currentSong && this.currentSongData ? (
								<div className="bbp-comp-name">
									<p>{this.currentSongData.name}</p>
									<p className="bbp-comp-time">
										{system.secondsToString(this.state.currentSong.time)} /{" "}
										{system.secondsToString(this.currentSongData.duration)}
									</p>
								</div>
							) : (
								<></>
							)}

							<div className="bbp-management">
								<button
									onClick={(e) => {
										e.preventDefault();
										this.sendTask("shuffle");
									}}
									className={`bbp-button ${!this.state.rand ? "off" : ""}`}
									                title={`${LangString("boombox.state.randomOrder")}: ${this.state.rand ? LangString("boombox.state.shuffleOn") : LangString("boombox.state.shuffleOff")}`}
								>
									<img src={svg["shuffle"]} alt="" />
								</button>
								<button
									onClick={(e) => {
										e.preventDefault();
										this.sendTask("prev");
									}}
									className="bbp-button"
								>
									<img src={svg["previous_track"]} alt="" />
								</button>
								<button
									className="bbp-button bbp-play"
									onClick={(e) => {
										e.preventDefault();
										if (!this.currentSongData) return;
										this.sendTask("paused");
									}}
								>
									<img
										src={
											svg[
												this.state.paused || !this.currentSongData
													? "play"
													: "pause"
											]
										}
										alt=""
									/>
								</button>
								<button
									onClick={(e) => {
										e.preventDefault();
										this.sendTask("next");
									}}
									className="bbp-button"
								>
									<img src={svg["next_track"]} alt="" />
								</button>
								<button
									onClick={(e) => {
										e.preventDefault();
										this.sendTask("repeate");
									}}
									className={`bbp-button ${!this.state.repeate ? "off" : ""}`}
									                title={`${LangString("boombox.state.repeat")}: ${this.state.repeate ? LangString("boombox.state.shuffleOn") : LangString("boombox.state.shuffleOff")}`}
								>
									<img src={svg["cycle_arrows"]} alt="" />
								</button>
								<button
									onClick={(e) => {
										e.preventDefault();
										this.sendTask("private");
									}}
									className={`bbp-button ${this.state.public ? "off" : ""}`}
									                title={`${LangString("boombox.state.mode")}: ${this.state.public ? LangString("boombox.state.public") : LangString("boombox.state.private")}`}
								>
									<img src={svg["locked"]} alt="" />
								</button>
								<div className="volume">
									{addSlider(
										this.state.volume,
										(e, val) => {
											this.setVolume(val);
										},
										0,
										100,
										1,
									)}
									<img src={svg["sound"]} alt="" />
								</div>
							</div>
						</div>
					</div>
				</SocketSync>
			</section>
		);
	}
}

// <div className="volume-size">
//                                     <i></i>
//                                 </div>

const addSlider = (
	value: number,
	onChange: (e: any, val: any) => void,
	min = 0,
	max = 100,
	step = 1,
	addText = "%",
	zeroText = "OFF",
) => {
	return (
		<NewSliderStyles
			className={"volume-size"}
			min={min}
			max={max}
			step={step}
			value={value}
			valueLabelDisplay="off"
			onChange={(e, val) => {
				if (val == value) return;
				onChange(e, val);
			}}
		/>
	);
};

const SliderStyles = createStyles({
	colorPrimary: {
		color: "#000000",
	},
	rail: {
		color: "#151a1d",
	},
	root: {
		// marginTop: 5,
		color: "#C4C4C4",
		height: 26,
		padding: 0,
	},
	markLabel: {
		color: "#FFFFFFaa",
		fontSize: "0.7vw",
	},
	markLabelActive: {
		color: "#FFFFFFee",
	},
	thumb: {
		height: "0.625vw",
		width: "0.625vw",
		borderRadius: "20px",
		backgroundColor: "#f04d26",
		marginTop: -3,
		"&:focus, &:hover, &:active": {
			boxShadow: "0px 0px 30px #F04D26",
		},
	},
	track: {
		height: "0.3125vw",
		backgroundColor: "#FFFFFF",
		boxShadow: "0px 0px 3px #FFFFFF",
	},
});
const NewSliderStyles = withStyles(SliderStyles)(Slider);

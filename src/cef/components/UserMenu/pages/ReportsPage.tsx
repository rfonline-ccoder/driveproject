import React, { Component } from "react";
import "./ReportsPage.less";

interface ReportsPageProps {
	playerData: any;
	reportData: any;
}

interface ReportsPageState {
	currentPage: string;
	currentReport: number | null;
	input: string;
}

interface ReportsPageRefs {
	chat: HTMLDivElement | null;
}

export class ReportsPage extends Component<ReportsPageProps, ReportsPageState> {
	private chatRef: React.RefObject<HTMLDivElement>;

	constructor(props: ReportsPageProps) {
		super(props);
		this.state = {
			currentPage: "report",
			currentReport: null,
			input: "",
		};
		this.chatRef = React.createRef<HTMLDivElement>();
	}

	componentDidMount() {
		if (window.mp) {
			window.mp.events.add(
				"server::playerPanel:reports:currentReport",
				({ id }: { id: number }) => {
					this.setState({ currentReport: id });
				},
			);

			// Обработка обновления сообщений в текущем репорте
			window.mp.events.add(
				"server::playerPanel:reports:message",
				(data: { reportId: number; message: any }) => {
					if (this.state.currentReport === data.reportId) {
						// Автоскролл при получении нового сообщения
						setTimeout(() => {
							if (this.chatRef.current) {
								this.chatRef.current.scrollTop = this.chatRef.current.scrollHeight;
							}
						}, 100);
					}
				},
			);
		}
		document.addEventListener("keydown", this.handleKeyDown);
	}

	componentDidUpdate(prevProps: ReportsPageProps) {
		// Автоскролл при изменении сообщений
		if (prevProps.reportData?.reports !== this.props.reportData?.reports) {
			setTimeout(() => {
				if (this.chatRef.current) {
					this.chatRef.current.scrollTop = this.chatRef.current.scrollHeight;
				}
			}, 100);
		}
	}

	componentWillUnmount() {
		document.removeEventListener("keydown", this.handleKeyDown);
	}

	handleKeyDown = (e: KeyboardEvent) => {
		if (this.state.currentReport !== null && e.keyCode === 13) {
			this.sendMessage();
		}
	};

	selectPage = (page: string) => {
		this.setState({ currentPage: page, currentReport: null });
	};

	selectReport = (id: number) => {
		if (this.state.currentReport === id) return;
		this.setState({ currentReport: id }, () => {
			// Автоскролл после выбора репорта
			setTimeout(() => {
				if (this.chatRef.current) {
					this.chatRef.current.scrollTop = this.chatRef.current.scrollHeight;
				}
			}, 100);
		});
	};

	sendMessage = () => {
		const { input, currentReport } = this.state;
		if (!input.trim() || currentReport === null) return;

		if (window.mp) {
			window.mp.trigger(
				"server.reports.send",
				currentReport,
				input,
			);
		}

		this.setState({ input: "" });
		
		// Автоскролл после отправки сообщения
		setTimeout(() => {
			if (this.chatRef.current) {
				this.chatRef.current.scrollTop = this.chatRef.current.scrollHeight;
			}
		}, 100);
	};

	createReport = () => {
		const { playerData } = this.props;
		if (window.mp) {
			window.mp.trigger("cef::playerPanel:report:create", playerData?.uuid);
		}
	};

	adminAction = (actionId: number) => {
		const { currentReport } = this.state;
		if (currentReport === null) return;

		const actions = [
			"teleport",
			"follow",
			"teleportToMe",
			"close",
			"help",
		];

		if (window.mp) {
			if (actionId === 4) {
				// Помощь другого администратора - отправка уведомления в админский чат
				window.mp.trigger(
					"server.reports.actionButton",
					currentReport,
					actions[actionId],
				);
			} else {
				window.mp.trigger(
					"server.reports.actionButton",
					currentReport,
					actions[actionId],
				);
			}
		}
	};

	getFilterReports = () => {
		const { reportData } = this.props;
		const { currentPage } = this.state;
		return (reportData?.reports || []).filter(
			(item: any) => item.type === currentPage,
		);
	};

	getCurrentReport = () => {
		const { reportData } = this.props;
		const { currentReport } = this.state;
		return (reportData?.reports || []).find(
			(item: any) => item.uuid === currentReport,
		);
	};

	getCountTypeReports = () => {
		const { reportData } = this.props;
		const counts = { moderation: 0, report: 0 };
		(reportData?.reports || []).forEach((item: any) => {
			if (item.type === "moderation") counts.moderation++;
			else if (item.type === "report") counts.report++;
		});
		return counts;
	};

	getLastMessage = (messages: any[]) => {
		const filtered = messages.filter((x) => x.AuthorUuid !== -1);
		return filtered[filtered.length - 1];
	};

	isAuthor = (reportAuthor: number, message: any) => {
		const { reportData } = this.props;
		return reportData?.isAdmin
			? message.AuthorUuid !== reportAuthor
			: message.AuthorUuid === reportAuthor;
	};

	render() {
		const { reportData } = this.props;
		const { currentPage, currentReport, input } = this.state;
		const isAdmin = reportData?.isAdmin || false;
		const filteredReports = this.getFilterReports();
		const currentReportData = this.getCurrentReport();
		const counts = this.getCountTypeReports();

		const pagesList = isAdmin
			? [
					{ route: "report", name: "Обращения" },
					{ route: "moderation", name: "Модерация" },
					{ route: "statistic", name: "Статистика" },
				]
			: [];

		return (
			<div className="panelMenu_conteiner_content-report">
				<div
					className={`panelMenu_conteiner_content-report__conteiner leftBlock ${
						currentPage === "statistic" ? "leftBlock-statistic" : ""
					}`}
				>
					{isAdmin && (
						<div
							className={`panelMenu_conteiner_content-report__conteiner-pages ${
								currentPage === "statistic" ? "container-pages-small" : ""
							}`}
						>
							{pagesList.map((item, index) => (
								<div
									key={index}
									className={`panelMenu_conteiner_content-report__conteiner-pages__item ${
										currentPage === item.route ? "active" : ""
									}`}
									onClick={() => this.selectPage(item.route)}
								>
									<span>{item.name}</span>
									<p>{item.name}</p>
									{item.route !== "statistic" && (
										<a className="panelMenu_conteiner_content-report__conteiner-pages__item-total">
											{counts[item.route as keyof typeof counts]}
										</a>
									)}
								</div>
							))}
						</div>
					)}

					{!isAdmin && (
						<div className="panelMenu_conteiner_content-report__conteiner-add">
							<span className="panelMenu_conteiner_content-report__conteiner-add-title">
								Список обращений
							</span>
							<div
								className="panelMenu_conteiner_content-report__conteiner-add-box"
								onClick={this.createReport}
							>
								<svg
									width="18"
									height="18"
									viewBox="0 0 18 18"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										d="M9 0L10.5 6H15L11.25 9.75L12.75 15.75L9 12L5.25 15.75L6.75 9.75L3 6H7.5L9 0Z"
										fill="white"
									/>
								</svg>
							</div>
						</div>
					)}

					{currentPage !== "statistic" && (
						<div className="panelMenu_conteiner_content-report__conteiner-reportList">
							{filteredReports.map((item: any, index: number) => {
								const lastMessage = this.getLastMessage(
									item.ChatMessages || [],
								);
								return (
									<div
										key={index}
										className={`panelMenu_conteiner_content-report__conteiner-reportList__item ${
											item.uuid === currentReport
												? "panelMenu_conteiner_content-report__conteiner-reportList__item-active"
												: ""
										}`}
										onClick={() => this.selectReport(item.uuid)}
									>
										<div className="panelMenu_conteiner_content-report__conteiner-reportList__item-header">
											<div className="panelMenu_conteiner_content-report__conteiner-reportList__item-header__data">
												<span>
													<b>№</b> {item.uuid}
												</span>
												<span>
													<b>Игрок</b> {item.Author?.name} #{item.Author?.uuid}{" "}
													<a></a>
												</span>
											</div>
											<div className="panelMenu_conteiner_content-report__conteiner-reportList__item-header__time">
												{item.date} {item.time}
											</div>
										</div>
										<div className="panelMenu_conteiner_content-report__conteiner-reportList__item-text">
											{item.type === "report" && lastMessage && (
												<span>{lastMessage.Text}</span>
											)}
											{item.type === "moderation" &&
												item.subType === "advertisement" && (
													<div className="panelMenu_conteiner_content-report__conteiner-reportList__item-text-advertisement">
														<span className="panelMenu_conteiner_content-report__conteiner-reportList__item-text-advertisement-title">
															Объявление
														</span>
														{item.text}
													</div>
												)}
											{item.type === "moderation" &&
												item.subType === "changeLogo" && (
													<div className="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo">
														<div className="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-logos">
															<img
																className="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-logos-logo panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-logos-old"
																src={item.oldLogo}
																alt=""
															/>
															<img
																className="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-logos-logo panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-logos-new"
																src={item.newLogo}
																alt=""
															/>
														</div>
														<div className="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-text">
															<span className="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-text-title">
																Заявка на смену логотипа
															</span>
															<span className="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-text-description">
																{item.text}
															</span>
														</div>
													</div>
												)}
										</div>
									</div>
								);
							})}
						</div>
					)}

					{currentPage === "statistic" && (
						<div className="panelMenu_conteiner_content-report__conteiner-statistic">
							<div className="panelMenu_conteiner_content-report__conteiner-statistic-list">
								{(reportData?.stats?.list || []).map((item: any, index: number) => (
									<div
										key={index}
										className="panelMenu_conteiner_content-report__conteiner-statistic-list-box"
									>
										<span className="panelMenu_conteiner_content-report__conteiner-statistic-list-box-title">
											{item.title}
										</span>
										<span className="panelMenu_conteiner_content-report__conteiner-statistic-list-box-description">
											{item.description}
										</span>
									</div>
								))}
							</div>
						</div>
					)}
				</div>

				{currentReportData && currentPage !== "statistic" ? (
					<div className="panelMenu_conteiner_content-report__conteiner rightBlock">
						<div className="panelMenu_conteiner_content-report__conteiner-current">
							<div className="header">
								<img
									className="header-avatar"
									src={currentReportData.Author?.avatar}
									alt=""
								/>
								<div className="header-text">
									<div className="header-text-name">
										{currentReportData.Author?.name}
									</div>
									<div className="header-text-description">
										<div className="header-text-description-box">
											<span>ID: {currentReportData.Author?.uuid}</span>
										</div>
									</div>
								</div>
							</div>

							{currentReportData.type === "report" && (
								<>
									<div className="chat" ref={this.chatRef}>
										{(currentReportData.ChatMessages || []).map(
											(message: any, index: number) => {
												const isSystem = message.AuthorUuid === -1;
												const isAdminMsg = message.IsAdmin;
												const isYourMsg = this.isAuthor(
													currentReportData.Author?.uuid,
													message,
												);

												if (isSystem) {
													return (
														<div
															key={index}
															className="chat-box chat-box-system"
														>
															<div className="chat-box-system-header">
																<div className="chat-box-system-header-line"></div>
																<div className="chat-box-system-header-text">
																	{message.Text}
																</div>
																<div className="chat-box-system-header-line"></div>
															</div>
															<div className="chat-box-system-date">
																{message.Date}
															</div>
														</div>
													);
												}

												return (
													<div
														key={index}
														className={`chat-box chat-box-default ${
															isAdminMsg ? "chat-box-admin" : ""
														} ${isYourMsg ? "chat-box-your" : ""}`}
													>
														<div className="chat-box-avatar">
															<img
																className="chat-box-avatar-img"
																src={message.Avatar || currentReportData.Author?.avatar}
																alt=""
															/>
														</div>
														<div className="chat-box-text">
															<div className="chat-box-text-message">
																{message.Text}
															</div>
															<div className="chat-box-text-date">
																{message.Date}
															</div>
														</div>
													</div>
												);
											},
										)}
									</div>

									{isAdmin && (
										<div className="admin-action">
											{[
												"Телепортироваться",
												"Следить",
												"Телепортировать к себе",
												"Закрыть обращение",
												"Помощь другого администратора",
											].map((action, index) => {
												if (
													index === 3 &&
													currentReportData.IsClosed
												)
													return null;
												return (
													<div
														key={index}
														className="admin-action-box"
														onClick={() => this.adminAction(index)}
													>
														{action}
													</div>
												);
											})}
										</div>
									)}

									<div className="send">
										<input
											className="send-input"
											type="text"
											value={input}
											onChange={(e) =>
												this.setState({ input: e.target.value })
											}
											placeholder="Введите сообщение..."
										/>
										<div className="send-action" onClick={this.sendMessage}>
											<svg
												width="18"
												height="18"
												viewBox="0 0 18 18"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
											>
												<path
													d="M0 0L18 9L0 18L3 9L0 0Z"
													fill="white"
													fillOpacity="0.5"
												/>
											</svg>
										</div>
									</div>
								</>
							)}
						</div>
					</div>
				) : currentPage !== "statistic" ? (
					<div className="panelMenu_conteiner_content-report__conteiner-noselect">
						<svg width="12.5vh" height="13.7vh" viewBox="0 0 125 137" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path fillRule="evenodd" clipRule="evenodd"
								d="M25.5879 12.3995L83.7475 113.623H67.6667L39.25 135.036C32.8637 139.848 23.75 135.27 23.75 127.249V113.549C10.7446 112.555 0.5 101.638 0.5 88.3171V37.7052C0.5 24.3841 10.7446 13.467 23.75 12.473C24.3569 12.4267 24.9697 12.4019 25.5879 12.3995Z"
								fill="white" fillOpacity="0.5" />
							<path
								d="M26.85 2.80383C26.3364 1.90989 26.6412 0.766825 27.5308 0.250712C28.4204 -0.265401 29.558 0.0408834 30.0716 0.934817L36.7011 12.473L94.8185 113.623L97.9616 119.093C98.4752 119.987 98.1704 121.13 97.2808 121.647C96.3912 122.163 95.2536 121.856 94.74 120.962L26.85 2.80383Z"
								fill="white" fillOpacity="0.5" />
							<path
								d="M99.3125 113.623C112.571 113.623 123.437 103.33 124.427 90.2637C124.475 89.6212 124.5 88.972 124.5 88.3171V37.7052C124.5 23.7291 113.223 12.3993 99.3125 12.3993L36.7011 12.473L94.8185 113.623H99.3125Z"
								fill="white" fillOpacity="0.5" />
						</svg>
						<span>Для ответа на обращение, выберите любой элемент из левого списка</span>
					</div>
				) : null}
			</div>
		);
	}
}


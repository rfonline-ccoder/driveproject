import React, { Component } from "react";
import "./UserPage.less";

interface UserPageProps {
	playerData: any;
}

export class UserPage extends Component<UserPageProps> {
	render() {
		const { playerData } = this.props;
		
		return (
			<div className="panelMenu_conteiner_content-user">
				<div className="panelMenu_conteiner_content-user_data">
					<div className="panelMenu_conteiner_content-user_data_content">
						<div className="panelMenu_conteiner_content-user_data_content-text">
							<p>Персонаж</p>
							<span>{playerData?.Name || "Игрок"}</span>
						</div>
						<div className="panelMenu_conteiner_content-user_data_content-exp">
							<div className="panelMenu_conteiner_content-user_data_content-exp_line">
								<div
									className="panelMenu_conteiner_content-user_data_content-exp_line-progress"
									style={{
										width: `${((playerData?.exp || 0) / ((playerData?.lvl || 1) * 4)) * 100}%`,
									}}
								></div>
							</div>
							<div className="panelMenu_conteiner_content-user_data_content-exp_text">
								<a>{playerData?.lvl || 1} уровень</a>
								<p>
									{playerData?.exp || 0}{" "}
									<b>/ {(playerData?.lvl || 1) * 4} EXP</b>
								</p>
							</div>
						</div>
					</div>
				</div>
				<div className="panelMenu_conteiner_content-user_conteiner">
					<div className="panelMenu_conteiner_content-user_conteiner-header">
						<div className="panelMenu_conteiner_content-user_conteiner-header_isActions isActions-house">
							<div className="panelMenu_conteiner_content-user_conteiner-header_isActions-header">
								<div className="panelMenu_conteiner_content-user_conteiner-header_isActions-header_text">
									<a>Личный дом</a>
									<p>{playerData?.house?.name || "Нет"}</p>
								</div>
								{playerData?.house?.garage && (
									<div className="panelMenu_conteiner_content-user_conteiner-header_isActions-header_values">
										<svg
											width="1.6vh"
											height="1.7vh"
											viewBox="0 0 16 17"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M4.36366 12.1364H11.6364V13.5909H4.36366V12.1364ZM4.36366 9.22728H11.6364V10.6818H4.36366V9.22728Z"
												fill="white"
											/>
											<path
												d="M15.6368 4.80387L8.36413 0.597712C8.25345 0.533703 8.12785 0.5 8 0.5C7.87215 0.5 7.74655 0.533703 7.63588 0.597712L0.363156 4.80387C0.252736 4.86775 0.161056 4.95954 0.0973145 5.07004C0.0335735 5.18054 1.29317e-05 5.30586 0 5.43343V15.7727C0 16.1744 0.325688 16.5 0.727281 16.5H2.90909V8.49999C2.90909 8.09834 3.23478 7.77271 3.63637 7.77271H12.3637C12.7653 7.77271 13.0909 8.09834 13.0909 8.49999V16.5H15.2727C15.6744 16.5 16 16.1744 16 15.7727V5.43343C16 5.30586 15.9664 5.18053 15.9027 5.07003C15.839 4.95953 15.7473 4.86774 15.6368 4.80387Z"
												fill="white"
											/>
											<path
												d="M4.36366 15.0455V16.5H11.6364V15.0455H4.36366Z"
												fill="white"
											/>
										</svg>
										<p>{playerData.house.garage}</p>
									</div>
								)}
							</div>
							{playerData?.house?.street && (
								<div className="panelMenu_conteiner_content-user_conteiner-header_isActions-street">
									<div className="panelMenu_conteiner_content-user_conteiner-header_isActions-street_icon">
										<svg
											width="1.4vh"
											height="1.8vh"
											viewBox="0 0 14 18"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M7 0C5.21052 0.00238121 3.49501 0.714305 2.22966 1.97966C0.964305 3.24501 0.252381 4.96052 0.25 6.75C0.25 11.5959 6.53875 17.6653 6.80594 17.9212C6.85791 17.9718 6.92753 18 7 18C7.07247 18 7.14209 17.9718 7.19406 17.9212C7.46125 17.6653 13.75 11.5959 13.75 6.75C13.7476 4.96052 13.0357 3.24501 11.7703 1.97966C10.505 0.714305 8.78948 0.00238121 7 0ZM7 9.84375C6.38811 9.84375 5.78997 9.6623 5.2812 9.32236C4.77244 8.98241 4.37591 8.49924 4.14175 7.93393C3.90759 7.36862 3.84632 6.74657 3.9657 6.14644C4.08507 5.54631 4.37972 4.99506 4.81239 4.56239C5.24506 4.12972 5.79631 3.83507 6.39644 3.7157C6.99657 3.59632 7.61862 3.65759 8.18393 3.89175C8.74924 4.12591 9.23241 4.52244 9.57236 5.0312C9.9123 5.53997 10.0938 6.13811 10.0938 6.75C10.0932 7.57035 9.76711 8.35696 9.18704 8.93704C8.60696 9.51711 7.82035 9.84323 7 9.84375Z"
												fill="white"
											/>
										</svg>
									</div>
									<div className="panelMenu_conteiner_content-user_conteiner-header_isActions-street_text">
										<a>{playerData.house.district}</a>
										<p>{playerData.house.street}</p>
									</div>
								</div>
							)}
						</div>
						<div className="panelMenu_conteiner_content-user_conteiner-header_isActions isActions-business">
							<div className="panelMenu_conteiner_content-user_conteiner-header_isActions-header">
								<div className="panelMenu_conteiner_content-user_conteiner-header_isActions-header_text">
									<a>Бизнес</a>
									<p>{playerData?.biz?.name || "Нет"}</p>
								</div>
							</div>
							{playerData?.biz?.street && (
								<div className="panelMenu_conteiner_content-user_conteiner-header_isActions-street">
									<div className="panelMenu_conteiner_content-user_conteiner-header_isActions-street_icon">
										<svg
											width="1.4vh"
											height="1.8vh"
											viewBox="0 0 14 18"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M7 0C5.21052 0.00238121 3.49501 0.714305 2.22966 1.97966C0.964305 3.24501 0.252381 4.96052 0.25 6.75C0.25 11.5959 6.53875 17.6653 6.80594 17.9212C6.85791 17.9718 6.92753 18 7 18C7.07247 18 7.14209 17.9718 7.19406 17.9212C7.46125 17.6653 13.75 11.5959 13.75 6.75C13.7476 4.96052 13.0357 3.24501 11.7703 1.97966C10.505 0.714305 8.78948 0.00238121 7 0ZM7 9.84375C6.38811 9.84375 5.78997 9.6623 5.2812 9.32236C4.77244 8.98241 4.37591 8.49924 4.14175 7.93393C3.90759 7.36862 3.84632 6.74657 3.9657 6.14644C4.08507 5.54631 4.37972 4.99506 4.81239 4.56239C5.24506 4.12972 5.79631 3.83507 6.39644 3.7157C6.99657 3.59632 7.61862 3.65759 8.18393 3.89175C8.74924 4.12591 9.23241 4.52244 9.57236 5.0312C9.9123 5.53997 10.0938 6.13811 10.0938 6.75C10.0932 7.57035 9.76711 8.35696 9.18704 8.93704C8.60696 9.51711 7.82035 9.84323 7 9.84375Z"
												fill="white"
											/>
										</svg>
									</div>
									<div className="panelMenu_conteiner_content-user_conteiner-header_isActions-street_text">
										<a>{playerData.biz.district}</a>
										<p>{playerData.biz.street}</p>
									</div>
								</div>
							)}
						</div>
						<div className="panelMenu_conteiner_content-user_conteiner-header_row">
							<div className="panelMenu_conteiner_content-user_conteiner-header_row-block">
								<div className="panelMenu_conteiner_content-user_conteiner-header_row-block_header">
									<a>Фракция</a>
									<p>{playerData?.fraction?.name || "Нет"}</p>
								</div>
								<div className="panelMenu_conteiner_content-user_conteiner-header_row-block_context">
									<b>Ранг:</b> {playerData?.fraction?.rank || "—"}
								</div>
							</div>
							<div className="panelMenu_conteiner_content-user_conteiner-header_row-block">
								<div className="panelMenu_conteiner_content-user_conteiner-header_row-block_header">
									<a>Работа</a>
									<p>{playerData?.work?.name || "Нет"}</p>
								</div>
								<div className="panelMenu_conteiner_content-user_conteiner-header_row-block_context">
									<b>Уровень:</b> {playerData?.work?.lvl || 0}
								</div>
							</div>
						</div>
					</div>
					<div className="panelMenu_conteiner_content-user_conteiner-footer">
						<span className="panelMenu_conteiner_content-user_conteiner-footer-text">
							Лицензии
						</span>
						<div className="panelMenu_conteiner_content-user_conteiner-footer-list">
							{(playerData?.license || []).map((item: any, index: number) => (
								<div
									key={index}
									className={`panelMenu_conteiner_content-user_conteiner-footer-list-box panelMenu_conteiner_content-user_conteiner-footer-list-box-${item.img}`}
								>
									<span className="panelMenu_conteiner_content-user_conteiner-footer-list-box-text">
										{item.text}
									</span>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		);
	}
}


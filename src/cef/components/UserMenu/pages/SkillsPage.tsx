import React, { Component } from "react";
import "./SkillsPage.less";

interface SkillsPageProps {
	playerData: any;
}

interface SkillsPageState {
	contextData: {
		isActive: boolean;
		style: { left: number; top: number };
		title: string;
		description: string;
	};
}

export class SkillsPage extends Component<SkillsPageProps, SkillsPageState> {
	constructor(props: SkillsPageProps) {
		super(props);
		this.state = {
			contextData: {
				isActive: false,
				style: { left: 0, top: 0 },
				title: "",
				description: "",
			},
		};
	}

	moneyConvert = (x: number) => {
		return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
	};

	openInfoMenu = (e: React.MouseEvent, title: string, description: string) => {
		const screenWidth = window.innerWidth;
		const tooltipWidth = 400;

		let left = e.clientX - 20;
		let top = e.clientY - 1;

		if (left + tooltipWidth > screenWidth) {
			left = e.clientX - tooltipWidth;
		}

		this.setState({
			contextData: {
				isActive: true,
				style: { left, top },
				title,
				description,
			},
		});
	};

	closeInfoMenu = () => {
		this.setState({
			contextData: {
				...this.state.contextData,
				isActive: false,
			},
		});
	};

	get statsData() {
		const { playerData } = this.props;
		return [
			{
				title: "Возраст",
				value: playerData?.lvl || 1,
			},
			{
				title: "Количество друзей",
				value: "НА РАЗРАБОТКЕ",
			},
			{
				title: "Дата регистрации",
				value: playerData?.dateRegister || "—",
			},
			{
				title: "Аресты",
				value: playerData?.arrests || 0,
			},
			{
				title: "Блокировки",
				value: playerData?.blcks || 0,
			},
			{
				title: "Убийства / Смерти",
				value: `${playerData?.kills || 0} / ${playerData?.death || 0}`,
			},
			{
				title: "Варны",
				value: playerData?.warns || 0,
			},
			{
				title: "Всего заработал",
				value: `${this.moneyConvert(playerData?.allMoneyConvert || 0)} ₽`,
			},
		];
	}

	render() {
		const { playerData } = this.props;
		const { contextData } = this.state;
		const statsData = this.statsData;
		const skillsData = playerData?.skillsData || [];

		return (
			<div className="panelMenu_conteiner_content-skills">
				<div className="panelMenu_conteiner_content-skills_data">
					<span>Информация</span>
					<div className="panelMenu_conteiner_content-skills_data-list">
						{statsData.map((item, index) => (
							<div
								key={index}
								className="panelMenu_conteiner_content-skills_data-list_item"
							>
								<a>{item.title}</a>
								<p>{item.value}</p>
							</div>
						))}
					</div>
				</div>

				<div className="panelMenu_conteiner_content-skills_conteiner">
					{skillsData.map((item: any, index: number) => {
						const progressPercent =
							item.maxExp > 0 ? (item.currentExp / item.maxExp) * 100 : 0;

						return (
							<div
								key={index}
								className="panelMenu_conteiner_content-skills_conteiner-item"
							>
								<div className="panelMenu_conteiner_content-skills_conteiner-item_header">
									<p>{item.title}</p>
									<div
										style={{ zIndex: 1 }}
										className="panelMenu_conteiner_content-skills_conteiner-item_header-info"
										onMouseEnter={(e) =>
											this.openInfoMenu(e, item.title, item.description)
										}
										onMouseLeave={this.closeInfoMenu}
									>
										<svg
											width="1.6vh"
											height="1.6vh"
											viewBox="0 0 16 16"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												fillRule="evenodd"
												clipRule="evenodd"
												d="M16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM7.11111 12C7.11111 11.5091 7.50908 11.1111 8 11.1111C8.49092 11.1111 8.88889 11.5091 8.88889 12C8.88889 12.4909 8.49092 12.8889 8 12.8889C7.50908 12.8889 7.11111 12.4909 7.11111 12ZM5.55556 5.77778C5.55556 4.42775 6.64997 3.33333 8 3.33333C9.35003 3.33333 10.4444 4.42775 10.4444 5.77778C10.4444 6.67622 10.18 7.17693 9.51009 7.8743L9.23991 8.14916C8.78666 8.61755 8.66667 8.85439 8.66667 9.33333C8.66667 9.70152 8.36819 10 8 10C7.63181 10 7.33333 9.70152 7.33333 9.33333C7.33333 8.43489 7.59782 7.93419 8.26768 7.23681L8.53786 6.96195C8.99112 6.49356 9.11111 6.25673 9.11111 5.77778C9.11111 5.16413 8.61365 4.66667 8 4.66667C7.4247 4.66667 6.95153 5.10389 6.89463 5.66417L6.8828 5.86824C6.83866 6.19364 6.55973 6.44444 6.22222 6.44444C5.85403 6.44444 5.55556 6.14597 5.55556 5.77778Z"
												fill="white"
												fillOpacity="0.5"
											/>
										</svg>
									</div>
								</div>
								<div className="panelMenu_conteiner_content-skills_conteiner-item_data">
									<div className="panelMenu_conteiner_content-skills_conteiner-item_data-text">
										<a>{item.currentLvl || 0} уровень</a>
										<p>
											{item.currentExp || 0}{" "}
											<b>/ {item.maxExp || 1000} EXP</b>
										</p>
									</div>
									<div className="panelMenu_conteiner_content-skills_conteiner-item_data-line">
										<div
											className="panelMenu_conteiner_content-skills_conteiner-item_data-line_progress"
											style={{ width: `${progressPercent}%` }}
										></div>
									</div>
								</div>
							</div>
						);
					})}
				</div>

				{contextData.isActive && (
					<div
						className="panelMenu_conteiner_content-skills_infoMenu"
						style={{
							left: `${contextData.style.left}px`,
							top: `${contextData.style.top}px`,
						}}
					>
						<a>{contextData.title}</a>
						<p>
							{contextData.title} - {contextData.description}
						</p>
					</div>
				)}
			</div>
		);
	}
}


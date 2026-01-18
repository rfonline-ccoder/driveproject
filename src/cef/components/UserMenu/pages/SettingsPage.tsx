import React, { Component } from "react";
import "./SettingsPage.less";

interface SettingsPageProps {
	settingsData: any;
}

interface SettingsPageState {
	selectedSection: string;
}

export class SettingsPage extends Component<SettingsPageProps, SettingsPageState> {
	constructor(props: SettingsPageProps) {
		super(props);
		this.state = {
			selectedSection: "password",
		};
	}

	sections = [
		{ id: "password", name: "Изменить пароль" },
		{ id: "sounds", name: "Звуки" },
		{ id: "volume", name: "Громкость игрока" },
		{ id: "promocode", name: "Промокод" },
		{ id: "partnership", name: "Партнерство" },
		{ id: "view", name: "Вид" },
		{ id: "full", name: "Настройки" },
	];

	render() {
		const { selectedSection } = this.state;

		return (
			<div className="settings">
				<div className="settings-header">
					<div className="settings-header-title">Настройки</div>
				</div>
				<div className="settings-content">
					<div className="settings-content-sections">
						{this.sections.map((section) => (
							<div
								key={section.id}
								className={`settings-content-sections-item ${
									selectedSection === section.id ? "active" : ""
								}`}
								onClick={() => this.setState({ selectedSection: section.id })}
							>
								{section.name}
							</div>
						))}
					</div>
					<div className="settings-content-info">
						<div className="settings-content-info-text">
							Раздел "{this.sections.find((s) => s.id === selectedSection)?.name}" (в разработке)
						</div>
					</div>
				</div>
			</div>
		);
	}
}


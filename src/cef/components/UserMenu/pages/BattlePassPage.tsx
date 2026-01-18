import React, { Component } from "react";
import "./BattlePassPage.less";

interface BattlePassPageProps {
	playerData: any;
	battlePassData: any;
}

export class BattlePassPage extends Component<BattlePassPageProps> {
	render() {
		return (
			<div className="battlepass">
				<div className="battlepass-header">
					<div className="battlepass-header-title">Боевой пропуск</div>
					<div className="battlepass-header-actions">
						<button className="battlepass-header-actions-button">
							Начать бесплатно
						</button>
						<button className="battlepass-header-actions-button battlepass-header-actions-button-premium">
							Купить премиальный пропуск
						</button>
					</div>
				</div>
				<div className="battlepass-content">
					<div className="battlepass-content-info">
						<div className="battlepass-content-info-text">
							Боевой пропуск (в разработке)
						</div>
					</div>
				</div>
			</div>
		);
	}
}


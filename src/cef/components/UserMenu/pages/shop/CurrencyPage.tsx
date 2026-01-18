import React, { Component } from "react";
import "./CurrencyPage.less";

interface CurrencyPageProps {
	playerData: any;
}

interface CurrencyPageState {
	isModalOpen: boolean;
	exchangeAmount: number;
}

const EXCHANGE_RATE = 1000; // 1 донат = 1000 рублей

export class CurrencyPage extends Component<CurrencyPageProps, CurrencyPageState> {
	constructor(props: CurrencyPageProps) {
		super(props);
		this.state = {
			isModalOpen: false,
			exchangeAmount: 1,
		};
	}

	openModal = () => {
		this.setState({ isModalOpen: true, exchangeAmount: 1 });
	};

	closeModal = () => {
		this.setState({ isModalOpen: false });
	};

	handleExchange = () => {
		const { exchangeAmount } = this.state;
		const { playerData } = this.props;

		if (exchangeAmount <= 0) return;
		const playerCoins = typeof playerData?.coins === 'string' ? parseInt(playerData.coins) : (playerData?.coins || 0);
		if (playerCoins < exchangeAmount) return;

		// Отправка на сервер
		if (window.mp) {
			window.mp.trigger("cef::playerPanel:shop:currency:exchange", exchangeAmount);
		}

		this.closeModal();
	};

	render() {
		const { isModalOpen, exchangeAmount } = this.state;
		const { playerData } = this.props;
		const rublesAmount = exchangeAmount * EXCHANGE_RATE;
		const playerCoins = typeof playerData?.coins === 'string' ? parseInt(playerData.coins) : (playerData?.coins || 0);
		const canExchange = playerCoins >= exchangeAmount;

		return (
			<div className="currency">
				<div className="currency-main">
					<div className="currency-main-info">
						<div className="currency-main-info-title">Обмен валюты</div>
						<div className="currency-main-info-text">
							Обменяйте донат валюту на игровые рубли
						</div>
						<div className="currency-main-info-rate">
							Курс обмена: <span>1 донат = {EXCHANGE_RATE} ₽</span>
						</div>
					</div>
					<div className="currency-main-balance">
						<div className="currency-main-balance-item">
							<div className="currency-main-balance-item-label">Донат валюта</div>
							<div className="currency-main-balance-item-value">
								{typeof playerData?.coins === 'string' ? parseInt(playerData.coins) : (playerData?.coins || 0)}
							</div>
						</div>
						<div className="currency-main-balance-item">
							<div className="currency-main-balance-item-label">Игровые рубли</div>
							<div className="currency-main-balance-item-value">
								{playerData?.money || 0} ₽
							</div>
						</div>
					</div>
					<button className="currency-main-button" onClick={this.openModal}>
						Обменять валюту
					</button>
				</div>

				{isModalOpen && (
					<div className="currency-modal-overlay" onClick={this.closeModal}>
						<div
							className="currency-modal"
							onClick={(e) => e.stopPropagation()}
						>
							<div className="currency-modal-header">
								<div className="currency-modal-header-title">Обмен валюты</div>
								<button
									className="currency-modal-header-close"
									onClick={this.closeModal}
								>
									<svg
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M18 6L6 18M6 6L18 18"
											stroke="white"
											strokeWidth="2"
											strokeLinecap="round"
										/>
									</svg>
								</button>
							</div>
							<div className="currency-modal-content">
								<div className="currency-modal-content-info">
									<div className="currency-modal-content-info-label">
										Количество донат валюты
									</div>
									<div className="currency-modal-content-info-input-wrapper">
										<input
											type="number"
											min="1"
											max={playerCoins}
											value={exchangeAmount}
											onChange={(e) =>
												this.setState({
													exchangeAmount: Math.max(
														1,
														Math.min(
															parseInt(e.target.value) || 1,
															playerCoins,
														),
													),
												})
											}
											className="currency-modal-content-info-input"
										/>
										<div className="currency-modal-content-info-input-label">
											Донат валюта
										</div>
									</div>
									<div className="currency-modal-content-info-result">
										Вы получите: <span>{rublesAmount.toLocaleString()} ₽</span>
									</div>
								</div>
							</div>
							<div className="currency-modal-footer">
								<button
									className="currency-modal-footer-button currency-modal-footer-button-cancel"
									onClick={this.closeModal}
								>
									Отменить
								</button>
								<button
									className={`currency-modal-footer-button currency-modal-footer-button-exchange ${
										!canExchange ? "disabled" : ""
									}`}
									onClick={this.handleExchange}
									disabled={!canExchange}
								>
									Обменять
								</button>
							</div>
						</div>
					</div>
				)}
			</div>
		);
	}
}


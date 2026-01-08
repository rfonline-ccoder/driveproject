import { LangString } from "../../modules/lang";
import React, { Component } from "react";
import { CustomEvent } from "../../modules/custom.event";
import "./assets/style.less";
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
const png = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/png/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
import { CustomEventHandler } from "../../../shared/custom.event";
import { systemUtil } from "../../../shared/system";
import { CEF } from "../../modules/CEF";
import blink from "./assets/blink.gif";
import {
	CASINO_BUY_CHIPS_INTERFACE,
	CHIP_COST,
	CHIP_MIN_SELL,
	CHIP_SELL_COST,
} from "../../../shared/casino/main";
import { system } from "../../modules/system";

type CasinoType = {
	buyModal: number;
	sellCoins: number;
	sellPrice: number;
	bet: number;
};

/** Шаг ставки рулетки */
const BET_UP = 100;

export class Casino extends Component<{}, CasinoType> {
	private readonly ev2: CustomEventHandler;
	private readonly ev3: CustomEventHandler;
	constructor(props: any) {
		super(props);
		this.state = {
			buyModal: 0,
			sellCoins: 0,
			sellPrice: 0,
			bet: 0,
		};

		this.ev2 = CustomEvent.register("cef:hud:setMoney", (money: number) =>
			this.setState({ ...this.state }),
		);
		this.ev3 = CustomEvent.register("cef:hud:setChips", (money: number) =>
			this.setState({ ...this.state }),
		);
	}

	componentWillUnmount() {
		if (this.ev2) this.ev2.destroy();
		if (this.ev3) this.ev3.destroy();
	}

	buyCoin = (coins: number) => {
		this.setState({ buyModal: coins });
	};

	buyCoinAccept = () => {
		const coins = this.state.buyModal;
		if (!coins) return this.setState({ buyModal: 0 });
		const cost = CHIP_COST * coins;
		if (cost > CEF.user.money)
			return CEF.alert.setAlert(
				"error",
				LangString("components.Casino.index.fce6200fcebc28d7f1502ac671b2aca0"),
			);
		this.setState({ buyModal: 0 });
		CustomEvent.callServer("casino:chips:buy", coins);
	};

	sellCoin = (coins: number) => {
		if (coins > CEF.user.chips)
			return CEF.alert.setAlert(
				"error",
				LangString("components.Casino.index.1ca5e04aeb2822b9d1ac322873a3bf31"),
			);
		if (coins < CHIP_MIN_SELL)
			return CEF.alert.setAlert(
				"error",
				LangString(
					"components.Casino.index.3dd559ae3e78196b41bf637e5fd1ebf5",
					CHIP_MIN_SELL,
				),
			);
		CustomEvent.callServer("casino:chips:sell", coins);
	};
	render() {
		return (
			<section className="casino-game-changer-section animated fadeIn">
				{this.state.buyModal ? (
					<div className="casino-buy-modal">
						<i
							className="modal-close"
							onClick={(e) => {
								this.buyCoin(0);
							}}
						>
							<img src={svg["close-dark"]} alt="" />
						</i>
						<p className="titlecasbuy font24 strong-in fontw400 mb32">
							{LangString(
								"components.Casino.index.fc25fb066b7e8a48a3624717ec50f6f2",
							)}{" "}
							<strong>
								{LangString(
									"components.Casino.index.79c82a4ab44c03e2590883793bf62585",
								)}{" "}
								{system.numberFormat(this.state.buyModal)}{" "}
								{LangString(
									"components.Casino.index.dfe8799d035226423c87798da07b66f8",
								)}
							</strong>
						</p>
						<div className="flex-line center">
							<button
								className="modal-button green mr12"
								onClick={(e) => {
									this.buyCoinAccept();
								}}
							>
								{LangString(
									"components.Casino.index.8bdef8d386836e95489bca4f489c8f99",
								)}
								<p />
							</button>
							<button
								className="modal-button grey"
								onClick={(e) => {
									this.buyCoin(0);
								}}
							>
								{LangString(
									"components.Casino.index.4c95d8bd57878e782a1358faaddb6c10",
								)}
								<p />
							</button>
						</div>
					</div>
				) : (
					<></>
				)}

				<i className="fly-casino-girl-left animated fadeInLeft">
					<img src={png["girl"]} alt="" />
				</i>
				<i className="fly-casino-smoke-mid animated fadeInUp">
					<img src={png["smoke-bottom"]} alt="" />
				</i>
				<div className="cgc-changer-wrapper animated fadeInDown">
					<p className="cgc-title mb50">
						<strong>
							{LangString(
								"components.Casino.index.c6c637ee39aa81e966efedc83342a161",
							)}
						</strong>{" "}
						{LangString(
							"components.Casino.index.0677c2a278928f2aaf461b74ba4860be",
						)}
					</p>
					<div className="flex-line left mb50">
						<p className="casino-mini-font mr12 op4">
							{LangString(
								"components.Casino.index.982b285a2ae914938a56dfec5bc5b21e",
							)}
						</p>
						<div className="casino-chips small mr50">
							<img src={png["chip"]} alt="" />
							<p>
								{LangString(
									"components.Casino.index.8003dcd6853d253fbae9f0b4801a49be",
								)}
								{CHIP_COST}
							</p>
						</div>
						<p className="casino-mini-font mr12 op4">
							{LangString(
								"components.Casino.index.0331a7f3339d2a5b47dbf8b1b463d586",
							)}
						</p>
						<div className="casino-chips small">
							<img src={png["chip"]} alt="" />
							<p>
								{LangString(
									"components.Casino.index.cd3701a1c9c072dc6c4fe2970a07a56c",
								)}
								{CHIP_SELL_COST}
							</p>
						</div>
					</div>
					<div className="cgc-grid-buy">
						{CASINO_BUY_CHIPS_INTERFACE.map((item, count) => {
							return (
								<button
									className={item.class || ""}
									onClick={() => this.buyCoin(item.count)}
								>
									<div className="casino-chips large">
										<img src={png["chip"]} alt="" />
										<p>{systemUtil.numberFormat(item.count)}</p>
									</div>
									<div className="cgc-info-box">
										<p className="casino-mini-font mb8">
											{LangString(
												"components.Casino.index.5be7242822417ffbfc816e731bffe47d",
											)}
										</p>
										<p className="cgc-count-buy">
											${systemUtil.numberFormat(item.count * CHIP_COST)}
										</p>
									</div>
								</button>
							);
						})}
					</div>
					<p className="cgc-title mb12">
						<strong>
							{LangString(
								"components.Casino.index.794ddbb395b28065767c4ee61e1b4fe8",
							)}
						</strong>{" "}
						{LangString(
							"components.Casino.index.a3b0f78f01d1dda62d262a3158f0e52c",
						)}
					</p>
					<p className="casino-mini-font mb32">
						{LangString(
							"components.Casino.index.9d642ff304338dd61ab19fa645f8d894",
						)}
					</p>
					<div className="flex-line">
						<div className="casigno-changer-inputs mr12">
							<input
								type="number"
								value={this.state.sellCoins > 0 ? this.state.sellCoins : ""}
								placeholder="000 000"
								className="casino-changer-input cgc-money"
								onChange={(e: any) => {
									if (
										e.target.valueAsNumber < 0 ||
										e.target.valueAsNumber >= 999999
									)
										return;
									if (e.target.valueAsNumber > CEF.user.chips)
										e.target.valueAsNumber = CEF.user.chips;
									this.setState({
										sellCoins: e.target.valueAsNumber,
										sellPrice: e.target.valueAsNumber * CHIP_SELL_COST,
									});
								}}
							/>
							<input
								type="number"
								value={this.state.sellPrice > 0 ? this.state.sellPrice : ""}
								placeholder="000 000"
								className="casino-changer-input cgc-chips"
								onChange={(e: any) => {
									if (
										e.target.valueAsNumber < 0 ||
										e.target.valueAsNumber >= 99999999
									)
										return;
									if (e.target.valueAsNumber / CHIP_SELL_COST > CEF.user.chips)
										e.target.valueAsNumber = CEF.user.chips * CHIP_SELL_COST;
									//                                let coinsPrice = Math.floor(e.target.valueAsNumber/CHIP_COST) > 0 ? CHIP_COST*Math.floor(e.target.valueAsNumber/CHIP_COST) : e.target.valueAsNumber;
									this.setState({
										sellCoins: Math.floor(
											e.target.valueAsNumber / CHIP_SELL_COST,
										),
										sellPrice: e.target.valueAsNumber,
									});
								}}
							/>
							<div>
								<img src={png["chip"]} alt="" />
								<img src={svg["reset"]} alt="" />
								<img src={svg["icon-cash"]} alt="" />
							</div>
						</div>
						<button
							className="casino-button-main w100"
							onClick={() => this.sellCoin(this.state.sellCoins)}
						>
							<p>
								{LangString(
									"components.Casino.index.25ecdc830328402b1db2f6b8cecd44b9",
								)}
							</p>
						</button>
					</div>
				</div>
				<div className="casino-balance">
					<p className="casino-mini-font mb24">
						{LangString(
							"components.Casino.index.74f0655609ddf643e6465b7b1eb6cedf",
						)}
					</p>
					<div className="casino-chips large mb24">
						<img src={png["chip"]} alt="" />
						<p>{systemUtil.numberFormat(CEF.user.chips)}</p>
					</div>
					<p className="cgc-count-buy">
						${systemUtil.numberFormat(CEF.user.money)}
					</p>
				</div>
				<i className="cgc-line-left"></i>
			</section>
		);
	}
}

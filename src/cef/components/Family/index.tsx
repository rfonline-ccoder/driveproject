import { LangString } from "../../modules/lang";
import React, { Component } from "react";
import { CustomEvent } from "../../modules/custom.event";
import "./style.less";
const png = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/svg/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
import { CEF } from "../../modules/CEF";
import { CustomEventHandler } from "../../../shared/custom.event";
import { PayBox } from "../PayBox/PayBox";
import check from "./../ClothShop/assets/check.svg";
import { FamilyReputationType } from "../../../shared/family";
import { systemUtil } from "../../../shared/system";
import coin from "../UserMenu/assets/svg/player-stop-white.svg";

export class CreateFamily extends Component<
	{},
	{
		show: boolean;
		/** Цена коины, вирты */
		price: [number, number];
		inputName: string;
		inputType: number;
		showPay: boolean;
		succ?: boolean;
	}
> {
	private ev: CustomEventHandler;
	_child: React.RefObject<PayBox>;
	constructor(props: any) {
		super(props);
		this.state = {
			show: true,
			price: [2999, 1500000],
			inputName: "",
			inputType: 0,
			showPay: false,
			succ: false,
		};
		this.ev = CustomEvent.register(
			"family:showcreate",
			(price: [number, number]) => {
				this.setState({
					price,
					show: true,
				});
			},
		);
		this._child = React.createRef<PayBox>();
	}
	componentDidMount() {
		document.addEventListener("keydown", this.handleKeyDown);
	}
	componentWillUnmount() {
		if (this.ev) this.ev.destroy();
		document.removeEventListener("keydown", this.handleKeyDown);
	}
	handleKeyDown(e: any) {
		switch (e.keyCode) {
			case 27: {
				if (this.state.showPay && this.state.showPay === true)
					this.setState({ showPay: false });
				else {
					this.setState({ show: false });
					CEF.gui.setGui(null);
				}
				return;
			}
		}
	}
	create = () => {
		console.log(this);
		if (this.state.inputName.length < 1) return;
		let result =
			this.state.inputType === 0
				? { paytype: 150, pin: "" }
				: this._child.current.canPay(this.state.price[1]);
		if (!result) return;
		CustomEvent.callServer(
			"family:create",
			this.state.inputName,
			result.paytype,
			result.pin,
		).then((answer) => {
			if (answer) this.setState({ succ: true });
			else CEF.gui.setGui(null);
		});
	};

	render() {
		if (!this.state.show) return <></>;
		return (
			<>
				{this.state.succ === true ? (
					<section
						className="family-create-wrapper success"
						style={{
							background: `url(${png["create-bg"]}) no-repeat center center`,
							backgroundSize: "cover",
						}}
					>
						<h2 className="title-main large">
							<span className="thin">
								{LangString(
									"components.Family.index.163c4b370684f0b13f3212bac92a8b38",
								)}
							</span>{" "}
							{this.state.inputName}{" "}
							<span className="thin">
								{LangString(
									"components.Family.index.062938b41e817a641ef1e99cf0a71179",
								)}
							</span>
						</h2>
						<p className="desc-main">
							{LangString(
								"components.Family.index.989ac723b48b4174ddeb5c1664f9fade",
							)}
						</p>
						<div className="fc-create-succes-info">
							<div>
								<i>
									<img src={svg["man+"]} alt="" />
								</i>
								<p>
									{LangString(
										"components.Family.index.57eb3cf8afb083c235afc7da03cf0eff",
									)}
								</p>
							</div>
							<div>
								<i>
									<img src={svg["flag"]} alt="" />
								</i>
								<p>
									{LangString(
										"components.Family.index.966a39c3f3bed8ac3da8edc3b699cb39",
									)}
								</p>
							</div>
							<div>
								<i>
									<img src={svg["home"]} alt="" />
								</i>
								<p>
									{LangString(
										"components.Family.index.abcbb6dd8140838fcc9773af3891a6ae",
									)}
								</p>
							</div>
							<div>
								<i>
									<img src={svg["up"]} alt="" />
								</i>
								<p>
									{LangString(
										"components.Family.index.09129bdc0ee2dd251ebb50ecc27fd07a",
									)}
								</p>
							</div>
						</div>
						<div className="form-create-family">
							<button
								className="main-but"
								onClick={() => {
									this.setState({ show: false });
									CEF.gui.setGui(null);
								}}
							>
								<p>
									{LangString(
										"components.Family.index.92f2b8edef152ce9aaf918eae451946e",
									)}
								</p>
							</button>
						</div>
					</section>
				) : (
					<section
						className="family-create-wrapper"
						style={{
							background: `url(${png["create-bg"]}) no-repeat center center`,
							backgroundSize: "cover",
						}}
					>
						{this.state.showPay && this.state.showPay === true ? (
							<>
								<div className="family_blur" />
								<div className="family_paybox">
									<div className="family_paybox_box">
										<PayBox ref={this._child} />
										<div className="family_buy" onClick={this.create}>
											<img src={check} />
											{LangString(
												"components.Family.index.62397f52737ec1a50e4b3c676d9b46eb",
											)}
										</div>
									</div>
								</div>
							</>
						) : null}
						<h2 className="title-main large">
							{LangString(
								"components.Family.index.3f479fb4bde59dffd630aca1a6e73a2c",
							)}{" "}
							<span className="thin">
								{LangString(
									"components.Family.index.2298ce9266cb3a4c414a7d6a21e1826d",
								)}
							</span>
						</h2>
						<p className="desc-main">
							{LangString(
								"components.Family.index.c47457367344501ea8709500ecbea527",
							)}
						</p>
						<div className="fc-wows">
							<div>
								<img src={png["create-1"]} alt="" />
								<p>
									{LangString(
										"components.Family.index.36ad94ec3221f8de89209f6efebf85d6",
									)}
									<br />
									<span>
										{LangString(
											"components.Family.index.04d433ec0c4fe0637851c61def5bf5e1",
										)}
									</span>
								</p>
							</div>
							<div>
								<img src={png["create-2"]} alt="" />
								<p>
									{LangString(
										"components.Family.index.4346a062288f19eef6fc1ae52e9d7089",
									)}
									<br />
									<span>
										{LangString(
											"components.Family.index.eb0e1fe858add4361183ac9946a73cb4",
										)}
									</span>
								</p>
							</div>
							<div>
								<img src={png["create-3"]} alt="" />
								<p>
									{LangString(
										"components.Family.index.bad4055ae88b39fb9e79a78255bc3758",
									)}
									<br />
									<span>
										{LangString(
											"components.Family.index.4bdf8e734782830f557bfebf6caced5a",
										)}
									</span>
								</p>
							</div>
							<div>
								<img src={png["create-5"]} alt="" />
								<p>
									{LangString(
										"components.Family.index.d5dfb9980d584f538f0ad243ab0a7305",
									)}
									<br />
									<span>
										{LangString(
											"components.Family.index.f6ca3c6376e46d61dfb2322a8645cd88",
										)}
									</span>
								</p>
							</div>
						</div>
						<div className="form-create-family">
							<div className="fc-enter-cash">
								<input
									type="radio"
									className={`checkbox${this.state.inputType === 0 ? " checked" : ""}`}
									name="createFamily"
									id="createFamilyCoins"
									required
									onClick={() => {
										this.setState({ inputType: 0 });
									}}
								/>
								<label htmlFor="createFamilyCoins">
									<div className="money-info">
										<p>
											<small>
												{LangString(
													"components.Family.index.c96dd17e1ad06cb28936f9b4814b5af9",
												)}
											</small>
										</p>
										<p>
											<img src={coin} alt="" />
											<strong>
												{systemUtil.numberFormat(this.state.price[0])}
											</strong>
										</p>
									</div>
								</label>
								<input
									type="radio"
									className={`checkbox${this.state.inputType === 1 ? " checked" : ""}`}
									name="createFamily"
									id="createFamilyVirt"
									onClick={() => {
										console.log("test");
										this.setState({ inputType: 1 });
									}}
								/>
								<label htmlFor="createFamilyVirt">
									<div className="money-info">
										<p>
											<small>
												{LangString(
													"components.Family.index.30f31189d08f5fbfd447ce3e7eb1006a",
												)}
											</small>
										</p>
										<p>
											<strong>
												${systemUtil.numberFormat(this.state.price[1])}
											</strong>
										</p>
									</div>
								</label>
							</div>
							<div className="input-wrap-all input-labelin input-centered w100">
								<p>
									{LangString(
										"components.Family.index.797c8af2497b50aa7232de9aa4852dae",
									)}
								</p>
								<input
									type="text"
									placeholder={LangString(
										"components.Family.index.23f071bc6a408d3a9aa83f29c7b74832",
									)}
									value={this.state.inputName}
									onChange={(e: any) => {
										if (e.target.value.match(/^[a-zA-Z_-]{0,15}$/i))
											this.setState({ inputName: e.target.value });
									}}
								/>
							</div>
							<button
								className="main-but"
								onClick={() => {
									if (this.state.inputName.length < 1) return;
									return this.state.inputType === 0
										? this.create()
										: this.setState({ showPay: true });
								}}
							>
								<p>
									{LangString(
										"components.Family.index.024d58abbdd47578459bf0a4d7a39971",
									)}
								</p>
							</button>
						</div>
					</section>
				)}
			</>
		);
	}
}

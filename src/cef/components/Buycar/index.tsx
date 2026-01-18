import { LangString } from "../../modules/lang";
import React, { Component } from "react";
import "./style.less";

import { CustomEvent } from "../../modules/custom.event";
const svg = Object.fromEntries(
	Object.entries(
		import.meta.glob("./../LSCnew/assets/*.svg", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.svg$/)[1];
		return [name, value.default];
	}),
);
import { systemUtil } from "../../../shared/system";
import { fuelTypeNames, VEHICLE_FUEL_TYPE } from "../../../shared/vehicles";
import { CEF } from "../../modules/CEF";

interface LSCState {
	name: string;
	owner: string;
	price: number;
	fuel: number;
	fuelType: VEHICLE_FUEL_TYPE;
	plate: string;
	bag: number;
	tuning: { id: number; name: string }[];
	inputPrice: number;
	pos: number;
}

export class BuyCar extends Component<any, LSCState> {
	ev: import("../../../shared/custom.event").CustomEventHandler;
	constructor(props: any) {
		super(props);

		this.state = {
			name: "BMW 5",
			owner: "Admin",
			price: 999999,
			fuel: 80,
			fuelType: VEHICLE_FUEL_TYPE.A95,
			plate: "x779yy",
			bag: 100,
			tuning: [
				{
					id: 1,
					name: LangString(
						"components.Buycar.index.9ffd0ee053e71d82e392077e48b7050e",
					),
				},
				{
					id: 2,
					name: LangString(
						"components.Buycar.index.2a884ff4f4a44d6aed34feba0c65fc30",
					),
				},
			],
			inputPrice: 0,
			pos: 0,
		};

		this.ev = CustomEvent.register("buycar:show", (data: LSCState) => {
			this.setState({ ...data });
		});
	}
	componentDidMount = () => {};
	componentWillUnmount = () => {
		if (this.ev) this.ev.destroy();
	};

	buycar = () => {
		if (!this.state.price) {
			CustomEvent.triggerServer(
				"vehicle:sell:place",
				this.state.pos,
				this.state.inputPrice,
			);
		} else {
			CustomEvent.triggerServer(
				"vehicle:sell:buy",
				this.state.pos,
				this.state.price,
			);
		}
		CEF.gui.setGui(null);
	};

	buycarFamily = () => {
		if (this.state.price) {
			CustomEvent.triggerServer(
				"vehicle:sell:buy",
				this.state.pos,
				this.state.price,
				true,
			);
		}
		CEF.gui.setGui(null);
	};

	render = () => {
		return (
			<>
				<section className="buy-car-wrapper animated fadeIn">
					<div className="lsc-check-list buy-car-check-tuning animated fadeInUp waiteone">
						<div className="lsc-left-tab-inner-check">
							<p className="buy-car-tuning-title">
								{LangString(
									"components.Buycar.index.db57353bca26d2b8fc48b87ba6560c1f",
								)}
							</p>
							{this.state.tuning.map((data, idx) => {
								return (
									<div className="lsc-list-item" key={idx}>
										<div>
											<img src={svg[`tuning-item-${data.id}`]} alt="" />
											<p>{data.name}</p>
										</div>
									</div>
								);
							})}
						</div>
					</div>
					<div className="buy-car-info">
						<p className="buy-car-name">{this.state.name}</p>
						<div className="buy-car-info-box">
							<p className="bci-mini">
								{LangString(
									"components.Buycar.index.4b8c6c855b2b7852b0fb88c5e15349c8",
								)}
							</p>
							<p className="bci-info">{this.state.owner}</p>
						</div>
						<div className="flex-line left">
							{this.state.price ? (
								<div className="buy-car-info-box">
									<p className="bci-mini">
										{LangString(
											"components.Buycar.index.cd2f3d66855588b5488e18cd9a581f5a",
										)}
									</p>
									<p className="bci-info">
										${systemUtil.numberFormat(this.state.price)}
									</p>
								</div>
							) : (
								<></>
							)}

							<div className="buy-car-info-box">
								<p className="bci-mini">
									{LangString(
										"components.Buycar.index.f34be8bb5611603518c2b3d931f1c7b3",
									)}
								</p>
								<p className="bci-info">
									{this.state.plate
										? this.state.plate.toUpperCase()
										: LangString(
												"components.Buycar.index.a586ba232ecfbeef9c99513cf4ae0a76",
											)}
								</p>
							</div>
						</div>
						<div className="flex-line left">
							<div className="buy-car-info-box">
								<p className="bci-mini">
									{LangString(
										"components.Buycar.index.f9040a59961a42347104137c847df31d",
									)}
								</p>
								<p className="bci-info">
									{this.state.fuel}{" "}
									{this.state.fuelType === VEHICLE_FUEL_TYPE.ELECTRO
										? "kW"
										: "L"}
								</p>
							</div>
							<div className="buy-car-info-box">
								<p className="bci-mini">
									{LangString(
										"components.Buycar.index.e6a01288b90c525782aa76d344f68cc0",
									)}
								</p>
								<p className="bci-info">{fuelTypeNames[this.state.fuelType]}</p>
							</div>
							<div className="buy-car-info-box">
								<p className="bci-mini">
									{LangString(
										"components.Buycar.index.c1eef7f322e261955d1f45da769934d8",
									)}
								</p>
								<p className="bci-info">
									{this.state.bag}{" "}
									{LangString(
										"components.Buycar.index.f7074fbd750d9c097b05248fa9742bf5",
									)}
								</p>
							</div>
						</div>
						{!this.state.price ? (
							<p className="font24 fontw600 mb12 fff">
								{LangString(
									"components.Buycar.index.0790c19eb6dcda744f882d9bbe8ae3c5",
								)}
							</p>
						) : (
							<></>
						)}
						<div className="flex-line">
							{!this.state.price ? (
								<>
									<input
										type="text"
										className="buycarinput"
										placeholder={LangString(
											"components.Buycar.index.496d6848f176a49104314bf683104ad1",
										)}
										value={this.state.inputPrice ? this.state.inputPrice : ""}
										onChange={(e) => {
											if (
												/^\d{1,10}$/.test(e.target.value) == true ||
												!e.target.value.length
											)
												this.setState({
													...this.state,
													inputPrice: Number(e.target.value),
												});
										}}
									/>
									<button className="lsc-button-orange" onClick={this.buycar}>
										<img src={svg["card-add"]} alt="" />
										<p>
											{LangString(
												"components.Buycar.index.4a0bb136721b2ccebaf02c3d0200943f",
											)}
										</p>
									</button>
								</>
							) : (
								<>
									<button
										className="lsc-button-orange mt50"
										onClick={this.buycar}
									>
										<img src={svg["card-add"]} alt="" />
										<p>
											{LangString(
												"components.Buycar.index.0f9f48a16b736ea8db72e91ad88c7599",
											)}
										</p>
									</button>
									<button
										className="lsc-button-orange mt50 ml8"
										onClick={this.buycarFamily}
									>
										<img src={svg["card-add"]} alt="" />
										<p>
											{LangString(
												"components.Buycar.index.61d40d8e0bd71825dfb7634cbe56d1fb",
											)}
										</p>
									</button>
								</>
							)}
						</div>
					</div>
				</section>
			</>
		);
	};
}

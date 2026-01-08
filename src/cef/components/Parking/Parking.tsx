import { LangString } from "../../modules/lang";
import React, { Component } from "react";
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
	Object.entries(import.meta.glob("./assets/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
import { IParkingData, IParkingFloor } from "../../../shared/parking";
import { CEF } from "../../modules/CEF";
import { CustomEvent } from "../../modules/custom.event";
import { CustomEventHandler } from "../../../shared/custom.event";

export class Parking extends Component<
	{},
	{
		id: number;
		name: string;
		exit: [Vector3Mp, number, number] | null;
		floors: IParkingFloor[];
		singlePayment: string;
		dailyPayment: string;
		subType: number;
	}
> {
	ev: CustomEventHandler;

	constructor(props: any) {
		super(props);
		this.state = {
			id: 5,
			name: "aaaa",
			exit: null,
			floors: [],
			singlePayment: "a",
			dailyPayment: "a",
			subType: 0,
		};

		this.ev = CustomEvent.register(
			"parking:load",
			(parkingData: IParkingData) => {
				this.setState({ ...parkingData });
			},
		);
	}

	componentWillUnmount() {
		this.ev.destroy();
	}

	close() {
		CEF.gui.setGui(null);
	}

	exit() {
		if (!this.state.exit) return;
		CustomEvent.triggerServer(
			"parking:exit",
			this.state.exit[0],
			this.state.exit[1],
			this.state.exit[2],
		);
		this.close();
	}

	toFloor(dimension: number) {
		CustomEvent.triggerServer("parking:toFloor", dimension, this.state.subType);
		this.close();
	}

	isInteger(n: number) {
		return Number(n) === n && n % 1 === 0;
	}

	getCurrentFloor() {
		return this.state.floors.find((el) => el.current);
	}

	getCarFloor() {
		return this.state.floors.find((el) => el.haveCar);
	}

	render() {
		return (
			<div className="parking">
				<img src={png["lines"]} className="parking__lines" alt="" />
				<div className="exit" onClick={() => this.close()}>
					<div className="exit__icon">
						<img src={svg["closeIcon"]} alt="#" />
					</div>
					<div className="exit__title">
						{LangString(
							"components.Parking.Parking.b0d0f9ce17abf5ed38fa5b143cbf2077",
						)}
					</div>
				</div>

				<div className="parking-block">
					<div className="parking-block-left">
						<img
							src={png["parkingMeter"]}
							className="parking-block-left__parkingMeter"
							alt=""
						/>
						<div className="parking-block-left__location">
							<img src={svg["gpsIcon"]} alt="" />
							<span>{this.state.name}</span>
						</div>
						<div className="parking-block-left__name">
							{LangString(
								"components.Parking.Parking.c4bd37cbe286acc21173b9d006a721fb",
							)}
							{this.state.id}
						</div>
						<div className="parking-block-left__price">
							<img src={svg["infoIcon"]} alt="" />
							<div>
								<span>
									{LangString(
										"components.Parking.Parking.64c830759135cc332b71cbc6e6fd61d5",
									)}{" "}
									<p>${this.state.singlePayment}</p>
								</span>
								<span>
									{LangString(
										"components.Parking.Parking.379987579d41375a607ca4d7228f674f",
									)}{" "}
									<p>${this.state.dailyPayment}</p>
								</span>
							</div>
						</div>

						{this.state.exit !== null && (
							<div
								className="parking-block-left__button"
								onClick={() => this.exit()}
							>
								<img src={svg["exitIcon"]} alt="" />
								{LangString(
									"components.Parking.Parking.10f36382a0b39ef4c4e114759e55e0d7",
								)}
							</div>
						)}
					</div>

					<div className="parking-block-right">
						<div className="parking-block-right__head">
							{this.getCurrentFloor() && (
								<div>
									{LangString(
										"components.Parking.Parking.1309b09450839bb5753431826f8818bb",
									)}
									<span>
										{LangString(
											"components.Parking.Parking.9409604e3800d788fd759091b6bbacb7",
										)}{" "}
										{this.getCurrentFloor().serial}{" "}
										{LangString(
											"components.Parking.Parking.5bc6562de3cd6b2fb9a2ae2c7e5f7c12",
										)}
									</span>
								</div>
							)}
							{this.getCarFloor() && (
								<div>
									{LangString(
										"components.Parking.Parking.254d81199b36e14aeae3487dbea1bad6",
									)}
									<span>
										{LangString(
											"components.Parking.Parking.fdc972300df78715e85dd59a9a6fcfd8",
										)}{" "}
										{this.getCarFloor().serial}{" "}
										{LangString(
											"components.Parking.Parking.8e1b88ca94288a2a7bc6a5c2b7b4475f",
										)}
									</span>
								</div>
							)}
							<p>
								{LangString(
									"components.Parking.Parking.feea56cca1903ce8eef03df72c9f5858",
								)}
							</p>
						</div>

						<div className="parking-block-right-content">
							{this.state.floors.map((floor, key) => {
								const third = key === 0 || this.isInteger(key / 3);

								return (
									<div
										className={`parking-block-right-content-block 
                                ${third ? "parking-line" : null}
                                ${floor.current ? "parking-active" : null}`}
										key={key}
										onClick={() => this.toFloor(floor.dimension)}
									>
										<div className="parking-block-right-content-block__ellipse" />
										<div className="parking-block-right-content-block__floor">
											{floor.serial}{" "}
											{LangString(
												"components.Parking.Parking.765e13baecfe3e084c5b19cfceeb1cfb",
											)}
										</div>
										<div className="parking-block-right-content-block__slot">
											{floor.places}
										</div>
										<div className="parking-block-right-content-block__description">
											{floor.freePlaces
												? LangString(
														"components.Parking.Parking.78376c0541c58bf15935cffdfb58b532",
													)
												: LangString(
														"components.Parking.Parking.28ddfc24e12c3e9a31e39d9248f1ed40",
													)}
										</div>

										{floor.haveCar && (
											<div className="parking-block-right-content-block__bar">
												<img src={svg["marker"]} alt="" />
												<span>
													{LangString(
														"components.Parking.Parking.dee36ed35b23bc76566aeba6a05a2aa1",
													)}{" "}
													<br />{" "}
													{LangString(
														"components.Parking.Parking.eb392f5f20f635b884100aa6e399075c",
													)}
												</span>
											</div>
										)}
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		);
	}
}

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

const streets = Object.fromEntries(
	Object.entries(
		import.meta.glob("./assets/streets/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
import { CEF } from "../../modules/CEF";
import AgencyStore from "../../stores/Agency";
import { observer } from "mobx-react";
import { cost } from "../../../shared/houses/agency/config";
import { CustomEvent } from "../../modules/custom.event";

@observer
export class RealEstateAgency extends Component<
	{
		store: AgencyStore;
	},
	{}
> {
	store: AgencyStore = this.props.store;

	constructor(props: any) {
		super(props);
	}

	close() {
		CEF.gui.setGui(null);
	}

	choiceHouse(id: number) {
		this.props.store.setState({ activeHouse: id });
	}

	componentWillUnmount() {
		this.props.store.setState({ activeHouse: null });
	}

	house() {
		return this.store.houses[this.store.activeHouse];
	}

	buy() {
		CustomEvent.triggerServer("agency:setBlip", this.house().id);
		CEF.gui.setGui(null);
	}

	render() {
		return (
			<div className="realtor">
				<img src={svg["background"]} alt="" className="realtor__background" />
				<img
					src={png["keyBackground"]}
					alt=""
					className="realtor__keyBackground"
				/>

				<div className="realtor-body">
					<div className="exit" onClick={() => this.close()}>
						<div className="exit__icon">
							<img src={svg["closeIcon"]} alt="#" />
						</div>
						<div className="exit__title">
							{LangString(
								"components.RealEstateAgency.RealEstateAgency.86487be4565981b8ba0477e9d0f82fc7",
							)}
						</div>
					</div>

					<div className="realtor-body__background" />

					<div className="realtor-body-left">
						<div className="realtor-body-left-head">
							<div className="realtor-body-left-head__id">#{this.store.id}</div>
							<div className="realtor-body-left-head__title">
								{LangString(
									"components.RealEstateAgency.RealEstateAgency.af4b5091106edd7c00dad00815954fc9",
								)}
							</div>
							<div className="realtor-body-left-head__address">
								<img src={svg["gpsIcon"]} alt="" /> {this.store.name}
							</div>
						</div>

						<div className="realtor-body-left__waiting">
							<img src={png["aimCity"]} alt="" />
							<span>
								{LangString(
									"components.RealEstateAgency.RealEstateAgency.54068928ac3a232de516a6eab483ecfd",
								)}
							</span>
						</div>

						<div className="realtor-body-left__listTitle">
							{LangString(
								"components.RealEstateAgency.RealEstateAgency.cf1722dbffc6773e381a569b322bf6fc",
							)}
						</div>

						<div className="realtor-body-left-list">
							{this.store.houses.map((el, id) => {
								return (
									<div
										className={`realtor-body-left-list-block ${this.store.activeHouse === id ? "realtor-body-left-list-block-active" : ""}`}
										onClick={() => this.choiceHouse(id)}
										key={id}
									>
										<div className="realtor-body-left-list-block__id">
											#{el.id}
										</div>
										<div className="realtor-body-left-list-block__title">
											{el.name}
										</div>
										<div className="realtor-body-left-list-block__check">
											<div />
										</div>
									</div>
								);
							})}
						</div>
					</div>

					{this.store.activeHouse !== null && (
						<div className="realtor-body-right">
							<div className="realtor-body-right-banner">
								<img
									src={streets["michaelHouse"]}
									alt=""
									className="realtor-body-right-banner__background"
								/>
								<img
									src={png["licensed"]}
									alt=""
									className="realtor-body-right-banner__licensed"
								/>

								<div className="realtor-body-right-banner__id">
									#{this.house().id}
								</div>
								<div className="realtor-body-right-banner__title">
									{this.house().name}
								</div>
							</div>

							<div className="realtor-body-right__category">
								{LangString(
									"components.RealEstateAgency.RealEstateAgency.e5efc9e601c379dcc96e86b06d8f82dd",
								)}
							</div>

							<div className="realtor-body-right-row">
								<div className="realtor-body-right-row-block">
									<img src={svg["storageIcon"]} alt="" />
									<div>
										<h1>
											{LangString(
												"components.RealEstateAgency.RealEstateAgency.8712c3f1dd10dc631662def17c9ab98a",
											)}
										</h1>
										<span>
											{this.house().repository
												? LangString(
														"components.RealEstateAgency.RealEstateAgency.d67ac698fae52e730d0d72e2910dd2a9",
													)
												: LangString(
														"components.RealEstateAgency.RealEstateAgency.963760b6d40d83c3311a72942a0b3675",
													)}
										</span>
									</div>
								</div>

								<div className="realtor-body-right-row-block">
									<img src={svg["garageIcon"]} alt="" />
									<div>
										<h1>
											{LangString(
												"components.RealEstateAgency.RealEstateAgency.d00a0fb6f5a143b8279bf0310e4e8363",
											)}
										</h1>
										<span>
											{this.house().garageSpaces}{" "}
											{LangString(
												"components.RealEstateAgency.RealEstateAgency.737ca8fce79ae7b487a31692fd2c84d3",
											)}
										</span>
									</div>
								</div>

								<div className="realtor-body-right-row-block">
									<img src={svg["warehouseIcon"]} alt="" />
									<div>
										<h1>
											{LangString(
												"components.RealEstateAgency.RealEstateAgency.6cd692762cffc72c967b28df19aca4a1",
											)}
										</h1>
										<span>
											{this.house().stock
												? LangString(
														"components.RealEstateAgency.RealEstateAgency.1830c4f4ff3039c031311a832d35a00b",
													)
												: LangString(
														"components.RealEstateAgency.RealEstateAgency.78d985d48cdee939ecb06619761c346c",
													)}
										</span>
									</div>
								</div>
							</div>

							<div className="realtor-body-right__category">
								{LangString(
									"components.RealEstateAgency.RealEstateAgency.34e8c0305347255d5321215f38892320",
								)}
							</div>

							<div className="realtor-body-right-row">
								<div className="realtor-body-right-row-block">
									<img src={svg["interiorIcon"]} alt="" />
									<div>
										<h1>
											{LangString(
												"components.RealEstateAgency.RealEstateAgency.27020824bcd198dd704fe472a34ba036",
											)}
										</h1>
										<span>{this.house().interior}</span>
									</div>
								</div>

								{this.house().helicopter && (
									<div className="realtor-body-right-row-block">
										<img src={svg["helicopterIcon"]} alt="" />
										<div>
											<h1>
												{LangString(
													"components.RealEstateAgency.RealEstateAgency.f9a9e7a940f6d02e6451bad56a5d91b0",
												)}
											</h1>
											<span>
												{LangString(
													"components.RealEstateAgency.RealEstateAgency.293cfc9a676457572fb1c5e31221ac69",
												)}
											</span>
										</div>
									</div>
								)}
							</div>

							<div className="realtor-body-right-footer">
								<div
									className="realtor-body-right-footer__button"
									onClick={() => this.buy()}
								>
									{LangString(
										"components.RealEstateAgency.RealEstateAgency.6345dea11f07398f0e4c24288edafc5f",
									)}
								</div>
								<div className="realtor-body-right-footer__price">{cost} $</div>
							</div>
						</div>
					)}

					{this.store.activeHouse === null && (
						<div className="realtor-body-right-center">
							<img src={svg["hands"]} alt="" />
							<div className="realtor-body-right-center__title">
								{LangString(
									"components.RealEstateAgency.RealEstateAgency.6cf52b29aaa07f72355703fa325fa740",
								)}
							</div>
							<div className="realtor-body-right-center__text">
								{LangString(
									"components.RealEstateAgency.RealEstateAgency.c70914f7a9cff2a395a32b9216da2fe8",
								)}
							</div>
						</div>
					)}
				</div>
			</div>
		);
	}
}

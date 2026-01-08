import { LangString } from "../../modules/lang";
import React, { Component } from "react";
import "./style.less";
import bg from "./../Fuel/assets/bg.svg";
import leaves from "./leaves.svg";
import { CEF } from "../../modules/CEF";
const iconsItems = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../../shared/icons/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
import { inventoryShared } from "../../../shared/inventory";
import coin from "../UserMenu/assets/svg/player-stop-white.svg";
import { CustomEvent } from "../../modules/custom.event";
import { CustomEventHandler } from "../../../shared/custom.event";

enum WinTaskEnum {
	MONEY = 9999,
	COINS = 10000,
}

export class WinTask extends Component<
	{},
	{
		taskInfo: Array<string>;
		taskName: string;
		item: Array<{ type: number; ammount: number; desc?: string }>;
	}
> {
	ev: CustomEventHandler;
	constructor(props: any) {
		super(props);

		(this.state = {
			taskInfo: [
				LangString("components.Wintask.index.9646663c619b12c3e4e5bb3964fae4be"),
				LangString("components.Wintask.index.18cc8ed88cee9ff4197f013bfcc7265c"),
			],
			taskName: LangString(
				"components.Wintask.index.896fe6717b457cc6c811da6ac6c14fbf",
			),
			item: [
				// {type: WinTaskEnum.MONEY, ammount: 100},
				// {type: WinTaskEnum.COINS, ammount: 100},
				// {type: 950, ammount: 1, desc: 'Тестовая'},
				// {type: 952, ammount: 1, desc: 'Тестовые'}
			],
		}),
			(this.ev = CustomEvent.register(
				"wintask:show",
				(
					taskName: string,
					item: Array<{ type: number; ammount: number; desc?: string }>,
				) => {
					this.setState({ ...this.state, taskName, item });
				},
			));
	}

	itemCfg = (item_id: number) => {
		return inventoryShared.get(item_id);
	};

	closeTask = () => {
		CEF.gui.setGui(null);
	};

	componentWillUnmount = () => {
		if (this.ev) this.ev.destroy();
	};

	render = () => {
		return (
			<>
				<body className="body-win-task">
					<div className="overflow">
						<div className="circle">
							<img src={bg} width="24" height="24" />
						</div>
						<div className="leaves">
							<img src={leaves} width="24" height="24" />
						</div>

						<div className="win-task-wrapper">
							<p className="p-big">
								{LangString(
									"components.Wintask.index.8bb72438521890e26c43c1d393512294",
								)}
							</p>
							<p className="p-descr">
								{this.state.taskInfo[0]} <span>“{this.state.taskName}”</span>{" "}
								{this.state.taskInfo[1]}
							</p>
							<div className="win-task-rewards-wrapper">
								{this.state.item.length > 0 ? (
									<p className="p-title">
										{this.state.item.length > 1
											? LangString(
													"components.Wintask.index.36743ff5642a839c803d3a3949d33103",
												)
											: LangString(
													"components.Wintask.index.da2ef6d74257c05eb67543ff06ef1d1a",
												)}
										{this.state.item.length < 1
											? LangString(
													"components.Wintask.index.5e7522260b7dfdaef9dd22605c8b2a19",
												)
											: ""}
									</p>
								) : null}
								<div className="win-task-rewards-wrap">
									{this.state.item.map((data, index) => {
										return data.type === WinTaskEnum.MONEY ||
											data.type == WinTaskEnum.COINS ? (
											<div className="win-task-rewards-item" key={index}>
												<p className="p-mini-title">
													{data.type === WinTaskEnum.MONEY
														? LangString(
																"components.Wintask.index.e8adc9277bdf10ad4d58ceb466db6c3b",
															)
														: LangString(
																"components.Wintask.index.ed6a4bc1b37ab9fc188049b43b662949",
															)}
												</p>
												<p className="p-value">
													{data.type === WinTaskEnum.COINS ? (
														<img src={coin} alt="" />
													) : null}
													{data.type === WinTaskEnum.MONEY
														? `$${data.ammount}`
														: `${data.ammount}`}
												</p>
											</div>
										) : (
											<div className="win-task-rewards-item" key={index}>
												<div className="object-rewards-wrap">
													<div className="object-rewards-item">
														<div className="img-wrap">
															<img
																src={iconsItems[`Item_${data.type}`]}
																alt=""
															/>
														</div>
													</div>
													<p className="object-rewards-item-name">
														{this.itemCfg(data.type).name}{" "}
														{data.desc ? data.desc : ""}
													</p>
												</div>
											</div>
										);
									})}
								</div>
							</div>
							<button className="win-task-btn" onClick={this.closeTask}>
								<p>
									{LangString(
										"components.Wintask.index.62cec8c3c1515e22dff7ab5aeeb05b0c",
									)}
								</p>
							</button>
						</div>
					</div>
				</body>
			</>
		);
	};
}

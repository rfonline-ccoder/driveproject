import { LangString } from "../../modules/lang";
import React, { useCallback, useLayoutEffect, useState } from "react";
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

const bigBrands = Object.fromEntries(
	Object.entries(
		import.meta.glob("./assets/bigBrands/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const brands = Object.fromEntries(
	Object.entries(
		import.meta.glob("./assets/brands/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
const bonuses = Object.fromEntries(
	Object.entries(
		import.meta.glob("./assets/bonuses/*.svg", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.svg$/)[1];
		return [name, value.default];
	}),
);
const cards = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/cards/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
const dice = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/dice/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
const figurines = Object.fromEntries(
	Object.entries(
		import.meta.glob("./assets/figurines/*.svg", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.svg$/)[1];
		return [name, value.default];
	}),
);
import { TooltipClass } from "../Tooltip/index";
import { IMonopolyPlayerDTO } from "../../../shared/boardGames/monopoly/playerDTO";
import { CustomEvent } from "../../modules/custom.event";

import RightSide from "./components/RightSide";
import LeftSide from "./components/LeftSide";
import { CEF } from "../../modules/CEF";
import Dice from "./components/Dice";
import Auction from "./components/Auction";
import Sell from "./components/Sell";
import GameOver from "./components/GameOver";
import Drop from "./components/Drop";
import DropCard from "./components/DropCard";
import Collection from "./components/Collection";
import YourTurn from "./components/YourTurn";
import Rules from "./components/Rules";
import Win from "./components/Win";

const Monopoly = () => {
	const [currentPlayerId, setCurrentPlayerId] = useState<number>(0);
	const [lastFieldId, setLastFieldId] = useState<number>(0);
	const [showDice, setShowDice] = useState<boolean>(false);
	const [showRules, setShowRules] = useState<boolean>(false);
	const [suggestBuyId, setSuggestBuyId] = useState<number>(0);
	const [suggestSellType, setSuggestSellType] = useState<
		"buyFirm" | "payTax" | null
	>(null);
	const [showSell, setShowSell] = useState<boolean>(false);
	const [showNewFirm, setShowNewFirm] = useState<number>(0);
	const [showStreet, setShowStreet] = useState<number[]>(null);
	const [showWin, setShowWin] = useState<boolean>(false);

	const [players, setPlayers] = useState<IMonopolyPlayerDTO[]>([
		{
			id: 0,
			balance: 1200,
			name: "Player 1",
			currentFieldId: 12,
			ownedFirmIds: [1, 8],
		},
		{
			id: 1,
			balance: 1000,
			name: "Player 2",
			currentFieldId: 0,
			ownedFirmIds: [10, 13],
		},
		{
			id: 2,
			balance: 1000,
			name: "Player 3",
			currentFieldId: 4,
			ownedFirmIds: [4, 19, 23],
		},
	]);

	useLayoutEffect(() => {
		const ev1 = CustomEvent.register("monopoly:suggestBuy", (id: number) => {
			setSuggestBuyId(id);
		});
		const ev2 = CustomEvent.register("monopoly:suggestSellToBuy", () => {
			setSuggestSellType("buyFirm");
		});
		const ev4 = CustomEvent.register("monopoly:suggestSellToPay", () => {
			setSuggestSellType("payTax");
		});
		const ev5 = CustomEvent.register("monopoly:hideSuggestionToPay", () => {
			setSuggestSellType(null);
			setShowSell(false);
		});
		const ev3 = CustomEvent.register(
			"monopoly:showNewFirm",
			(firmId: number) => {
				setShowNewFirm(firmId);
			},
		);
		const ev6 = CustomEvent.register("monopoly:showStreet", (ids: number[]) => {
			setShowStreet(ids);
		});
		const ev7 = CustomEvent.register("monopoly:showWin", () => {
			setShowWin(true);
		});
		return () => {
			ev1.destroy();
			ev2.destroy();
			ev3.destroy();
			ev4.destroy();
			ev5.destroy();
			ev6.destroy();
			ev7.destroy();
		};
	}, []);

	useLayoutEffect(() => {
		const ev1 = CustomEvent.register(
			"monopoly:setCurrentPlayerId",
			(id: number) => {
				if (id == CEF.id) {
					setTimeout(() => setShowDice(true), 1000);
				}
				setCurrentPlayerId(id);
			},
		);

		return () => {
			ev1.destroy();
		};
	}, [currentPlayerId, showDice]);

	useLayoutEffect(() => {
		const ev1 = CustomEvent.register(
			"monopoly:setPlayers",
			(data: IMonopolyPlayerDTO[]) => {
				setPlayers(data);
			},
		);
		const ev2 = CustomEvent.register(
			"monopoly:addPlayer",
			(data: IMonopolyPlayerDTO) => {
				setPlayers(players.concat([data]));
			},
		);
		const ev3 = CustomEvent.register(
			"monopoly:movePlayer",
			(playerId: number, newFieldId: number) => {
				const playersCopy = [...players];
				setLastFieldId(newFieldId);
				playersCopy[players.findIndex((p) => p.id == playerId)].currentFieldId =
					newFieldId;
				setPlayers(playersCopy);
			},
		);
		const ev4 = CustomEvent.register(
			"monopoly:updateBalance",
			(playerId: number, newBalance: number) => {
				const playersCopy = [...players];
				playersCopy[players.findIndex((p) => p.id == playerId)].balance =
					newBalance;
				setPlayers(playersCopy);
			},
		);
		const ev5 = CustomEvent.register(
			"monopoly:updateOwnership",
			(playerId: number, newFirms: number[]) => {
				const playersCopy = [...players];
				playersCopy[players.findIndex((p) => p.id == playerId)].ownedFirmIds =
					newFirms;
				setPlayers(playersCopy);
			},
		);

		return () => {
			ev1.destroy();
			ev2.destroy();
			ev3.destroy();
			ev4.destroy();
			ev5.destroy();
		};
	}, [players]);

	const getFieldPosition = (fieldId: number): [number, number] => {
		// [row, column]
		if (fieldId >= 0 && fieldId <= 6) {
			return [fieldId, 0];
		}

		if (fieldId >= 6 && fieldId <= 12) {
			return [6, fieldId - 6];
		}

		if (fieldId >= 12 && fieldId <= 18) {
			return [18 - fieldId, 6];
		}

		if (fieldId >= 18 && fieldId <= 24) {
			return [0, 24 - fieldId];
		}
	};

	return (
		<div className="monopoly">
			<LeftSide
				lastFieldId={lastFieldId}
				currentPlayerId={currentPlayerId}
				players={players}
			/>

			<div className="monopoly-board">
				<div className="monopoly-board-body">
					<div className="monopoly-board-body-center">
						<img
							src={svg["onyx"]}
							className="monopoly-board-body-center__logo"
							alt=""
						/>
						<div className="monopoly-board-body-center__title">
							{LangString(
								"components.Monopoly.Monopoly.29c50d9ebb4186de8d86eff8a613b73c",
							)}
						</div>
						<div className="monopoly-board-body-center__text">
							{LangString(
								"components.Monopoly.Monopoly.8f837441b7c1ad5128a4a7d5dd7a7548",
							)}
						</div>
					</div>

					{players[0]?.ownedFirmIds.map((id) => {
						return (
							<TooltipClass
								text={LangString(
									"components.Monopoly.Monopoly.db822bd632381b4ae63c5815f7724d76",
									players[0].name,
								)}
								type={"light"}
								place={"top"}
								effect={"float"}
							>
								<img
									src={figurines["boat"]}
									className="monopoly-board-body-block-status"
									style={{
										left: `${14.3 * getFieldPosition(id)[0]}%`,
										top: `${14.29 * getFieldPosition(id)[1]}%`,
									}}
									alt=""
								/>
							</TooltipClass>
						);
					})}
					{players[1]?.ownedFirmIds.map((id) => {
						return (
							<TooltipClass
								text={LangString(
									"components.Monopoly.Monopoly.f6cfc7055360cacc0d9929265b976770",
									players[1].name,
								)}
								type={"light"}
								place={"top"}
								effect={"float"}
							>
								<img
									src={figurines["car"]}
									className="monopoly-board-body-block-status"
									style={{
										left: `${14.3 * getFieldPosition(id)[0]}%`,
										top: `${14.29 * getFieldPosition(id)[1]}%`,
									}}
									alt=""
								/>
							</TooltipClass>
						);
					})}
					{players[2]?.ownedFirmIds.map((id) => {
						return (
							<TooltipClass
								text={LangString(
									"components.Monopoly.Monopoly.5383029aa0ce6eb771a56812e1cb27cf",
									players[2].name,
								)}
								type={"light"}
								place={"top"}
								effect={"float"}
							>
								<img
									src={figurines["scooter"]}
									className="monopoly-board-body-block-status"
									style={{
										left: `${14.3 * getFieldPosition(id)[0]}%`,
										top: `${14.29 * getFieldPosition(id)[1]}%`,
									}}
									alt=""
								/>
							</TooltipClass>
						);
					})}
					{players[3]?.ownedFirmIds.map((id) => {
						return (
							<TooltipClass
								text={LangString(
									"components.Monopoly.Monopoly.ebe1cc3a779ca8141408eb96ad7bf029",
									players[3].name,
								)}
								type={"light"}
								place={"top"}
								effect={"float"}
							>
								<img
									src={figurines["skate"]}
									className="monopoly-board-body-block-status"
									style={{
										left: `${14.3 * getFieldPosition(id)[0]}%`,
										top: `${14.29 * getFieldPosition(id)[1]}%`,
									}}
									alt=""
								/>
							</TooltipClass>
						);
					})}

					<img
						className="monopoly-board-body-block-playerImg monopoly-board-body-block-playerImg__boat"
						src={figurines["boat"]}
						style={{
							left: `${14.35 * getFieldPosition(players[0]?.currentFieldId ?? 0)[0]}%`,
							top: `${14.2 * getFieldPosition(players[0]?.currentFieldId ?? 0)[1]}%`,
						}}
						alt=""
					/>

					<img
						className="monopoly-board-body-block-playerImg monopoly-board-body-block-playerImg__car"
						src={figurines["car"]}
						style={{
							left: `${14.35 * getFieldPosition(players[1]?.currentFieldId ?? 0)[0]}%`,
							top: `${14.2 * getFieldPosition(players[1]?.currentFieldId ?? 0)[1]}%`,
						}}
						alt=""
					/>

					<img
						className="monopoly-board-body-block-playerImg monopoly-board-body-block-playerImg__scooter"
						src={figurines["scooter"]}
						style={{
							left: `${14.35 * getFieldPosition(players[2]?.currentFieldId ?? 0)[0]}%`,
							top: `${14.2 * getFieldPosition(players[2]?.currentFieldId ?? 0)[1]}%`,
						}}
						alt=""
					/>

					<img
						className="monopoly-board-body-block-playerImg monopoly-board-body-block-playerImg__skate"
						src={figurines["skate"]}
						style={{
							left: `${14.35 * getFieldPosition(players[3]?.currentFieldId ?? 0)[0]}%`,
							top: `${14.2 * getFieldPosition(players[3]?.currentFieldId ?? 0)[1]}%`,
						}}
						alt=""
					/>

					<div className="monopoly-board-body-top">
						<div className="monopoly-board-body-block monopoly-board-body-block-bonus">
							<img
								src={svg["stripes"]}
								className="monopoly-board-body-block-bonus__background"
								alt=""
							/>
							<img
								src={bonuses["start"]}
								className="monopoly-board-body-block-bonus__image"
								alt=""
							/>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["apple"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price monopoly-board-body-block__price-red">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.988e2d1769fd46b5ec374edda36307bb",
									)}
								</span>
							</div>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["samsung"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price monopoly-board-body-block__price-red">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.3d56ce27791e6bdf6a73795bbc895465",
									)}
								</span>
							</div>
						</div>

						<div className="monopoly-board-body-block monopoly-board-body-block-bonus">
							<img
								src={svg["stripes"]}
								className="monopoly-board-body-block-bonus__background"
								alt=""
							/>
							<img
								src={bonuses["tax"]}
								className="monopoly-board-body-block-bonus__image"
								alt=""
							/>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["kfc"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price monopoly-board-body-block__price-aqua">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.a14b8bfd9253b382f253fd59fbc7ab19",
									)}
								</span>
							</div>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["mac"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price monopoly-board-body-block__price-aqua">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.c99f8f19f1362582e01c3bdb1310992a",
									)}
								</span>
							</div>
						</div>
					</div>

					<div className="monopoly-board-body-right">
						<div className="monopoly-board-body-block monopoly-board-body-block-bonus">
							<img
								src={svg["stripes"]}
								className="monopoly-board-body-block-bonus__background"
								alt=""
							/>
							<img
								src={bonuses["prison"]}
								className="monopoly-board-body-block-bonus__image"
								alt=""
							/>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["ps"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price monopoly-board-body-block__price-blue">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.1d6784a5d0e4e1689436393dcfa9b7d9",
									)}
								</span>
							</div>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["xbox"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price monopoly-board-body-block__price-blue">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.aee4655923f1df5fe4c01337a7b93e7c",
									)}
								</span>
							</div>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block monopoly-board-body-block-bonus">
							<img
								src={svg["stripes"]}
								className="monopoly-board-body-block-bonus__background"
								alt=""
							/>
							<img
								src={bonuses["teleport"]}
								className="monopoly-board-body-block-bonus__image"
								alt=""
							/>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["bmw"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price monopoly-board-body-block__price-purple">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.9db5c58efc074015112490e1a6323060",
									)}
								</span>
							</div>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["mercedes"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price monopoly-board-body-block__price-purple">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.fd721882c375a31bd78283b86505e987",
									)}
								</span>
							</div>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>
					</div>

					<div className="monopoly-board-body-bottom">
						<div className="monopoly-board-body-block monopoly-board-body-block-bonus">
							<img
								src={svg["stripes"]}
								className="monopoly-board-body-block-bonus__background"
								alt=""
							/>
							<img
								src={bonuses["jackpot"]}
								className="monopoly-board-body-block-bonus__image"
								alt=""
							/>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["lv"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price monopoly-board-body-block__price-sky">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.331c6f5c368e3e1215905ebf3789d1c4",
									)}
								</span>
							</div>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block monopoly-board-body-block-bonus">
							<img
								src={svg["stripes"]}
								className="monopoly-board-body-block-bonus__background"
								alt=""
							/>
							<img
								src={bonuses["2000"]}
								className="monopoly-board-body-block-bonus__image"
								alt=""
							/>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["gucci"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price monopoly-board-body-block__price-sky">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.f6e43f70c1b32a5d899a11d9c3c39eaa",
									)}
								</span>
							</div>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block monopoly-board-body-block-bonus">
							<img
								src={svg["stripes"]}
								className="monopoly-board-body-block-bonus__background"
								alt=""
							/>
							<img
								src={bonuses["tax"]}
								className="monopoly-board-body-block-bonus__image"
								alt=""
							/>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["chanel"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>
							<div className="monopoly-board-body-block__price monopoly-board-body-block__price-sky">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.e52f21c404232ceb35e34f303eaf8ddd",
									)}
								</span>
							</div>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>
					</div>

					<div className="monopoly-board-body-left">
						<div className="monopoly-board-body-block monopoly-board-body-block-bonus">
							<img
								src={svg["stripes"]}
								className="monopoly-board-body-block-bonus__background"
								alt=""
							/>
							<img
								src={bonuses["arrest"]}
								className="monopoly-board-body-block-bonus__image"
								alt=""
							/>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["fleeca"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price  monopoly-board-body-block__price-rose">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.fff5772311fa4b60f724d694c91560ab",
									)}
								</span>
							</div>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["maze"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price  monopoly-board-body-block__price-rose">
								<span>
									{LangString(
										"components.Monopoly.Monopoly.f96bbf6a876e85a4dd9e6c58853000fd",
									)}
								</span>
							</div>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block monopoly-board-body-block-bonus">
							<img
								src={svg["stripes"]}
								className="monopoly-board-body-block-bonus__background"
								alt=""
							/>
							<img
								src={bonuses["pass"]}
								className="monopoly-board-body-block-bonus__image"
								alt=""
							/>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block monopoly-board-body-block-bonus">
							<img
								src={svg["stripes"]}
								className="monopoly-board-body-block-bonus__background"
								alt=""
							/>
							<img
								src={bonuses["teleport"]}
								className="monopoly-board-body-block-bonus__image"
								alt=""
							/>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>

						<div className="monopoly-board-body-block">
							<img
								src={brands["bc"]}
								className="monopoly-board-body-block__logo"
								alt=""
							/>

							<div className="monopoly-board-body-block__price  monopoly-board-body-block__price-rose">
								<span>2000$</span>
							</div>

							<div className="monopoly-board-body-block-figurines"></div>
						</div>
					</div>
				</div>
			</div>

			<RightSide
				showRules={() => setShowRules(true)}
				player={CEF.test ? players[0] : players.find((p) => p.id == CEF.id)}
				idx={players.findIndex((p) => p.id == CEF.id)}
			/>

			{suggestSellType != null && (
				<YourTurn
					type={suggestSellType}
					showSell={() => setShowSell(true)}
					hide={() => setSuggestSellType(null)}
				/>
			)}
			{<Auction /> && false}
			{showSell && (
				<Sell
					type={suggestSellType}
					firmIds={players.find((p) => p.id == CEF.id).ownedFirmIds}
					hide={() => setShowSell(false)}
				/>
			)}
			{<GameOver /> && false}
			{suggestBuyId != 0 && (
				<Drop fieldId={suggestBuyId} hide={() => setSuggestBuyId(0)} />
			)}
			{showNewFirm != 0 && (
				<DropCard firmId={showNewFirm} hide={() => setShowNewFirm(0)} />
			)}
			{showStreet && (
				<Collection firmIds={showStreet} hide={() => setShowStreet(null)} />
			)}
			{showRules && <Rules hide={() => setShowRules(false)} />}
			{showWin && <Win />}

			{showDice && <Dice hide={() => setShowDice(false)} />}
		</div>
	);
};

export default Monopoly;

import { LangString } from "../../../../../../modules/lang";
import React from "react";

const png = Object.fromEntries(
	Object.entries(import.meta.glob("../../assets/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("../../assets/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
import classNames from "classnames";
import { CustomEvent } from "../../../../../../modules/custom.event";
import {
	ALL_FRACTION_RIGHTS,
	FRACTION_RIGHTS,
	getRightName,
	GOV_RIGHTS,
	IFractionRank,
	MAFIA_RIGHTS,
} from "../../../../../../../shared/fractions/ranks";
import { fractionCfg } from "../../../../../../modules/fractions";

export class Rangs extends React.Component<
	{
		fractionId: number;
	},
	{
		subMenuItem: number | null;
		changeMenuItem: number | null;
		ranks: IFractionRank[];
		isGos: boolean;
		isMafia: boolean;
	}
> {
	nameRef: React.RefObject<HTMLInputElement> = React.createRef();
	awardRef: React.RefObject<HTMLInputElement> = React.createRef();

	constructor(props: any) {
		super(props);

		this.state = {
			subMenuItem: null,
			changeMenuItem: null,
			ranks: [],
			isGos: false,
			isMafia: false,
		};
	}

	async componentDidMount() {
		try {
			const res = await CustomEvent.callServer(
				"tablet:getRanks",
				this.props.fractionId,
			);
			if (res && Array.isArray(res)) {
				// Нормализуем rights, чтобы всегда был массив чисел
				const normalizedRanks = (res as IFractionRank[]).map((rank) => {
					const rights = Array.isArray(rank.rights)
						? rank.rights.filter((r) => typeof r === "number")
						: [];
					return { ...rank, rights };
				});

				this.setState({
					ranks: normalizedRanks,
					isGos: fractionCfg.getFraction(this.props.fractionId).gos,
					isMafia: fractionCfg.getFraction(this.props.fractionId).mafia,
				});
			}
		} catch (err) {
			console.error('Error loading ranks:', err);
		}
	}

	changeRank(key: number) {
		try {
			const rank = this.state.ranks[key];
			if (!rank) return;
			console.log('Opening rank editor for rank:', key, 'rights:', rank.rights);
			this.setState({ changeMenuItem: key }, () => {
				if (this.nameRef.current && this.awardRef.current) {
					this.nameRef.current.value = rank.name;
					this.awardRef.current.value = `${rank.award}`;
				}
			});
		} catch (err) {
			console.error('Error in changeRank:', err);
		}
	}

	getRank() {
		if (this.state.changeMenuItem === null) return null;
		const rank = this.state.ranks[this.state.changeMenuItem];
		if (!rank) {
			console.error('Rank not found at index:', this.state.changeMenuItem);
			return null;
		}
		console.log('getRank called, returning rank with rights:', rank.rights);
		return rank;
	}

	changeRight(right: FRACTION_RIGHTS) {
		console.log('changeRight called with right:', right);
		if (this.state.changeMenuItem === null) {
			console.log('changeMenuItem is null, returning');
			return;
		}
		
		const changeIndex = this.state.changeMenuItem;
		const ranks = this.state.ranks.map((rank, index) => {
			if (index !== changeIndex) return rank;
			
			// Гарантируем, что работаем с массивом прав
			const baseRights = Array.isArray(rank.rights)
				? rank.rights
				: [];
			const newRights = [...baseRights];
			
			if (newRights.includes(right)) {
				const idx = newRights.indexOf(right);
				if (idx !== -1) {
					newRights.splice(idx, 1);
					console.log('Removed right:', right);
				}
			} else {
				newRights.push(right);
				console.log('Added right:', right);
			}
			
			console.log('New rights for rank:', newRights);
			return { ...rank, rights: newRights };
		});

		console.log('Updating state with new ranks');
		this.setState({ ranks }, () => {
			console.log('State updated, new rights:', this.state.ranks[changeIndex].rights);
		});
	}

	saveRank() {
		if (this.state.changeMenuItem === null) return;
		if (!this.nameRef.current || !this.awardRef.current) return;
		
		const name = this.nameRef.current.value;
		const award = this.awardRef.current.value;
		const currentRank = this.state.ranks[this.state.changeMenuItem];

		if (!currentRank) return;

		const ranks = this.state.ranks.map((rank, index) => {
			if (index !== this.state.changeMenuItem) return rank;
			
			const updatedRank = { ...rank };
			
			// Обновляем название ранга
			if (currentRank.name !== name && name.length < 30) {
				updatedRank.name = name;
			}

			// Обновляем награду ранга
			if (currentRank.award !== parseInt(award) && award.length < 7) {
				updatedRank.award = parseInt(award);
			}

			return updatedRank;
		});

		// Права уже обновлены в changeRight, просто закрываем окно
		console.log('Saving rank with rights:', ranks[this.state.changeMenuItem].rights);

		this.setState({
			ranks,
			changeMenuItem: null,
		});
	}

	moveRank(key: number, toUp: boolean) {
		const ranks = [...this.state.ranks];

		try {
			if (toUp) {
				if (key + 1 >= ranks.length) return;
				const rankCopy = { ...ranks[key + 1] };

				ranks[key + 1] = ranks[key];
				ranks[key] = rankCopy;
			} else {
				if (key - 1 < 0) return;
				const rankCopy = { ...ranks[key - 1] };

				ranks[key - 1] = ranks[key];
				ranks[key] = rankCopy;
			}

			this.setState({ ranks });
		} catch (err) {
			console.error('Error in moveRank:', err);
		}
	}

	openSubMenu(key: number) {
		if (key === this.state.subMenuItem) return;
		this.setState({ subMenuItem: key });
	}

	saveChanges() {
		try {
			console.log('Saving ranks:', this.state.ranks);
			CustomEvent.triggerServer("tablet:setRanks", this.state.ranks);
		} catch (err) {
			console.error('Error in saveChanges:', err);
		}
	}

	closeChangeMenu() {
		this.setState({ changeMenuItem: null });
	}

	render() {
		return (
			<>
				{this.state.changeMenuItem !== null && (
					<div className="tablet-fraction-rang-editor">
						<img
							src={svg["close"]}
							alt=""
							className="tablet-fraction-rang-editor__close"
							onClick={() => this.closeChangeMenu()}
						/>

						<div className="tablet-fraction-rang-editor__id">
							# {this.state.changeMenuItem + 1}
						</div>

						<div className="tablet-fraction-rang-editor-name">
							<div className="tablet-fraction-rang-editor-name__text">
								{LangString(
									"components.Tablet.components.Fraction.pages.Rangs.Rangs.e336158ee751d4d799570684bd0bc44c",
								)}
							</div>
							<input type="text" ref={this.nameRef} />
						</div>

						<div className="tablet-fraction-rang-editor-name">
							<div className="tablet-fraction-rang-editor-name__text">
								{LangString(
									"components.Tablet.components.Fraction.pages.Rangs.Rangs.49fae863b242036fcf4313e66b8956b5",
								)}
							</div>
							<input type="number" ref={this.awardRef} />
						</div>

						<div className="tablet-fraction-rang-editor-list">
						{this.state.changeMenuItem !== null && (() => {
							const currentRank = this.state.ranks[this.state.changeMenuItem];
							if (!currentRank) return null;
							
							return (
								<>
									{ALL_FRACTION_RIGHTS.map((el, key) => {
										if (!this.state.isGos && GOV_RIGHTS.includes(el))
											return null;
										if (!this.state.isMafia && MAFIA_RIGHTS.includes(el))
											return null;
										const isActive = currentRank.rights?.includes(el) ?? false;
										return (
											<div
												className="tablet-fraction-rang-editor-switcher"
												key={key}
											>
												<div className="tablet-fraction-rang-editor-switcher__text">
													{getRightName(el)}
												</div>
												<div
													className={classNames(
														"tablet-fraction-rang-editor-switcher-button",
														{
															"tablet-fraction-rang-editor-switcher-button__active": isActive,
														},
													)}
													onClick={(e) => {
														e.preventDefault();
														e.stopPropagation();
														console.log('Toggling right:', el, 'current state:', isActive);
														this.changeRight(el);
													}}
													style={{ cursor: 'pointer' }}
												>
													<div />
												</div>
											</div>
										);
									})}
								</>
							);
						})()}
					</div>

						<div
							className="tablet-fraction-rang-editor__save"
							onClick={() => this.saveRank()}
						>
							{LangString(
								"components.Tablet.components.Fraction.pages.Rangs.Rangs.5fc6c192b34ad6e9235b1199fc874b7b",
							)}
						</div>
					</div>
				)}

				<div className="tablet-fraction-body">
					<div className="tablet-fraction-body__title">
						{LangString(
							"components.Tablet.components.Fraction.pages.Rangs.Rangs.fc584a749e313a49d42b21a5855114aa",
						)}
					</div>

					<div className="tablet-fraction-rang">
						<div className="tablet-fraction-rang-description">
							<div className="tablet-fraction-rang-description__text">
								{LangString(
									"components.Tablet.components.Fraction.pages.Rangs.Rangs.4a2faa0a93d0e9c0ecd3395a1f1a898d",
								)}
							</div>
							{/* <div className="tablet-fraction-rang-description-button">
                            + Добавить ранг
                        </div> */}
						</div>
						<div className="tablet-fraction-rang-list">
							{this.state.ranks.map((rank, key) => {
								return (
									<div className="tablet-fraction-rang-list-block" key={key}>
										<div className="tablet-fraction-rang-list-block__id">
											{key + 1}
										</div>
										<div className="tablet-fraction-rang-list-block__name">
											{rank.name}
										</div>
										<div
											className="tablet-fraction-rang-list-block__button"
											onClick={() => this.changeRank(key)}
										>
											{LangString(
												"components.Tablet.components.Fraction.pages.Rangs.Rangs.200ff736f3a3d1dd86b19387754bc2ec",
											)}
										</div>

										<div className="tablet-fraction-rang-list-block-more">
											<img
												src={svg["ellipsis-vertical"]}
												alt=""
												onClick={() => this.openSubMenu(key)}
											/>

											{this.state.subMenuItem === key &&
												!fractionCfg.isLeader(
													this.props.fractionId,
													key + 1,
												) && (
													<div className="tablet-fraction-rang-list-block-more__list">
														{/*{(key !== this.state.ranks.length - 1 && key !== this.state.ranks.length - 2) &&*/}
														{/*    <div onClick={() => this.moveRank(key, true)}>Erhöhe den Rang um*/}
														{/* Liste</div>}*/}
														{/*{(key !== 0 && key !== this.state.ranks.length - 1) &&*/}
														{/*    <div onClick={() => this.moveRank(key, false)}>Senke den Rang auf*/}
														{/*        Liste</div>}*/}
													</div>
												)}
										</div>
									</div>
								);
							})}
						</div>
						{
							<div
								className="tablet-fraction-rang-save"
								onClick={() => this.saveChanges()}
							>
								<div className="tablet-fraction-rang-save__text">
									{LangString(
										"components.Tablet.components.Fraction.pages.Rangs.Rangs.f8ec33f8b5ef42579120e8687d39ed09",
									)}{" "}
									<br />{" "}
									{LangString(
										"components.Tablet.components.Fraction.pages.Rangs.Rangs.592f6f080d94d7175572d2553cde00ed",
									)}
								</div>
								<div className="tablet-fraction-rang-save__button">
									{LangString(
										"components.Tablet.components.Fraction.pages.Rangs.Rangs.46a20ab1b39cba88383df9d05207e258",
									)}
								</div>
							</div>
						}
					</div>
				</div>
			</>
		);
	}
}

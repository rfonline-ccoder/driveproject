import "./style.less";
import "./quest.less";
import React, { Component } from "react";
const svgs = Object.fromEntries(
	Object.entries(import.meta.glob("./images/svg/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
import { QUESTS_DATA } from "../../../shared/quests";
import { CustomEvent } from "../../modules/custom.event";
import { StorageAlertData } from "../../../shared/alertsSettings";
import { alertsEnable } from "../../App";
import { QuestDto, QuestStepDto } from "../../../shared/advancedQuests/dtos";
import Target from "./images/svg/Target";
import FlagQuest from "./images/svg/FlagQuest";
import { LangString } from "../../modules/lang";

export class HudQuestClass extends Component<
	{
		alertsData: StorageAlertData;
	},
	{
		data?: [number, [boolean, number][], boolean];
		advancedQuests: QuestDto[];
		inpubg?: boolean;
		display: boolean;
		currentLang: string;
	}
> {
	constructor(props: any) {
		super(props);

		this.state = {
			display: true,
			advancedQuests: [],
			currentLang: localStorage.getItem('admin:selectedLang') || 'ru',
		};

		CustomEvent.register("quest:data", (data: string) => {
			this.setState({ data: JSON.parse(data) });
		});

		CustomEvent.register("lang:changed", (lang: string) => {
			this.setState({ currentLang: lang }, () => {
				// Форсируем перерисовку компонента после изменения языка
				this.forceUpdate();
			});
		});

		CustomEvent.register("advancedQuests::updateQuest", (data: QuestDto) => {
			const quest = this.state.advancedQuests.find(
				(quest) => quest.questName === data.questName,
			);
			if (quest) {
				quest.steps = data.steps;
			} else {
				this.state.advancedQuests.push(data);
			}

			this.setState({ advancedQuests: this.state.advancedQuests });
		});

		CustomEvent.register("advancedQuests::deleteQuest", (questName: string) => {
			const questIdx = this.state.advancedQuests.findIndex(
				(quest) => quest.questName === questName,
			);
			if (questIdx === -1) {
				return;
			}

			this.state.advancedQuests.splice(questIdx, 1);
			this.setState({
				advancedQuests: this.state.advancedQuests,
			});
		});

		CustomEvent.register("hud:pubg", () => {
			this.setState({ inpubg: true });
		});
		CustomEvent.register("hud:pubghide", () => {
			this.setState({ inpubg: false });
		});
		// CustomEvent.register('alerts:enable', (data: StorageAlertData) => {
		//     this.setState({display: !!data.questLines});
		// })
	}
	get questData() {
		if (!this.state.data) return null;
		return QUESTS_DATA.find((q) => q.id === this.state.data[0]);
	}

	// Функция для получения переведенного названия квеста
	getQuestName(): string {
		if (!this.questData) return "";
		
		const questId = this.questData.id;
		// Всегда используем  ёбаные ключи локализации по ID квеста, игнорируя предзагруженный текст
		try {
			switch(questId) {
				case 1: return LangString("quests.7417593e4781b7d3aad44b3da8b7fbbf" as any) || "Quest 1";
				case 2: return LangString("quests.775b53f8a4f314b2fd2f0065294be06c" as any) || "Quest 2";
				case 3: return LangString("quests.368404c3833f51f23c4a6459e350e1ed" as any) || "Quest 3";
				case 4: return LangString("quests.b7fd6ea8c08b1a48e5649afbeadce5d2" as any) || "Quest 4";
				case 5: return LangString("quests.b0a57ff6fb5ae8940a910f690b7075e9" as any) || "Quest 5";
				case 6: return LangString("quests.cb879cd60fb8260872b0c62d7e51cd25" as any) || "Quest 6";
				case 7: return LangString("quests.a5302b4a82c8aa53449609bcac427682" as any) || "Quest 7";
				case 8: return LangString("quests.3326a16bf4c8bfb51ef422c3fdda5674" as any) || "Quest 8";
				case 9: return LangString("quests.5f3a0d6b94b7a1610f86a2126a2c3000" as any) || "Quest 9";
				case 10: return LangString("quests.a871b58ed7f0c2d512f91b33b0d6e2f6" as any) || "Quest 10";
				case 500: return LangString("jeffrey.quest_name" as any) || "Jeffrey's Quest";
				case 501: return LangString("quests.826d682d529421937128c6237d5cf1f4" as any) || "Quest 501";
				case 502: return LangString("quests.08c27675a8a81fd01831b41a582d682e" as any) || "Quest 502";
				case 503: return LangString("quests.4452f4bc27dee52330eb97af36511407" as any) || "Quest 503";
				case 504: return LangString("quests.374333332b8b84c9188c48103be3fa5d" as any) || "Quest 504";
				case 505: return LangString("quests.20f77cef83a27b8fb36ecae8cc456960" as any) || "Quest 505";
				case 506: return LangString("quests.eefc6eab6462cae6f8ef3e57c0d46f7c" as any) || "Quest 506";
				default: return "Quest " + questId;
			}
		} catch (error) {
			console.error("Quest localization error", error);
			return "Quest " + questId;
		}
	}

	// Функция для получения переведенного названия задачи
	getTaskName(task: any, taskIndex: number): string {
		const questId = this.questData?.id;
		// Всегда используем конченые ключи локализации, игнорируя предзагруженный текст
		try {
			if (questId === 1) {
				switch(taskIndex) {
					case 0: return LangString("quests.c43ebcdb66faeaef32f9df57a0866c5d" as any) || "Task 1";
					case 1: return LangString("quests.ef0ea73e441ec8e015cead25f8e4676a" as any) || "Task 2";
					case 2: return LangString("quests.df5ad4d55fc8a7754328950f16242197" as any) || "Task 3";
				}
			} else if (questId === 2) {
				switch(taskIndex) {
					case 0: return LangString("quests.8ac41534c9299686c6ab38ecb985373a" as any) || "Task 1";
					case 1: return LangString("quests.06a5c3623b7d6bbbe3f6b6953f4752b7" as any) || "Task 2";
				}
			} else if (questId === 3) {
				switch(taskIndex) {
					case 0: return LangString("quests.de153b42c5e687f20cbfd8e0e8dd92bc" as any) || "Task 1";
					case 1: return LangString("quests.adddde20fa0d77aa69c30f632014139e" as any) || "Task 2";
				}
			} else if (questId === 4) {
				switch(taskIndex) {
					case 0: return LangString("quests.158c7ae8c5a157580a91b035a3d53e43" as any) || "Task 1";
					case 1: return LangString("quests.2e70b5e0ee6b4a59c81f48051462619e" as any) || "Task 2";
					case 2: return LangString("quests.ef5941ca9c6fc2e2398980127f5ef0fc" as any) || "Task 3";
				}
			} else if (questId === 5) {
				switch(taskIndex) {
					case 0: return LangString("quests.23a707e00b32aed82ec49d2893b3a232" as any) || "Task 1";
					case 1: return LangString("quests.f4a8172c29962ec5a2cacf1c919a1cbb" as any) || "Task 2";
				}
			} else if (questId === 6) {
				switch(taskIndex) {
					case 0: return LangString("quests.fae43646b7e5b3a3e78c02655855ca95" as any) || "Task 1";
					case 1: return LangString("quests.f4193865bd85143487f45e166043e5f2" as any) || "Task 2";
				}
			} else if (questId === 7) {
				switch(taskIndex) {
					case 0: return LangString("quests.4412470f1c98d08bf972372b26634a34" as any) || "Task 1";
					case 1: return LangString("quests.9ded420d57215de0f7fa44d26100d6d4" as any) || "Task 2";
				}
			} else if (questId === 8) {
				switch(taskIndex) {
					case 0: return LangString("quests.bf0540f2aa057c3aad9c9461ca653216" as any) || "Task 1";
					case 1: return LangString("quests.3baff17c556539fc3a1baf62ceae96b1" as any) || "Task 2";
				}
			} else if (questId === 9) {
				switch(taskIndex) {
					case 0: return LangString("quests.d75afaaac374117ba54877141f1f3329" as any) || "Task 1";
					case 1: return LangString("quests.2f854f8465370a1520e67da6c9981189" as any) || "Task 2";
				}
			} else if (questId === 500) {
				switch(taskIndex) {
					case 0: return LangString("jeffrey.task_name" as any) || "Task 1";
					case 1: return LangString("jeffrey.task_city" as any) || "Task 2";
					case 2: return LangString("jeffrey.task_jobs" as any) || "Task 3";
				}
			} else if (questId === 501) {
				switch(taskIndex) {
					case 0: return LangString("quests.54ced2ac6e9d5dd17d76632447b24c14" as any) || "Task 1";
					case 1: return LangString("quests.e83489e5fd54aa32e3bcc921f8aeb9b5" as any) || "Task 2";
				}
			} else if (questId === 502) {
				switch(taskIndex) {
					case 0: return LangString("quests.71cec1bb73a1fae0e59b37a7b79a9b12" as any) || "Task 1";
					case 1: return LangString("quests.de623e97df1f1ad50a91d87d95595ad7" as any) || "Task 2";
				}
			} else if (questId === 503) {
				switch(taskIndex) {
					case 0: return LangString("quests.2c01809d9427cb4a800526635cf33501" as any) || "Task 1";
					case 1: return LangString("quests.bee81b3b494ff64fe595c8a0ed5209c7" as any) || "Task 2";
				}
			} else if (questId === 504) {
				switch(taskIndex) {
					case 0: return LangString("quests.f547f06c81d40d4d094d007ec9a35959" as any) || "Task 1";
					case 1: return LangString("quests.497c93f3c2517ef3c93adaee40c034c5" as any) || "Task 2";
					case 2: return LangString("quests.8f8fb06f1d452dc96c62cd6717037f97" as any) || "Task 3";
				}
			} else if (questId === 505) {
				switch(taskIndex) {
					case 0: return LangString("quests.89445e8ee4eb3ec2087a17f647069bcb" as any) || "Task 1";
					case 1: return LangString("quests.ccad73d797fabe1f62448dd5d9956e22" as any) || "Task 2";
				}
			} else if (questId === 506) {
				switch(taskIndex) {
					case 0: return LangString("quests.0f428ff75ae90189f830bb0e10fd059c" as any) || "Task 1";
					case 1: return LangString("quests.dfd16ce9a6d1b92d75e2480da7de5da5" as any) || "Task 2";
				}
			}
			return "Task " + (taskIndex + 1);
		} catch (error) {
			console.error("Task name localization error", error);
			return "Task " + (taskIndex + 1);
		}
	}

	// Функция для получения переведенного описания задачи
	getTaskDesc(task: any, taskIndex: number): string {
		const questId = this.questData?.id;
		// Всегда используем конченые ключи локализации, игнорируя предзагруженный текст
		try {
			if (questId === 1) {
				switch(taskIndex) {
					case 0: return LangString("quests.0d6494b7489a56d7b2624659d31810f0" as any) || "";
					case 1: return LangString("quests.b8defa0a8a7c56f87a272beebb4b480a" as any) || "";
					case 2: return LangString("quests.7cf4723ea1656bb2fe322ef14f239720" as any) || "";
				}
			} else if (questId === 2) {
				switch(taskIndex) {
					case 0: return LangString("quests.611dbfcffdf24540e29df51384ff21be" as any) || "";
					case 1: return LangString("quests.b6d8df9ff0c30b1cb03e8ef7c45a502d" as any) || "";
				}
			} else if (questId === 3) {
				switch(taskIndex) {
					case 0: return LangString("quests.50dbd43cb2e3da891b6deed7a89ba132" as any) || "";
					case 1: return LangString("quests.244ee041ddc3f932bd83791c0b53e17b" as any) || "";
				}
			} else if (questId === 4) {
				switch(taskIndex) {
					case 0: return LangString("quests.a7373552477729686ef62a2bd411c2a2" as any) || "";
					case 1: return LangString("quests.d0318f93938de2ba5b2991921fa50329" as any) || "";
					case 2: return LangString("quests.9b8c44da96917d5d17889552a356af80" as any) || "";
				}
			} else if (questId === 5) {
				switch(taskIndex) {
					case 0: return LangString("quests.fb7e1200624d9147ce2a873a3384e00d" as any) || "";
					case 1: return LangString("quests.490218709050a570e527bb34cd275853" as any) || "";
				}
			} else if (questId === 6) {
				switch(taskIndex) {
					case 0: return LangString("quests.fe04f4e1d6858d8b4eabd6da7b1bc40b" as any) || "";
					case 1: return LangString("quests.821209fb4faa083586c4041e4657c91f" as any) || "";
				}
			} else if (questId === 7) {
				switch(taskIndex) {
					case 0: return LangString("quests.06ca8536e686d9e7a89770c59e1a6c4f" as any) || "";
					case 1: return LangString("quests.4838f7fcdd59d931c7bf69d8ada0ddaa" as any) || "";
				}
			} else if (questId === 8) {
				switch(taskIndex) {
					case 0: return LangString("quests.28aa12a5bc67b8e705e14bb18190d336" as any) || "";
					case 1: return LangString("quests.4ab10ce2acbd68e7bd13bad80f03678d" as any) || "";
				}
			} else if (questId === 9) {
				switch(taskIndex) {
					case 0: return LangString("quests.b256d91b25a48310c20162b34b5d7dd1" as any) || "";
					case 1: return LangString("quests.b832cdf3de57a6688137d1c47732a42b" as any) || "";
				}
			} else if (questId === 500) {
				switch(taskIndex) {
					case 0: return LangString("jeffrey.task_desc" as any) || "";
					case 1: return LangString("jeffrey.city_info" as any) || "";
					case 2: return LangString("jeffrey.jobs_info" as any) || "";
				}
			} else if (questId === 501) {
				switch(taskIndex) {
					case 0: return LangString("quests.78ce14e352805afa2b3ff7160e7e7a07" as any) || "";
					case 1: return LangString("quests.5e58c50f88e16504f68eb653c73d3b38" as any) || "";
				}
			} else if (questId === 502) {
				switch(taskIndex) {
					case 0: return LangString("quests.692d36ee446b063905946ed0f328cf52" as any) || "";
					case 1: return LangString("quests.9933b561ff48cd6748f477857047a1bf" as any) || "";
				}
			} else if (questId === 503) {
				switch(taskIndex) {
					case 0: return LangString("quests.89a2e60cd753bd6f4ea2b64a04ca56db" as any) || "";
					case 1: return LangString("quests.8489f481db5f652e7362905496f5a629" as any) || "";
				}
			} else if (questId === 504) {
				switch(taskIndex) {
					case 0: return LangString("quests.3514d69ae1b17291034c9069a9fda305" as any) || "";
					case 1: return LangString("quests.9f26e85586d404ccbcd558204e44a031" as any) || "";
					case 2: return LangString("quests.9ebc0e99210d402dbd71c6958bfed5b1" as any) || "";
				}
			} else if (questId === 505) {
				switch(taskIndex) {
					case 0: return LangString("quests.01518c01e641e1a98d33b6e5b31e7ac0" as any) || "";
					case 1: return LangString("quests.82d05c80fe39854ec0571c2f03fc3042" as any) || "";
				}
			} else if (questId === 506) {
				switch(taskIndex) {
					case 0: return LangString("quests.0935b19397311fe0c8bb721e44206e00" as any) || "";
					case 1: return LangString("quests.d1c18eb90325475c4cc6eff36ea3aa45" as any) || "";
				}
			}
			return "";
		} catch (error) {
			console.error("Task description localization error", error);
			return "";
		}
	}
	get firstUnfinishedTask() {
		return this.state.data[1].findIndex((q) => !q[0]);
	}

	getStepsToRender(quest: QuestDto): QuestStepDto[] {
		const steps: QuestStepDto[] = [];

		for (let step of quest.steps) {
			if (step.completed && step.notShowIfCompleted) {
				continue;
			}

			steps.push(step);

			if (!step.completed) {
				break;
			}
		}

		return steps;
	}

	render() {
		if (this.state.inpubg) return <></>;
		if (!!this.props.alertsData.questLines) return <></>;
		return (
			<>
				{this.questData && (
					<div className="hud-quest">
						<div className="hud-quest-header">
							<FlagQuest />
							<span>{this.getQuestName()}</span>
						</div>
						<div className="hud-quest-list">
							{this.questData.tasks.map((task, taskid) => {
								// if (!this.state.data[1][taskid]) return <></>;
								return (
									<div key={taskid} className="hud-quest-list-box">
										<div className="hud-quest-list-box-text">
											<span
												className={
													"hud-quest-list-box-text-name " +
													(this.state.data[1][taskid][0]
														? "hud-quest-list-box-text-name-done"
														: null)
												}
											>
												{this.getTaskName(task, taskid)}
											</span>
											{this.firstUnfinishedTask === taskid && task.descTask ? (
												<span className="hud-quest-list-box-text-desc">
													{this.getTaskDesc(task, taskid)}
												</span>
											) : null}
										</div>
										<div
											className={
												"hud-quest-list-box-target " +
												(this.state.data[1][taskid][0]
													? "hud-quest-list-box-target-done"
													: null)
											}
										>
											<Target />
										</div>
									</div>
								);
							})}
						</div>
					</div>
				)}
				{/* { this.questData &&
                <div className="hud-quest-line-wrapper">
                    <div className="title-row">
                        <p className="p-title">{this.getQuestName()}</p>
                        <div className="icon-wrap">
                            <img src={svgs['target']} width="24" height="24"/>
                        </div>
                    </div>
                    <div className="hud-quest-line-wrap">
                        {this.questData.tasks.map((task, taskid) => {
                            // if (!this.state.data[1][taskid]) return <></>;
                            return <div
                                className={"hud-quest-line-item " + (this.state.data[1][taskid][0] ? 'done' : 'not-executed')}>
                                <div className="hud-quest-line-row">
                                    <p className="p-title">{this.getTaskName(task, taskid)}</p>
                                    <div className="icon-wrap">
                                        <img src={svgs['target']} width="24" height="24"/>
                                    </div>
                                </div>
                                {this.firstUnfinishedTask === taskid && task.descTask ? <div className="hud-quest-line-row">
                                    <div className="hint-text">
                                        <p>{this.getTaskDesc(task, taskid)}</p>
                                    </div>
                                    <div className="icon-wrap"></div>
                                </div> : <></>}
                            </div>
                        })}

                    </div>
                </div>
            } */}

				{this.state.advancedQuests &&
					this.state.advancedQuests.map((quest) => {
						// Локализовываем ёбаные название квеста
						const questNameLocalized = (() => {
							try {
								return LangString(quest.questName as any) || quest.questName;
							} catch {
								return quest.questName;
							}
						})();

						return (
							<div className="hud-quest-line-wrapper" key={quest.questName}>
								<div className="title-row">
									<p className="p-title">{questNameLocalized}</p>
									<div className="icon-wrap">
										<img src={svgs["target"]} width="24" height="24" />
									</div>
								</div>

								<div className="hud-quest-line-wrap">
									{this.getStepsToRender(quest).map((step, stepIndex) => {
										// Пытаемся локализовать конченое название шага
										const stepNameLocalized = (() => {
											try {
												return LangString(step.name as any) || step.name;
											} catch {
												return step.name;
											}
										})();

										return (
											<div
												key={stepIndex}
												className={
													"hud-quest-line-item " +
													(step.completed ? "done" : "not-executed")
												}
											>
												<div className="hud-quest-line-row">
													<p className="p-title">{stepNameLocalized}</p>

													{!step.completed &&
														step.count != null &&
														step.countGoal != null && (
															<div className="hud-quest-count-wrap">
																<p>
																	{step.count} / {step.countGoal}
																</p>
															</div>
														)}
												</div>
											</div>
										);
									})}
								</div>
							</div>
						);
					})}
			</>
		);
	}
}

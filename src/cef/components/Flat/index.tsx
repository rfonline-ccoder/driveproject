import { LangString } from "../../modules/lang";
import React, { Component } from "react";
import { CustomEvent } from "../../modules/custom.event";
//import '../../assets/less/uikit.less'
import "./assets/style.less";
const png = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/png/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
import { CEF } from "../../modules/CEF";
import { CustomEventHandler } from "../../../shared/custom.event";
import {
	CONSTRUCTION_HOUSES,
	CONSTRUCTION_MAX,
	CONSTRUCTION_MIN_FOR_START,
	constructionMySessionItem,
	constructionSessionItem,
} from "../../../shared/construction";
import { system } from "../../modules/system";

interface constructionSessionItemCef extends constructionSessionItem {
	inputPass?: string;
}

type FlatType = {
	show: boolean;
	page: number;
	createPass: boolean;
	sessions: constructionSessionItemCef[];
	selectSession: number;
	mySession: { id: number; name: string; status: boolean; owner?: boolean }[];
	mySessionPass?: string;
};
export class Flat extends Component<{}, FlatType> {
	private ev: CustomEventHandler;
	private ev2: CustomEventHandler;
	constructor(props: any) {
		super(props);
		this.state = {
			show: CEF.test,
			page: 0,
			createPass: false,
			sessions: [
				{ id: 1, name: "Player Name", pass: false },
				{ id: 2, name: "Player Name", pass: true },
			],
			selectSession: -1,
			mySession: [
				{ id: 1, name: "Player Name", status: true, owner: true },
				{ id: 2, name: "Player Name2", status: true },
			],
		};

		this.ev = CustomEvent.register(
			"flat:show",
			(sessions: constructionSessionItem[]) => {
				this.setState({
					page: 0,
					sessions,
					show: true,
					mySession: [],
					mySessionPass: null,
				});
			},
		);
		this.ev2 = CustomEvent.register(
			"flat:showmy",
			(mySession: constructionMySessionItem[], mySessionPass: string) => {
				this.setState({
					page: 2,
					sessions: [],
					show: true,
					mySession,
					mySessionPass,
				});
			},
		);
	}
	componentDidMount = () => {};
	componentWillUnmount = () => {
		if (this.ev) this.ev.destroy();
		if (this.ev2) this.ev2.destroy();
	};

	render() {
		if (!this.state.show) return <></>;
		switch (this.state.page) {
			case 0: {
				return (
					<>
						<section className="flat-create-wrapper">
							<i className="fly-ravshan">
								<img src={png["ravshan"]} alt="" />
							</i>
							<h2 className="title-main large">
								{LangString(
									"components.Flat.index.680b9fabb543d7f0e84709bdb84fe6c8",
								)}{" "}
								<span className="thin">
									{LangString(
										"components.Flat.index.c87e791f274e7c6867a53320cd3aabca",
									)}
								</span>
							</h2>
							<p className="desc-main">
								{LangString(
									"components.Flat.index.c489ad2b8e7a6c320551be519b453d8e",
								)}
							</p>
							<div className="fc-wows">
								<div>
									<img src={png["flat-icon-1"]} alt="" />
									<p>
										{LangString(
											"components.Flat.index.4379985799393ca41582c4e7de59b8fe",
										)}
										<br />
										<span>
											${system.numberFormat(CONSTRUCTION_HOUSES[0].reward)}
										</span>
									</p>
								</div>
								<div>
									<img src={png["flat-icon-2"]} alt="" />
									<p>
										{LangString(
											"components.Flat.index.3cb9eb4043d1df318a0110c9ab973eb0",
										)}
										<br />
										<span>
											{LangString(
												"components.Flat.index.8765c63ec97f029d06da8de1a803540b",
											)}
										</span>
									</p>
								</div>
								<div>
									<img src={png["flat-icon-3"]} alt="" />
									<p>
										{LangString(
											"components.Flat.index.957d5286660fdf40edb666b2d7a32de8",
										)}
										<br />
										<span>
											{LangString(
												"components.Flat.index.4e87e6d93a69bf774f00e42c4b0fe774",
											)}
											{CONSTRUCTION_MIN_FOR_START} - {CONSTRUCTION_MAX}{" "}
											{LangString(
												"components.Flat.index.63ca78ab8e8da05770613a31d468c22a",
											)}
										</span>
									</p>
								</div>
							</div>
							<div className="form-create-flat">
								<div className="flex-line mb24">
									<button
										className="main-but"
										onClick={() => {
											CustomEvent.triggerServer(
												"flat:create",
												this.state.createPass,
											);
										}}
									>
										<p>
											{LangString(
												"components.Flat.index.74d5770be97e1fe9222cae0a7bbbb872",
											)}
										</p>
									</button>
									<div className="switch-wrapper flex-line ml32">
										<div className="switch-wrap">
											<input
												type="checkbox"
												id="switch"
												onClick={() => {
													this.setState({ createPass: !this.state.createPass });
												}}
											/>
											<label htmlFor="switch"></label>
										</div>
										<p className="title ml16" style={{ whiteSpace: "nowrap" }}>
											{LangString(
												"components.Flat.index.64bec6d1040ef0477ca0658a0198a5b8",
											)}
										</p>
									</div>
								</div>
								<button
									className="main-but grey"
									onClick={() => {
										this.setState({ page: 1 });
									}}
								>
									<p>
										{LangString(
											"components.Flat.index.2d8507a55b8bed4ee7b64a4d18209112",
										)}
									</p>
								</button>
							</div>
						</section>
					</>
				);
			}
			case 1: {
				return (
					<>
						<section className="flat-create-wrapper">
							<i className="fly-ravshan">
								<img src={png["ravshan"]} alt="" />
							</i>
							<h2 className="title-main large mb50">
								{LangString(
									"components.Flat.index.d345ea0d6309ecbb085bfb2e223a7d3f",
								)}{" "}
								<span className="thin">
									{LangString(
										"components.Flat.index.725439544802e492a1279c40a0cfdca8",
									)}
								</span>
							</h2>
							<div className="flat-list mb32">
								{this.state.sessions.map((data, id) => {
									if (data.pass === true) {
										return (
											<button
												key={id}
												className={`flat-password-wrap${this.state.selectSession === id ? " active" : ""}`}
												onClick={() => {
													this.setState({ selectSession: id });
												}}
											>
												<div className="flat-password-enter">
													<p className="mr24">{data.name}</p>
													<input
														type="password"
														placeholder="****"
														value={data.inputPass ? data.inputPass : ""}
														onChange={(e) => {
															let sessions = this.state.sessions;
															sessions[id].inputPass = e.target.value;
															console.log(e.target.value);
															this.setState({ sessions });
														}}
													/>
												</div>
												<p>{data.name}</p>
											</button>
										);
									}
									return (
										<button
											className={`${this.state.selectSession === id ? "active" : ""}`}
											key={id}
											onClick={() => {
												this.setState({ selectSession: id });
											}}
										>
											<p>{data.name}</p>
										</button>
									);
								})}
							</div>
							<div className="w400">
								<button
									className="main-but"
									onClick={() => {
										if (this.state.selectSession < 0) return;
										CustomEvent.triggerServer(
											"flat:select",
											this.state.sessions[this.state.selectSession].id,
											this.state.sessions[this.state.selectSession].inputPass,
										);
									}}
								>
									<p>
										{LangString(
											"components.Flat.index.c07e5a2e38abc8910aad9fed4216d860",
										)}
									</p>
								</button>
							</div>
						</section>
					</>
				);
			}
			case 2: {
				return (
					<>
						<section className="flat-create-wrapper">
							<i className="fly-ravshan">
								<img src={png["ravshan"]} alt="" />
							</i>
							<h2 className="title-main large mb50">
								{LangString(
									"components.Flat.index.4c150e981e3603216b4e583e54d30cf7",
								)}
								{/*<span className="thin">#234</span>*/}
							</h2>
							{this.state.mySessionPass ? (
								<p className="desc-main">
									{LangString(
										"components.Flat.index.3cbf1a476a43a1ccbe6cfd74c1866736",
									)}{" "}
									{this.state.mySessionPass}
								</p>
							) : (
								""
							)}
							<div className="flat-list mb32">
								{this.state.mySession.map((data) => {
									return (
										<button
											className={
												data.owner
													? data.status
														? "flat-success flat-king"
														: "flat-king"
													: data.status
														? "flat-success"
														: ""
											}
										>
											<p>{data.name}</p>
										</button>
									);
								})}
							</div>
							<div className="w380">
								{!this.state.mySession.find((data) => data.id === CEF.id)
									.status ? (
									<button
										className="main-but green"
										onClick={() => {
											let mySession = this.state.mySession;
											mySession.find((data) => data.id === CEF.id).status =
												true;
											this.setState({ mySession });
											CustomEvent.triggerServer("flat:ready", true);
										}}
									>
										<p>
											{LangString(
												"components.Flat.index.f51d5f34ef23ec1b5f1529dd62ec55cb",
											)}
										</p>
									</button>
								) : (
									<button
										className="main-but grey"
										onClick={() => {
											let mySession = this.state.mySession;
											mySession.find((data) => data.id === CEF.id).status =
												false;
											this.setState({ mySession });
											CustomEvent.triggerServer("flat:ready", false);
										}}
									>
										<p>
											{LangString(
												"components.Flat.index.016d527e1ca2cfbfc8ee2146a461edde",
											)}
										</p>
									</button>
								)}
							</div>
						</section>
					</>
				);
			}
		}
	}
}

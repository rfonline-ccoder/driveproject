import { LangString } from "../../modules/lang";
import React, { Component } from "react";
import { CustomEvent } from "../../modules/custom.event";
import "./assets/style.less";
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/svg/*.svg", { eager: true })).map(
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
import { CEF } from "../../modules/CEF";
import { CustomEventHandler } from "../../../shared/custom.event";
import { CONSTRUCTION_HOUSES } from "../../../shared/construction";

type FlatResType = {
	show: boolean;
	progress: {
		name: string;
		desc: string;
		completed: boolean;
		open: boolean;
		param: number;
	}[];
	setsStatus: Map<number, number>;
	setsCount: Map<number, number>;
	setsTaken: Map<number, number>;
	configid: number;
};
export class FlatRes extends Component<{}, FlatResType> {
	private ev: CustomEventHandler;
	constructor(props: any) {
		super(props);
		(this.state = {
			setsStatus: new Map(),
			setsCount: new Map(),
			setsTaken: new Map(),
			configid: 0,
			show: CEF.test,
			progress: [
				{
					name: LangString(
						"components.Flat.flatres.7b19923df9b5cc1c3768fba2b394e993",
					),
					desc: LangString(
						"components.Flat.flatres.c08eda419aea417419eae5515a5175cb",
					),
					completed: true,
					open: true,
					param: 6,
				},
				{
					name: LangString(
						"components.Flat.flatres.491f577e93e94b29e30dad2d3bcc97b2",
					),
					desc: LangString(
						"components.Flat.flatres.5b0a87389992c37b48ec7c9e08c566bd",
					),
					completed: false,
					open: true,
					param: null,
				},
				{
					name: LangString(
						"components.Flat.flatres.05145dd22deddc6bdd456a0e8efff1fb",
					),
					desc: LangString(
						"components.Flat.flatres.c958aaff969e9b01417233889600befe",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.0fc46359098b18a7e7eeb6a7499555e8",
					),
					desc: LangString(
						"components.Flat.flatres.14ce8ca49974c630b0f153fd4e97ed8a",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.c58fb5d0ec2541bcfba0aba53cde8683",
					),
					desc: LangString(
						"components.Flat.flatres.df6cf80f9c8eb2c28a5b86088089b9d6",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.4631362e347889fe3de69d3e403f5284",
					),
					desc: LangString(
						"components.Flat.flatres.8c636fba401a0bf52fd938058860f533",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.a73d4bd701a26b70a461009532f4d4b2",
					),
					desc: LangString(
						"components.Flat.flatres.1c521ce11009530fc817e4d033c5f59a",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.458bccd3ad736ef9af1fede1a76242a5",
					),
					desc: LangString(
						"components.Flat.flatres.402daa320a34292a5bc5c8b6c618f396",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.46d39d23e6e669911129dff3aaee6c38",
					),
					desc: LangString(
						"components.Flat.flatres.154b60df4e4a4ca9ed7f33fc93f9128f",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.592349d10c0cae8de69b09d47535fcae",
					),
					desc: LangString(
						"components.Flat.flatres.fff64f4ea4f6a4a95dc6edb6f8ed8378",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.8c503d835ce42af10f158215ce7bd5aa",
					),
					desc: LangString(
						"components.Flat.flatres.3b9c4657e298e544edf4e3a70839cc3c",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.722ffffc1051ddc697dabc25ab587547",
					),
					desc: LangString(
						"components.Flat.flatres.7d384022e6eae37929c2cc7279de4de6",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.2b1b9ed268f3a771216099403a28ef38",
					),
					desc: LangString(
						"components.Flat.flatres.fe0ceb18ed17829ef3e44095f5fd3fe7",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.bbf1fd9079748180f6bcb07cddd0724d",
					),
					desc: LangString(
						"components.Flat.flatres.cba9eef90901de5ade2913a837681ba8",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.8941f438ade497c8fe8d656a226e8227",
					),
					desc: LangString(
						"components.Flat.flatres.a6807304c534f7445cf12437a15b3db2",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.3dabbebb6fcf505966fdb96ec1f179da",
					),
					desc: LangString(
						"components.Flat.flatres.6e43394056c61cb5c9e78a30ee3e308b",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.c7c27be01ddc1facb7119e7b75596c17",
					),
					desc: LangString(
						"components.Flat.flatres.2b82baa34670a624bc4acb38ee430278",
					),
					completed: false,
					open: false,
					param: 3,
				},
				{
					name: LangString(
						"components.Flat.flatres.4b0d2801e21625836ea64fc00b90ef84",
					),
					desc: LangString(
						"components.Flat.flatres.078104043a75065d70b7bacaf76139ed",
					),
					completed: false,
					open: false,
					param: 3,
				},
			],
		}),
			(this.ev = CustomEvent.register(
				"flat:res",
				(
					setsStatus: [number, number][],
					setsCount: [number, number][],
					setsTaken: [number, number][],
					configid,
				) => {
					let status = new Map<number, number>();
					let count = new Map<number, number>();
					let taken = new Map<number, number>();
					setsStatus.map(([key, value]) => status.set(key, value));
					setsCount.map(([key, value]) => count.set(key, value));
					setsTaken.map(([key, value]) => taken.set(key, value));
					this.setState({
						setsStatus: status,
						setsCount: count,
						setsTaken: taken,
						show: true,
						configid,
					});
				},
			));
	}
	get config() {
		return CONSTRUCTION_HOUSES[this.state.configid];
	}
	componentDidMount = () => {};
	componentWillUnmount = () => {
		if (this.ev) this.ev.destroy();
	};
	progress = (params: number, max: number) => {
		let param = [];
		for (let l = 0; l < max; l++) {
			if (l >= params) param.push(<i key={l} />);
			else param.push(<i key={l} className="active" />);
		}
		return param;
	};
	render() {
		if (!this.state.show) return <></>;
		return (
			<>
				<section className="section-repair-flat">
					<button
						className="normalize-button"
						onClick={() => {
							CustomEvent.triggerServer("flat:leave");
							CEF.gui.setGui(null);
						}}
					>
						<img src={svg["exit"]} alt="" />
						<p>
							{LangString(
								"components.Flat.flatres.b0f27a33fee85f5939f554bad7e85957",
							)}
						</p>
					</button>
					<div className="rfl-title">
						<p className="font60 fontw200 mb24 ln-1">
							<span className="fontw600">
								{LangString(
									"components.Flat.flatres.5a6736630517973831e36cd39a73a88d",
								)}
							</span>
							<br />
							{LangString(
								"components.Flat.flatres.e74854f09f8118e391d58a20a65a4d10",
							)}
						</p>
						<p className="font18 fontw300 ln-1-8 op7">
							{LangString(
								"components.Flat.flatres.aae99ca31809596594796f35134f0e6c",
							)}
						</p>
					</div>
					<div className="flat-steps-wrapper">
						{this.config.sets.map((set, id) => {
							const completed = !this.state.setsCount.get(id);
							if (completed) return <></>;
							const group = set[8] || 1;
							const open =
								!this.state.setsTaken.get(id) &&
								!this.config.sets.find(
									(q, s) => q[8] + 1 === group && this.state.setsCount.get(s),
								);
							const defaultCount = set[7] || 1;
							const param = this.state.setsCount.get(id) || 0;
							const name = set[5];

							return (
								<div
									className={completed ? "completed" : open ? "active" : "lock"}
									key={`set_show_${id}`}
									onClick={() => {
										if (!completed && open) {
											CustomEvent.triggerServer("flat:get", id);
											setTimeout(() => {
												CEF.gui.setGui(null);
											}, 1000);
										}
									}}
								>
									<p className="font40 fontw600 mr32 rfl-count">{id + 1}.</p>
									<div className="rfl-step-image">
										<p className="font12">{name}</p>
										<img src={png[set[0]]} alt="" />
									</div>
									<div className="rfl-step-levels">
										{param ? this.progress(param, defaultCount) : null}
									</div>
									<p className="font18 fontw400 ln-1-4 ml32">{name}</p>
								</div>
							);
						})}

						{this.config.sets.map((set, id) => {
							const completed = !this.state.setsCount.get(id);
							if (!completed) return <></>;
							const group = set[8] || 1;
							const open =
								!this.state.setsTaken.get(id) &&
								!this.config.sets.find(
									(q, s) => q[8] + 1 === group && this.state.setsCount.get(s),
								);
							const defaultCount = set[7] || 1;
							const param = this.state.setsCount.get(id) || 0;
							const name = set[5];

							return (
								<div
									className={completed ? "completed" : open ? "active" : "lock"}
									key={`set_show_${id}`}
									onClick={() => {
										if (!completed && open) {
											CustomEvent.triggerServer("flat:get", id);
											setTimeout(() => {
												CEF.gui.setGui(null);
											}, 1000);
										}
									}}
								>
									<p className="font40 fontw600 mr32 rfl-count">{id + 1}.</p>
									<div className="rfl-step-image">
										<p className="font12">{name}</p>
										<img src={png[set[0]]} alt="" />
									</div>
									<div className="rfl-step-levels">
										{param ? this.progress(param, defaultCount) : null}
									</div>
									<p className="font18 fontw400 ln-1-4 ml32">{name}</p>
								</div>
							);
						})}
					</div>
					<i className="fly-hummers">
						<img src={png["fly-blur-hummers"]} alt="" />
					</i>
					<i className="fly-hummer">
						<img src={png["hummer"]} alt="" />
					</i>
				</section>
			</>
		);
	}
}

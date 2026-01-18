import { LangString } from "../../modules/lang";
import React, { Component } from "react";

const images = Object.fromEntries(
	Object.entries(import.meta.glob("./imgs/*.jpg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.jpg$/)[1];
			return [name, value.default];
		},
	),
);
import art from "./imgs/autoschool-art.png";

interface QuestionsProps {
	list: any[];
	num: number;
	confirm(ans: number, callback: Function): void;
}
interface QuestionsState {
	ans: number;
	isNew: boolean;
}

class Questions extends Component<QuestionsProps, QuestionsState> {
	constructor(props: QuestionsProps) {
		super(props);

		this.state = {
			ans: null,
			isNew: false,
		};
	}

	ansClick = (ans: number) => {
		this.setState({ ans, isNew: false });
	};

	render() {
		const i = this.props.num - 1;
		const list = this.props.list;
		return (
			<div className="autoschool_question">
				<div className="autoschool_questions">
					<h5 style={{ fontWeight: 800 }}>
						{LangString(
							"components.DrivingSchool.Questions.6b98892602b05a8a0994fadaeae7f077",
						)}{" "}
						{i + 1}/{list.length}
					</h5>
					<h5 style={{ fontSize: "1.8vh" }}>{list[i].text}</h5>
					<div
						style={{
							marginBottom: "2vh",
							borderRadius: "6px",
							maxHeight: "18vh",
							width: "50vh",
							overflow: "hidden",
							display: "flex",
							justifyContent: "center",
							alignItems: "flex-start",
						}}
					>
						{list[i].img ? (
							<img src={images[list[i].img]} />
						) : (
							<img src={images["question"]} alt="" />
						)}
					</div>
					{list[i].ans.map((data: string, idx: number) => {
						return (
							<div
								key={idx}
								onClick={() => this.ansClick(idx + 1)}
								className={`autoschool_list${this.state.ans == idx + 1 ? " alist_actv" : ""}`}
							>
								{data}
							</div>
						);
					})}
					<div
						style={{ marginTop: "3vh" }}
						className="autoschool_key"
						onClick={() =>
							this.props.confirm(this.state.ans, () =>
								this.setState({ isNew: true, ans: null }),
							)
						}
					>
						{i + 1 != list.length
							? LangString(
									"components.DrivingSchool.Questions.9f39c2156a874f840326c4dff68a46cf",
								)
							: LangString(
									"components.DrivingSchool.Questions.cdea35992a1c1f9d797810a1451ebcdf",
								)}
					</div>
				</div>
			</div>
		);
	}
}

export default Questions;

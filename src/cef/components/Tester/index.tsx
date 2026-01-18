import { LangString } from "../../modules/lang";

export class Tester extends Component<any, any> {
	constructor(props: any) {
		super(props);
		this.state = {
			questions: [],
			currentQuestion: 0,
			selectedAnswer: null,
			score: 0,
			showResult: false,
		};
	}

	render() {
		return (
			<div className="tester-app">
				<div className="tester-content">
					<div className="tester-header">
						<h1>{LangString("tester_title")}</h1>
						<p>{LangString("tester_description")}</p>
					</div>
					<div className="tester-body">
						{!this.state.showResult ? (
							<div className="question-container">
								<div className="question-progress">
									<span>{LangString("tester_question")} {this.state.currentQuestion + 1} / {this.state.questions.length}</span>
								</div>
								<div className="question-text">
									<h2>{this.state.questions[this.state.currentQuestion]?.question}</h2>
								</div>
								<div className="answers-list">
									{this.state.questions[this.state.currentQuestion]?.answers.map((answer, index) => (
										<button
											key={index}
											className={`answer-btn ${this.state.selectedAnswer === index ? 'selected' : ''}`}
											onClick={() => this.setState({ selectedAnswer: index })}
										>
											{answer}
										</button>
									))}
								</div>
								<div className="question-controls">
									<button
										onClick={this.nextQuestion}
										disabled={this.state.selectedAnswer === null}
										className="next-btn"
									>
										{this.state.currentQuestion === this.state.questions.length - 1 
											? LangString("tester_finish") 
											: LangString("tester_next")
										}
									</button>
								</div>
							</div>
						) : (
							<div className="result-container">
								<h2>{LangString("tester_result")}</h2>
								<div className="score">
									{LangString("tester_score")}: {this.state.score} / {this.state.questions.length}
								</div>
								<button onClick={this.restart} className="restart-btn">
									{LangString("tester_restart")}
								</button>
							</div>
						)}
					</div>
				</div>
			</div>
		);
	}
} 
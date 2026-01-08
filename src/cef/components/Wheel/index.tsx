import { LangString } from "../../modules/lang";

export class Wheel extends Component<any, any> {
	constructor(props: any) {
		super(props);
		this.state = {
			status: true,
			section: 0,
			sum: 0,
			bet: 0,
			error: "",
		};
	}

	render() {
		return (
			<div className="wheel-app">
				<div className="wheel-content">
					<div className="wheel-header">
						<h1>{LangString("wheel_title")}</h1>
						<p>{LangString("wheel_description")}</p>
					</div>
					<div className="wheel-body">
						<div className="wheel-container">
							<div className="wheel-pointer"></div>
							<div className="wheel-circle">
								{this.state.sections.map((section, index) => (
									<div
										key={index}
										className={`wheel-section section-${index}`}
										style={{
											transform: `rotate(${(360 / this.state.sections.length) * index}deg)`,
										}}
									>
										<span>{section.value}</span>
									</div>
								))}
							</div>
						</div>
						<div className="wheel-controls">
							<div className="wheel-bet">
								<label>{LangString("wheel_bet_amount")}</label>
								<input
									type="number"
									value={this.state.bet}
									onChange={(e) => this.setState({ bet: Number(e.target.value) })}
									min="1"
									max="10000"
								/>
							</div>
							<button
								onClick={this.spin}
								disabled={!this.state.status}
								className="wheel-spin-btn"
							>
								{this.state.status ? LangString("wheel_spin") : LangString("wheel_spinning")}
							</button>
						</div>
						{this.state.error && (
							<div className="wheel-error">
								{this.state.error}
							</div>
						)}
					</div>
				</div>
			</div>
		);
	}
} 
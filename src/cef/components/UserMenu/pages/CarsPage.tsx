import React, { Component } from "react";
import "./CarsPage.less";

interface CarsPageProps {
	playerData: any;
}

interface CarsPageState {
	input: string;
	selectDataCar: number;
	selected: number;
}

interface CarSpecificationProps {
	type: string;
	description: string;
}

const CarSpecification: React.FC<CarSpecificationProps> = ({ type, description }) => {
	return (
		<div className="car_specification-wrapper">
			<div className="header">{type}</div>
			<div className="value">
				<div className="icon"></div>
				<div className="text">{description}</div>
			</div>
		</div>
	);
};

export class CarsPage extends Component<CarsPageProps, CarsPageState> {
	constructor(props: CarsPageProps) {
		super(props);
		this.state = {
			input: "",
			selectDataCar: 0,
			selected: 0,
		};
	}

	componentDidMount() {
		document.addEventListener("keyup", this.handleKeyUp);
	}

	componentWillUnmount() {
		document.removeEventListener("keyup", this.handleKeyUp);
	}

	handleKeyUp = (event: KeyboardEvent) => {
		switch (event.keyCode) {
			case 66: // B
				this.setState({ selectDataCar: 0 });
				break;
			case 78: // N
				this.setState({ selectDataCar: 1 });
				break;
		}
	};

	get carsFilter() {
		const { playerData } = this.props;
		const { input } = this.state;
		return (playerData?.cars || []).filter((x: any) =>
			x.name?.toLowerCase().includes(input.toLowerCase()),
		);
	}

	render() {
		const { selectDataCar, selected, input } = this.state;
		const cars = this.carsFilter;
		const selectedCar = cars[selected];

		return (
			<div className="panelMenu_conteiner_content-cars">
				<div className="panelMenu_conteiner_content-cars_main">
					<div className="panelMenu_conteiner_content-cars_main-header">
						<div className="panelMenu_conteiner_content-cars_main-header_input">
							<svg
								width="1.6vh"
								height="1.8vh"
								viewBox="0 0 16 18"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M15.6356 15.7789L11.7529 11.6946C12.7516 10.4962 13.2989 8.97915 13.2982 7.41187C13.2982 3.73857 10.3434 0.75 6.7116 0.75C3.07981 0.75 0.125 3.73857 0.125 7.41187C0.125 11.0852 3.07981 14.0737 6.7116 14.0737C8.07503 14.0737 9.3743 13.6578 10.4851 12.8682L14.3973 16.9835C14.5608 17.1553 14.7808 17.25 15.0164 17.25C15.2395 17.25 15.4512 17.164 15.6118 17.0076C15.7758 16.8477 15.8704 16.6285 15.8748 16.3982C15.8793 16.1679 15.7933 15.9451 15.6356 15.7789ZM6.7116 2.48788C9.39607 2.48788 11.58 4.69672 11.58 7.41187C11.58 10.127 9.39607 12.3359 6.7116 12.3359C4.02713 12.3359 1.84324 10.127 1.84324 7.41187C1.84324 4.69672 4.02713 2.48788 6.7116 2.48788Z"
									fill="white"
									fillOpacity="0.5"
								/>
							</svg>
							<input
								type="text"
								value={input}
								onChange={(e) => this.setState({ input: e.target.value })}
								placeholder="Поиск"
							/>
						</div>
					</div>
					<div className="panelMenu_conteiner_content-cars_main-cars">
						{cars.map((item: any, index: number) => (
							<div
								key={index}
								className={`panelMenu_conteiner_content-cars_main-cars_item ${
									selected === index ? "active" : ""
								}`}
								onClick={() => this.setState({ selected: index })}
							>
								<div className="panelMenu_conteiner_content-cars_main-cars_item-image">
									<div className="panelMenu_conteiner_content-cars_main-cars_item-text__inner">
										<p>{item?.number || "—"}</p>
										{item?.type === "electro" && (
											<div className="panelMenu_conteiner_content-cars_main-cars_item-text__inner-type">
												<svg
													width="1vh"
													height="1.9vh"
													viewBox="0 0 10 19"
													fill="none"
													xmlns="http://www.w3.org/2000/svg"
												>
													<path
														d="M0.948673 11.3792C0.221334 11.3792 -0.234651 10.5998 0.12621 9.97342L5.44648 0.738628C5.71306 0.275916 6.42753 0.541259 6.32215 1.06384L5.00001 7.62085H9.05133C9.77867 7.62085 10.2347 8.40021 9.87379 9.02659L4.55353 18.2614C4.28696 18.7241 3.57249 18.4587 3.67786 17.9362L5.00001 11.3792H0.948673Z"
														fill="#45B2EF"
													/>
												</svg>
												Electro
											</div>
										)}
									</div>
									<img
										src={`https://cdn.majestic-files.com/img/vehicles/${item?.model || "supervolito"}.png`}
										alt=""
									/>
								</div>
								<div className="panelMenu_conteiner_content-cars_main-cars_item-text">
									<span>{item?.name || "Неизвестная машина"}</span>
								</div>
							</div>
						))}
					</div>
				</div>

				{selectedCar && (
					<div className="panelMenu_conteiner_content-cars_info">
						<img
							src={`https://cdn.majestic-files.com/img/vehicles/${selectedCar?.model || "supervolito"}.png`}
							alt=""
						/>
						<span>{selectedCar?.name}</span>
						<div className="panelMenu_conteiner_content-cars_info-switchPage">
							<div
								className={`panelMenu_conteiner_content-cars_info-switchPage__item ${
									selectDataCar === 0 ? "active" : ""
								}`}
								onClick={() => this.setState({ selectDataCar: 0 })}
							>
								<a>
									<span>B</span>
								</a>
								<p>Технический тюнинг</p>
							</div>
							<div
								className={`panelMenu_conteiner_content-cars_info-switchPage__item ${
									selectDataCar === 1 ? "active" : ""
								}`}
								onClick={() => this.setState({ selectDataCar: 1 })}
							>
								<a>
									<span>N</span>
								</a>
								<p>Состояние транспорта</p>
							</div>
						</div>
						<div className="panelMenu_conteiner_content-cars_info-specs">
							{(selectDataCar === 0
								? selectedCar?.spec
								: selectedCar?.eng
							)?.map((el: any, index: number) => (
								<CarSpecification
									key={index}
									type={el?.title}
									description={el?.description}
								/>
							))}
						</div>
					</div>
				)}
			</div>
		);
	}
}


import React, { Component } from "react";
import "./CasesPage.less";

interface CasesPageProps {
	playerData: any;
	onAction: (data: any) => void;
}

interface CasesPageState {
	filter: string;
	selectedCase: any;
}

interface CaseItemProps {
	id: number;
	count: number;
	name: string;
	price: number;
	image: string;
	onClick: () => void;
}

const CaseItem: React.FC<CaseItemProps> = ({
	id,
	count,
	name,
	price,
	image,
	onClick,
}) => {
	return (
		<div className="case-wrapper" onClick={onClick}>
			<div className="count">
				У вас: <span>{count}</span>
			</div>
			<div className="img">
				<img src={image} alt="" />
			</div>
			<div className="footer">
				<div className="name">{name}</div>
				<div className="price">
					{price}
					<img className="price-img" src="./assets/coin.svg" alt="" />
				</div>
			</div>
		</div>
	);
};

export class CasesPage extends Component<CasesPageProps, CasesPageState> {
	constructor(props: CasesPageProps) {
		super(props);
		this.state = {
			filter: "",
			selectedCase: null,
		};
	}

	get getFilteredCases() {
		const { playerData } = this.props;
		const { filter } = this.state;
		const filterLowerCase = filter.toLowerCase();

		return (playerData?.cases || []).filter((el: any) => {
			if (!filterLowerCase) {
				return true;
			}
			return el?.name?.toLowerCase().includes(filterLowerCase);
		});
	}

	selectCase = (caseItem: any) => {
		this.setState({ selectedCase: caseItem });
		// Переход на страницу открытия кейса
		if (window.mp) {
			window.mp.trigger("client.gameMenu.openCase", caseItem.id);
		}
	};

	render() {
		const { filter } = this.state;
		const filteredCases = this.getFilteredCases;

		return (
			<div className="cases">
				<div className="search">
					<img
						className="search-img"
						src="../../../../assets/shop/search.svg"
						alt=""
					/>
					<input
						className="search-input"
						type="text"
						value={filter}
						onChange={(e) => this.setState({ filter: e.target.value })}
						placeholder="Поиск"
					/>
				</div>
				<div className="list">
					{filteredCases.map((caseItem: any, index: number) => (
						<CaseItem
							key={index}
							id={caseItem.id}
							count={caseItem.count || 0}
							name={caseItem.name}
							price={caseItem.price}
							image={caseItem.img}
							onClick={() => this.selectCase(caseItem)}
						/>
					))}
				</div>
			</div>
		);
	}
}


import React, { Component } from "react";
import "./FaqPage.less";

interface FaqPageProps {
	faqData: any;
}

interface FaqPageState {
	selectedSection: string;
}

export class FaqPage extends Component<FaqPageProps, FaqPageState> {
	constructor(props: FaqPageProps) {
		super(props);
		this.state = {
			selectedSection: "general",
		};
	}

	sections = [
		{ id: "general", name: "Общий" },
		{ id: "donate", name: "Пожертвовать" },
		{ id: "licenses", name: "Лицензии" },
		{ id: "transport", name: "Транспорт" },
		{ id: "companies", name: "Компании" },
		{ id: "crime", name: "Преступление" },
		{ id: "government", name: "Государственные фракции" },
		{ id: "banks", name: "Банки и налоги" },
		{ id: "phone", name: "Телефон" },
	];

	render() {
		const { selectedSection } = this.state;

		return (
			<div className="faq">
				<div className="faq-header">
					<div className="faq-header-title">Помощь</div>
				</div>
				<div className="faq-content">
					<div className="faq-content-sections">
						{this.sections.map((section) => (
							<div
								key={section.id}
								className={`faq-content-sections-item ${
									selectedSection === section.id ? "active" : ""
								}`}
								onClick={() => this.setState({ selectedSection: section.id })}
							>
								{section.name}
							</div>
						))}
					</div>
					<div className="faq-content-info">
						<div className="faq-content-info-text">
							Раздел "{this.sections.find((s) => s.id === selectedSection)?.name}" (в разработке)
						</div>
					</div>
				</div>
			</div>
		);
	}
}


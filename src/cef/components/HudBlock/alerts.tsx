import "./alert.less";
import React, { Component } from "react";
import $ from "jquery";
const svgs = Object.fromEntries(
	Object.entries(import.meta.glob("./images/svg/*.svg", { eager: true })).map(
		([key, value]: [string, any]) => {
			const name = key.match(/\/([^/]+)\.svg$/)?.[1];
			return [name, (value as any).default];
		},
	),
);
import { CustomEvent } from "../../modules/custom.event";
import { CustomEventHandler } from "../../../shared/custom.event";
import { CEF } from "../../modules/CEF";
import { LangString } from "../../modules/lang";
const images = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../modules/Alert/images/*.png", { eager: true }),
	).map(([key, value]: [string, any]) => {
		const name = key.match(/\/([^/]+)\.png$/)?.[1];
		return [name, (value as any).default];
	}),
);
// @ts-ignore
import ProgressBar from "progressbar.js";
import Succesfully from "./images/svg/Succesfully";
import Warning from "./images/svg/Warning";
import Error from "./images/svg/Error";

export class HudAlertsClass extends Component<
	{},
	{
		ids: number;
		style: React.CSSProperties;
		alerts: {
			ids: number;
			text: string;
			title: string;
			img: string;
			time: number;
			timeCurrent: number;
			type: "alert" | "info" | "warning" | "success" | "error";
			progress: any;
		}[];
		requests: {
			id: number;
			text: string;
			time: number;
			timeCurrent: number;
			progress: any;
		}[];
	}
> {
	ev: CustomEventHandler;
	ev1: CustomEventHandler;
	ev2: CustomEventHandler;
	constructor(props: any) {
		super(props);

		this.state = {
			style: {},
			ids: 0,
			alerts: [],
			requests: [],
		};

		this.ev = CustomEvent.register(
			"cef:alert:setAlert",
			(
				type: "alert" | "info" | "warning" | "success" | "error",
				text: string,
				img: string,
				time = 5000,
				title?: string,
			) => {
				if (!CEF.id || CEF.gui.currentGui === "personage") return;
				
				if (!text || typeof text !== 'string' || text.trim() === "") {
					console.warn(LangString("quest.error.empty_notification" as any), { type, text, img, title });
					return;
				}

				const cleanText = text.trim();
				if (cleanText.length === 0) {
					console.warn(LangString("quest.error.empty_notification" as any), { type, text, img, title });
					return;
				}

				const alert = {
					ids: Date.now() + Math.random(),
					type,
					text: cleanText,
					img: img || "",
					time: time,
					timeCurrent: 0,
					progress: null as any,
					title: title || LangString(`components.HudBlock.alerts.${type}` as any) || type.toUpperCase(),
				};

				const alerts = [...this.state.alerts];
				const old = alerts.find(
					(q) =>
						q.text === cleanText &&
						q.title === alert.title &&
						q.type === type &&
						q.img === (img || ""),
				);
				if (old) {
					old.time = Math.max(old.time, time);
					old.timeCurrent = 0;
				} else {
					alerts.push(alert);
				}
				this.setState({ alerts });
			},
		);

		this.ev1 = CustomEvent.register(
			"dialog:accept",
			(
				id: number,
				type: "big" | "small",
				text: string,
				time: number = 5000,
			) => {
				if (type !== "small") return;
				const requests = [...this.state.requests];
				requests.push({ id, text, time, timeCurrent: 0, progress: null });
				this.setState({ requests });
			},
		);

		setInterval(() => {
			let alerts = [...this.state.alerts];
			alerts.map((alert, ids) => {
				alert.timeCurrent += 100;
				alert.timeCurrent = Math.min(alert.timeCurrent, alert.time);
				if (alert.timeCurrent >= alert.time) {
					alerts.splice(ids, 1);
				}
			});

			const requests = [...this.state.requests];
			requests.map((request, ids) => {
				request.timeCurrent += 100;
				request.timeCurrent = Math.min(request.timeCurrent, request.time);
				if (request.timeCurrent >= request.time) {
					requests.splice(ids, 1);
					CustomEvent.triggerClient("dialog:accept:status", request.id, false);
				}
			});
			this.setState({ alerts, requests });
		}, 100);
	}

	insertBreaks = (text: string, interval: number = 35) => {
		let result = [];
		for (let i = 0; i < text.length; i += interval) {
			result.push(text.slice(i, i + interval), <br key={i} />);
		}
		return result;
	};

	componentWillUnmount() {
		if (this.ev) this.ev.destroy();
		if (this.ev1) this.ev1.destroy();
		if (this.ev2) this.ev2.destroy();
	}

	render() {
		return (
			<div className="hud-notifications">
				{this.state.alerts.map((alert) => {
					// Дополнительная проверка при рендере
					if (!alert.text || typeof alert.text !== 'string' || alert.text.trim() === "") {
						console.warn(LangString("quest.error.empty_notification" as any), alert);
						return null;
					}
					
					return (
						<div
							key={alert.ids}
							className={`hud-notifications-alert hud-notifications-alert-${alert.type}`}
						>
							<div className="hud-notifications-alert-icon">
								{alert.type == "success" ? (
									<Succesfully />
								) : alert.type == "warning" ? (
									<Warning />
								) : alert.type == "error" ? (
									<Error />
								) : null}
							</div>
							<div className="hud-notifications-alert-text">
								<span>{LangString(`components.HudBlock.alerts.${alert.type}`) || alert.type.toUpperCase()}</span>
								<span>{this.insertBreaks(alert.text)}</span>
							</div>
						</div>
					);
				})}

				{this.state.requests.map((request, id) => {
					// Дополнительная проверка при рендере
					if (!request.text || typeof request.text !== 'string' || request.text.trim() === "") {
						console.warn(LangString("quest.error.empty_notification" as any), request);
						return null;
					}
					
					return (
						<div key={request.id} className="hud-notifications-request">
							<div className="hud-notifications-request-buttons">
								<div
									className="hud-notifications-request-button"
									onClick={(e) => {
										e.preventDefault();
										const requests = [...this.state.requests];
										const ids = requests.findIndex((q) => q.id === request.id);
										CustomEvent.triggerClient(
											"dialog:accept:status",
											request.id,
											true,
										);
										requests.splice(ids, 1);
										this.setState({ requests });
									}}
								>
									<Succesfully />
								</div>
								<div
									className="hud-notifications-request-button"
									onClick={(e) => {
										e.preventDefault();
										const requests = [...this.state.requests];
										const ids = requests.findIndex((q) => q.id === request.id);
										CustomEvent.triggerClient(
											"dialog:accept:status",
											request.id,
											false,
										);
										requests.splice(ids, 1);
										this.setState({ requests });
									}}
								>
									<Error />
								</div>
							</div>
							<div className="hud-notifications-request-text">
								<span>{LangString("components.HudBlock.alerts.trade_offer")}</span>
								<span>{request.text}</span>
							</div>
						</div>
					);
				})}
			</div>
		);
	}
}

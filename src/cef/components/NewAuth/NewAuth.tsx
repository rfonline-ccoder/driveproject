import React from "react";
import "./assets/auth.less";
import eye from "./assets/openeye.svg";
//import svgs from "./assets/*.svg";

const svgs = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
import colse_eye from "./assets/closeeye.svg";
import { CustomEvent } from "./../../modules/custom.event";
import { CEF } from "../../modules/CEF";
import { personageLoginData } from "../../../shared/login.state";
import NewPersonage from "./NewPersonage";
import { CustomEventHandler } from "../../../shared/custom.event";
import { registerDebugPage } from "../../modules/dev.mode";

interface GetError {
	type: number;
	message: string;
}

interface GetShow {
	type: number;
}

const TYPE_HIDE = 0;
const TYPE_REG = 1;
const TYPE_LOGIN = 2;
const TYPE_SELECT_CHARACTER = 3;
const TYPE_EMAIL = 4;
const ERROR_LOGIN = 1;
const ERROR_PASS = 2;
const ERROR_REGLOGIN = 3;
const ERROR_REGPASS = 4;
const ERROR_REGREPEAT = 5;
const ERROR_REGMAIL = 6;
const ERROR_RESTORE = 8;
const ERROR_PASS_NO_MATCH = 7;
const INPUT_TYPE_LOGIN = 1;
const INPUT_TYPE_PASS = 2;
const INPUT_TYPE_REGLOGIN = 3;
const INPUT_TYPE_REGPASS = 4;
const INPUT_TYPE_REGREPEAT = 5;
const INPUT_TYPE_REGMAIL = 6;
const INPUT_TYPE_RESTORE = 7;

export default class NewAuth extends React.Component<
	{},
	{
		show: boolean;
		type: number;
		login: string;
		pass: string;
		passType: boolean;
		reg_login: string;
		reg_pass: string;
		reg_repeat: string;
		reg_mail: string;
		restore: string;
		restoreCode?: string;
		openEye: number;
		login_error: string;
		pass_error: string;
		login_error_text: string;
		pass_error_text: string;
		login_error_anim: boolean;
		pass_error_anim: boolean;
		passType_before: boolean;
		reg_login_error: string;
		reg_pass_error: string;
		reg_login_error_text: string;
		reg_pass_error_text: string;
		reg_login_error_anim: boolean;
		reg_pass_error_anim: boolean;
		reg_repeat_error: string;
		reg_email_error: string;
		reg_repeat_error_text: string;
		reg_email_error_text: string;
		reg_repeat_error_anim: boolean;
		reg_email_error_anim: boolean;
		restore_error: string;
		restore_error_text: string;
		restore_error_anim: boolean;
		page_loading: boolean;
		characters: personageLoginData[];
		donate?: number;
		online?: number;
		isSending: false; // новое состояние
	}
> {
	loginGet: CustomEventHandler;
	onlineGet: CustomEventHandler;
	authRequest: CustomEventHandler;

	constructor(props: any) {
		super(props);
		this.state = {
			show: true,
			type: CEF.gui.currentGui === "reg" ? 1 : 2,
			login: "",
			pass: "",
			passType: false,
			reg_login: "",
			reg_pass: "",
			reg_repeat: "",
			reg_mail: "",
			restore: "",
			openEye: -1,
			login_error: null,
			pass_error: null,
			login_error_text: null,
			pass_error_text: null,
			login_error_anim: false,
			pass_error_anim: false,
			passType_before: false,
			reg_login_error: null,
			reg_pass_error: null,
			reg_login_error_text: null,
			reg_pass_error_text: null,
			reg_login_error_anim: false,
			reg_pass_error_anim: false,
			reg_repeat_error: null,
			reg_email_error: null,
			reg_repeat_error_text: null,
			reg_email_error_text: null,
			reg_repeat_error_anim: false,
			reg_email_error_anim: false,
			restore_error: null,
			restore_error_text: null,
			restore_error_anim: false,
			page_loading: false,
			characters: null,
			online: 0, // Инициализируем значение online
		};

		this.loginGet = CustomEvent.register("auth:getLogin", (login: string) => {
			this.setState({ login });
		});

		this.authRequest = CustomEvent.register(
			"auth:request",
			(
				status: boolean,
				text: string,
				personages: personageLoginData[],
				donate: number,
			) => {
				console.log(status, text, personages, donate);
			},
		);

		this.onlineGet = CustomEvent.register(
			"loginPage:online",
			(online: number) => {
				this.setState({ online });
			},
		);

		registerDebugPage("Authorization", "login", () => {
			this.getShow(TYPE_LOGIN);
		});
		registerDebugPage("Registration", "reg", () => {
			this.getShow(TYPE_REG);
		});
		registerDebugPage("Character selection", "login", () => {
			this.getShow(TYPE_SELECT_CHARACTER);
		});

		if (CEF.gui.currentGui === "reg") {
			CEF.playSound("registeronyx");
		}
	}

	componentWillUnmount() {
		if (this.loginGet) this.loginGet.destroy();
	}

	getShow = (type: number) => {
		if (type === TYPE_HIDE) {
			setTimeout(() => this.setState({ ...this.state, show: false }), 1000);
			this.setState({ ...this.state, page_loading: false });
		} else {
			this.setState(
				{ ...this.state, show: true, type: type, page_loading: false },
				() => {
					setTimeout(
						() => this.setState({ ...this.state, page_loading: true }),
						1000,
					);
				},
			);
		}
		return;
	};

	sendData = (type: number) => {
		if (this.state.isSending) return; // Если запрос уже отправляется, выходим

		this.setState({ isSending: true }); // Устанавливаем состояние отправки

		let is_retun = false;
		switch (type) {
			case TYPE_EMAIL: {
				if (this.state.restore.length < 3) {
					this.getError(ERROR_RESTORE, "Enter E-Mail");
					CEF.playSound("errorClick");
					this.setState({ isSending: false }); // Сбрасываем состояние отправки
					return;
				}
				CustomEvent.callServer(
					"account:restorePassword",
					this.state.restore,
				).then((error) => {
					this.setState({ isSending: false }); // Сбрасываем состояние отправки
					if (error) {
						this.getError(ERROR_RESTORE, error);
						CEF.playSound("errorClick");
					} else {
						this.setState({ restoreCode: "" });
					}
				});
				return;
			}
			case TYPE_LOGIN: {
				if (this.state.login.length < 3) {
					this.getError(ERROR_LOGIN, "Enter login");
					is_retun = true;
				}
				if (this.state.pass.length < 3) {
					this.getError(ERROR_PASS, "Enter password");
					is_retun = true;
				}
				if (is_retun) {
					CEF.playSound("errorClick");
					this.setState({ isSending: false }); // Сбрасываем состояние отправки
					return;
				}
				CustomEvent.callServer(
					"server:user:account:login",
					this.state.login,
					this.state.pass,
				).then(
					(res: {
						status: boolean;
						text?: string;
						personages?: personageLoginData[];
						donate: number;
					}) => {
						this.setState({ isSending: false }); // Сбрасываем состояние отправки
						if (!res.status) {
							this.getError(ERROR_LOGIN, res.text);
							CEF.playSound("errorClick");
						} else {
							CEF.playSound("okLogin");
							this.setState({
								characters: res.personages,
								type: TYPE_SELECT_CHARACTER,
								donate: res.donate || 0,
							});
							CEF.gui.saveLogin(this.state.login);
						}
					},
				);
				return;
			}
			case TYPE_REG: {
				if (this.state.reg_login.length < 3) {
					this.getError(ERROR_REGLOGIN, "Enter login");
					is_retun = true;
				}
				if (this.state.reg_pass.length < 3) {
					this.getError(ERROR_REGPASS, "Enter password");
					is_retun = true;
				}
				if (this.state.reg_repeat.length < 3) {
					this.getError(ERROR_REGREPEAT, "Repeat password");
					is_retun = true;
				}
				if (this.state.reg_pass !== this.state.reg_repeat) {
					this.getError(
						ERROR_PASS_NO_MATCH,
						"The specified passwords do not match",
					);
					is_retun = true;
				}
				if (!this.state.reg_mail.match(/.+@.+\..+/i)) {
					this.getError(ERROR_REGMAIL, "Email specified incorrectly");
					is_retun = true;
				}
				if (is_retun) {
					CEF.playSound("errorClick");
					this.setState({ isSending: false }); // Сбрасываем состояние отправки
					return;
				}
				CustomEvent.callServer(
					"server:user:account:register",
					this.state.reg_login,
					this.state.reg_pass,
					this.state.reg_mail,
				).then((res: { status: boolean; text: string }) => {
					this.setState({ isSending: false }); // Сбрасываем состояние отправки
					if (!res.status) {
						this.getError(ERROR_REGLOGIN, res.text);
						CEF.playSound("errorClick");
					} else {
						CEF.gui.saveLogin(this.state.reg_login);
						CEF.playSound("okLogin");
						this.setState({ characters: [], type: TYPE_SELECT_CHARACTER });
					}
				});
				return;
			}
		}
	};

	getError = (type: number, message: string): GetError => {
		switch (type) {
			case ERROR_RESTORE: {
				setTimeout(
					() => this.setState({ ...this.state, restore_error_text: message }),
					750,
				);
				setTimeout(
					() => this.setState({ ...this.state, restore_error_anim: false }),
					1500,
				);
				setTimeout(
					() =>
						this.setState({
							...this.state,
							restore_error: this.state.restore,
							restore_error_anim: true,
						}),
					0,
				);
				return;
			}
			case ERROR_LOGIN: {
				setTimeout(
					() => this.setState({ ...this.state, login_error_text: message }),
					1,
				);
				setTimeout(
					() => this.setState({ ...this.state, login_error_anim: false }),
					1500,
				);
				setTimeout(
					() =>
						this.setState({
							...this.state,
							login_error: this.state.login,
							login_error_anim: true,
						}),
					0,
				);
				return;
			}
			case ERROR_PASS: {
				setTimeout(
					() =>
						this.setState({
							...this.state,
							pass_error_text: message,
							passType_before: this.state.passType,
							passType: true,
						}),
					1,
				);
				setTimeout(
					() => this.setState({ ...this.state, pass_error_anim: false }),
					1500,
				);
				setTimeout(
					() =>
						this.setState({
							...this.state,
							pass_error: this.state.pass,
							pass_error_anim: true,
						}),
					0,
				);
				return;
			}
			case ERROR_REGLOGIN: {
				setTimeout(
					() => this.setState({ ...this.state, reg_login_error_text: message }),
					750,
				);
				setTimeout(
					() => this.setState({ ...this.state, reg_login_error_anim: false }),
					1500,
				);
				setTimeout(
					() =>
						this.setState({
							...this.state,
							reg_login_error: this.state.reg_login,
							reg_login_error_anim: true,
						}),
					0,
				);
				return;
			}
			case ERROR_REGPASS: {
				setTimeout(
					() => this.setState({ ...this.state, reg_pass_error_text: message }),
					750,
				);
				setTimeout(
					() => this.setState({ ...this.state, reg_pass_error_anim: false }),
					1500,
				);
				setTimeout(
					() =>
						this.setState({
							...this.state,
							reg_pass_error: this.state.reg_pass,
							reg_pass_error_anim: true,
						}),
					0,
				);
				return;
			}
			case ERROR_REGREPEAT: {
				setTimeout(
					() =>
						this.setState({ ...this.state, reg_repeat_error_text: message }),
					750,
				);
				setTimeout(
					() => this.setState({ ...this.state, reg_repeat_error_anim: false }),
					1500,
				);
				setTimeout(
					() =>
						this.setState({
							...this.state,
							reg_repeat_error: this.state.reg_repeat,
							reg_repeat_error_anim: true,
						}),
					0,
				);
				return;
			}
			case ERROR_PASS_NO_MATCH: {
				setTimeout(
					() =>
						this.setState({
							...this.state,
							reg_repeat_error_text: message,
							reg_pass_error_text: message,
						}),
					750,
				);
				setTimeout(
					() =>
						this.setState({
							...this.state,
							reg_repeat_error_anim: false,
							reg_pass_error_anim: false,
						}),
					1500,
				);
				setTimeout(
					() =>
						this.setState({
							...this.state,
							reg_pass_error: this.state.reg_pass,
							reg_repeat_error: this.state.reg_repeat,
							reg_repeat_error_anim: true,
							reg_pass_error_anim: true,
						}),
					0,
				);
				return;
			}
			case ERROR_REGMAIL: {
				setTimeout(
					() => this.setState({ ...this.state, reg_email_error_text: message }),
					750,
				);
				setTimeout(
					() => this.setState({ ...this.state, reg_email_error_anim: false }),
					1500,
				);
				setTimeout(
					() =>
						this.setState({
							...this.state,
							reg_email_error: this.state.reg_mail,
							reg_email_error_anim: true,
						}),
					0,
				);
				return;
			}
		}
	};

	inputRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (this.state.restore_error_text != null)
			return this.setState({
				...this.state,
				restore_error: null,
				restore_error_text: null,
			});
		if (e.target.value.length < 30)
			this.setState({
				...this.state,
				restore: e.target.value,
				restore_error: null,
				restore_error_text: null,
			});
	};

	inputRestoreCode = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (this.state.restore_error_text != null)
			return this.setState({
				...this.state,
				restore_error: null,
				restore_error_text: null,
			});
		if (e.target.value.length < 10)
			this.setState({
				...this.state,
				restoreCode: e.target.value,
				restore_error: null,
				restore_error_text: null,
			});
	};

	inputLogin = (e: React.ChangeEvent<HTMLInputElement>) => {
		console.log("inputLogin", e);
		if (this.state.login_error_text != null)
			return this.setState({
				...this.state,
				login_error: null,
				login_error_text: null,
			});
		const validator = e.target.value.match(/^[a-zA-Z0-9_-]{0,24}$/i);
		if (validator)
			this.setState({
				...this.state,
				login: e.target.value,
				login_error: null,
			});
	};

	inputPass = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (this.state.pass_error_text != null)
			return this.setState({
				...this.state,
				pass_error: null,
				pass_error_text: null,
			});
		if (e.target.value.length < 24)
			this.setState({ ...this.state, pass: e.target.value, pass_error: null });
	};

	inputRegLogin = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (this.state.reg_login_error_text != null)
			return this.setState({
				...this.state,
				reg_login_error: null,
				reg_login_error_text: null,
			});
		let validator = e.target.value.match(/^[a-zA-Z0-9_-]{0,24}$/i);
		if (validator)
			this.setState({
				...this.state,
				reg_login: e.target.value,
				reg_login_error: null,
			});
	};

	inputRegPass = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (this.state.reg_pass_error_text != null)
			return this.setState({
				...this.state,
				reg_pass_error: null,
				reg_pass_error_text: null,
			});
		if (e.target.value.length < 24)
			this.setState({
				...this.state,
				reg_pass: e.target.value,
				reg_pass_error: null,
				reg_repeat_error: null,
			});
	};

	inputRegRepeat = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (this.state.reg_repeat_error_text != null)
			return this.setState({
				...this.state,
				reg_repeat_error: null,
				reg_repeat_error_text: null,
			});
		if (e.target.value.length < 24)
			this.setState({
				...this.state,
				reg_repeat: e.target.value,
				reg_pass_error: null,
				reg_repeat_error: null,
			});
	};

	inputRegEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (this.state.reg_email_error_text != null)
			return this.setState({
				...this.state,
				reg_email_error: null,
				reg_email_error_text: null,
			});
		if (e.target.value.length < 70)
			this.setState({
				...this.state,
				reg_mail: e.target.value,
				reg_email_error: null,
				reg_email_error_text: null,
			});
	};

	gotoReg = (type: number) => {
		this.setState({ ...this.state, page_loading: false });
		setTimeout(() => {
			this.setState({ ...this.state, type: type, page_loading: false }, () => {
				setTimeout(() => {
					this.setState({ ...this.state, type: type, page_loading: true });
				}, 100);
			});
		}, 1000);
	};

	openPass = () => {
		setTimeout(
			() => this.setState({ ...this.state, passType: !this.state.passType }),
			400,
		);
		this.setState({
			...this.state,
			openEye: this.state.openEye > 0 ? 0 : this.state.openEye + 1,
		});
	};

	clickInputBox = (type: number) => {
		switch (type) {
			case INPUT_TYPE_RESTORE: {
			}
			case INPUT_TYPE_LOGIN: {
				setTimeout(
					() => this.setState({ ...this.state, login_error_text: null }),
					750,
				);
				setTimeout(
					() => this.setState({ ...this.state, login_error_anim: false }),
					1500,
				);
				return this.setState({ ...this.state, login_error_anim: true });
			}
			case INPUT_TYPE_PASS: {
				setTimeout(
					() =>
						this.setState({
							...this.state,
							pass_error_text: null,
							passType: this.state.passType_before,
						}),
					750,
				);
				setTimeout(
					() => this.setState({ ...this.state, pass_error_anim: false }),
					1500,
				);
				return this.setState({ ...this.state, pass_error_anim: true });
			}
			case INPUT_TYPE_REGLOGIN: {
				setTimeout(
					() => this.setState({ ...this.state, reg_login_error_text: null }),
					750,
				);
				setTimeout(
					() => this.setState({ ...this.state, reg_login_error_anim: false }),
					1500,
				);
				return this.setState({ ...this.state, reg_login_error_anim: true });
			}
			case INPUT_TYPE_REGPASS:
			case INPUT_TYPE_REGREPEAT: {
				setTimeout(
					() =>
						this.setState({
							...this.state,
							reg_pass_error_text: null,
							reg_repeat_error_text: null,
						}),
					750,
				);
				setTimeout(
					() =>
						this.setState({
							...this.state,
							reg_pass_error_anim: false,
							reg_repeat_error_anim: false,
						}),
					1500,
				);
				return this.setState({
					...this.state,
					reg_pass_error_anim: true,
					reg_repeat_error_anim: true,
				});
			}
			case INPUT_TYPE_REGMAIL: {
				setTimeout(
					() => this.setState({ ...this.state, reg_email_error_text: null }),
					750,
				);
				setTimeout(
					() => this.setState({ ...this.state, reg_email_error_anim: false }),
					1500,
				);
				return this.setState({ ...this.state, reg_email_error_anim: true });
			}
		}
	};

	componentDidMount = () => {
		this.setState({ ...this.state, page_loading: true });
	};

	render() {
		const { online } = this.state; // Деструктурируем online из состояния
		if (this.state.show === false) return <></>;
		return (
			<div className="auth_main">
				{this.state.type === TYPE_EMAIL ? (
					<>
						<div className="uk-animation-fade">
							<div
								className={`auth_login ${
									this.state.page_loading ? "show" : ""
								}`}
							>
								<div className="navbar">
									<div
										className="auth_goto_reg"
										onClick={() => this.gotoReg(TYPE_LOGIN)}
									>
										Back to login
									</div>
								</div>
								<div className="hud-count-users">
									<div className="text-users">
										<img src={svgs["user-hud"]} width="32" height="32" />
										<p>{online} / 1 000</p>
									</div>
								</div>
								<div className="components-auth"></div>
								<div className="auth_box">
									<div className="auth_form_box">
										<div className="authorization_text">
											<h1>Recovery</h1>
										</div>
										{typeof this.state.restoreCode !== "string" ? (
											<>
												<p
													style={{
														marginBottom: "10px",
														fontWeight: 600,
														fontSize: "1rem",
													}}
												>
													Enter Your E-mail, we will send you a new one password
												</p>
												<div
													className={`auth_form_area ${
														this.state.restore_error !== null
															? `auth_error`
															: ``
													}`}
												>
													<div className="icons">
														<img src={svgs["gmail"]} width="32" height="32" />
													</div>
													<div className="text-fields">
														<p>Your E-Mail</p>
														<input
															onClick={() =>
																this.clickInputBox(INPUT_TYPE_RESTORE)
															}
															onKeyDown={(e) => {
																if (e.keyCode !== 13) return;

																this.sendData(TYPE_EMAIL);
															}}
															className={
																this.state.restore_error_anim
																	? "auth_show_err"
																	: ""
															}
															type="text"
															value={
																this.state.restore !== null
																	? this.state.restore
																	: ""
															}
															onChange={this.inputRestore}
														/>
													</div>
													<div
														className="auth_form_send"
														onClick={() => this.sendData(TYPE_EMAIL)}
													>
														<p>Send code</p>
													</div>
												</div>
											</>
										) : (
											<>
												<p>Verification code sent to Your E-mail</p>
												<div
													className={`auth_form_area ${
														this.state.restore_error !== null
															? `auth_error`
															: ``
													}`}
												>
													<div className="icons">
														<img src={svgs["pass"]} width="32" height="32" />
													</div>
													<div className="text-fields">
														<p>Confirmation code</p>
														<input
															onClick={() =>
																this.clickInputBox(INPUT_TYPE_RESTORE)
															}
															onKeyDown={(e) => {
																if (e.keyCode !== 13) return;

																if (this.state.restoreCode.length < 4)
																	return this.setState({ restoreCode: null });
																CustomEvent.callServer(
																	"account:verifyRestore",
																	this.state.restore,
																	this.state.restoreCode,
																).then((err) => {
																	if (!err) return this.gotoReg(TYPE_LOGIN);
																	this.getError(ERROR_RESTORE, err);
																});
															}}
															className={
																this.state.restore_error_anim
																	? "auth_show_err"
																	: ""
															}
															type="text"
															value={
																this.state.restoreCode !== null
																	? this.state.restoreCode
																	: ""
															}
															onChange={this.inputRestoreCode}
														/>
													</div>
												</div>
												<div
													className="auth_form_key"
													onClick={(e) => {
														if (this.state.restoreCode.length < 4)
															return this.setState({ restoreCode: null });
														CustomEvent.callServer(
															"account:verifyRestore",
															this.state.restore,
															this.state.restoreCode,
														).then((err) => {
															if (!err) return this.gotoReg(TYPE_LOGIN);
															this.getError(ERROR_RESTORE, err);
														});
													}}
												>
													<p>Confirm</p>
												</div>
											</>
										)}
										{this.state.restore_error !== null ? (
											<div className="auth_error_box">
												<p>Error</p>
												<p>{this.state.restore_error_text}</p>
											</div>
										) : (
											<div className="auth_error_null" />
										)}
									</div>
								</div>
							</div>
						</div>
					</>
				) : null}
				{this.state.type === TYPE_LOGIN ? (
					<>
						<div className="uk-animation-fade">
							<div
								className={`auth_login ${
									this.state.page_loading ? "show" : ""
								}`}
							>
								<div className="navbar">
									<div
										className="auth_goto_reg"
										onClick={() => this.gotoReg(TYPE_REG)}
									>
										Registration
									</div>
									<div
										className="auth_goto_rest"
										onClick={() => this.gotoReg(TYPE_EMAIL)}
									>
										Recovery
									</div>
								</div>
								<div className="hud-count-users">
									<div className="text-users">
										<img src={svgs["user-hud"]} width="32" height="32" />
										<p>{online} / 1 000</p>
									</div>
								</div>
								<div className="components-auth"></div>
								<div className="auth_box">
									<div className="auth_form_box">
										<div className="authorization_text">
											<h1>Authorization</h1>
											<p>Login to start the game</p>
										</div>
										<div
											className={`auth_form_area ${
												this.state.login_error !== null ? `auth_error` : ``
											}`}
										>
											<div className="icons">
												<img src={svgs["login"]} width="32" height="32" />
											</div>
											<div className="text-fields">
												<p>Login</p>
												<input
													onClick={() => this.clickInputBox(INPUT_TYPE_LOGIN)}
													onKeyDown={(e) => {
														if (e.keyCode === 13) {
															this.sendData(TYPE_LOGIN);
														}
													}}
													className={
														this.state.login_error_anim ? "auth_show_err" : ""
													}
													type="text"
													value={
														this.state.login !== null ? this.state.login : ""
													}
													onChange={this.inputLogin}
												/>
											</div>
										</div>
										<div
											className={`auth_form_area ${
												this.state.pass_error !== null ? `auth_error` : ``
											}`}
										>
											<div className="auth_pass_area">
												<div className="icons">
													<img src={svgs["pass"]} width="32" height="32" />
												</div>
												<div className="text-fields">
													<p>Password</p>
													<input
														onClick={() => this.clickInputBox(INPUT_TYPE_PASS)}
														onKeyDown={(e) => {
															if (e.keyCode === 13) {
																this.sendData(TYPE_LOGIN);
															}
														}}
														type={
															this.state.passType === false
																? "password"
																: "text"
														}
														className={
															this.state.pass_error_anim ? "auth_show_err" : ""
														}
														value={
															this.state.pass !== null ? this.state.pass : ""
														}
														onChange={this.inputPass}
													/>
												</div>
												<img
													className={
														this.state.openEye != -1
															? this.state.openEye
																? "auth_eye_open"
																: "auth_eye_close"
															: ""
													}
													src={
														(this.state.pass_error_text
															? this.state.passType_before
															: this.state.passType) === false
															? colse_eye
															: eye
													}
													onClick={this.openPass}
												/>
											</div>
										</div>
										<div
											className={`auth_form_key ${this.state.isSending ? "disabled" : ""}`}
											onClick={() =>
												!this.state.isSending && this.sendData(TYPE_LOGIN)
											}
										>
											<p>Play</p>
										</div>
										{this.state.login_error !== null ||
										this.state.pass_error !== null ? (
											<div className="auth_error_box">
												<p>Error</p>
												<p>{this.state.login_error_text}</p>
												<p>{this.state.pass_error_text}</p>
											</div>
										) : (
											<div className="auth_error_null" />
										)}
									</div>
								</div>
							</div>
						</div>
					</>
				) : null}
				{this.state.type === TYPE_REG ? (
					<div className={`auth_reg ${this.state.page_loading ? "show" : ""}`}>
						<div className="navbar">
							<div
								className="auth_goto_login"
								onClick={() => this.gotoReg(TYPE_LOGIN)}
							>
								Back to login
							</div>
						</div>
						<div className="hud-count-users">
							<div className="text-users">
								<img src={svgs["user-hud"]} width="32" height="32" />
								<p>{online} / 1 000</p>
							</div>
						</div>
						<div className="auth_reg_pic" />
						<div className="auth_box">
							<div className="auth_form_box">
								<div className="registration_text">
									<h1>Registration</h1>
									<p>Register to start playing</p>
								</div>
								<div
									className={`auth_form_area ${
										this.state.reg_login_error !== null ? `auth_error` : ``
									}`}
								>
									<div className="icons">
										<img src={svgs["login"]} width="32" height="32" />
									</div>
									<div className="text-fields">
										<p>Login</p>
										<input
											onClick={() => this.clickInputBox(INPUT_TYPE_REGLOGIN)}
											className={
												this.state.reg_login_error_anim ? "auth_show_err" : ""
											}
											type="text"
											value={
												this.state.reg_login !== null
													? this.state.reg_login
													: ""
											}
											onChange={this.inputRegLogin}
										/>
									</div>
								</div>
								<div
									className={`auth_form_area ${
										this.state.reg_pass_error !== null ? `auth_error` : ``
									}`}
								>
									<div className="icons">
										<img src={svgs["pass"]} width="32" height="32" />
									</div>
									<div className="text-fields">
										<p>Password</p>
										<input
											onClick={() => this.clickInputBox(INPUT_TYPE_REGPASS)}
											className={
												this.state.reg_pass_error_anim ? "auth_show_err" : ""
											}
											type="password"
											value={
												this.state.reg_pass !== null ? this.state.reg_pass : ""
											}
											onChange={this.inputRegPass}
										/>
									</div>
								</div>
								<div
									className={`auth_form_area ${
										this.state.reg_repeat_error !== null ? `auth_error` : ``
									}`}
								>
									<div className="icons">
										<img src={svgs["pass"]} width="32" height="32" />
									</div>
									<div className="text-fields">
										<p>Repeat password</p>
										<input
											onClick={() => this.clickInputBox(INPUT_TYPE_REGREPEAT)}
											className={
												this.state.reg_repeat_error_anim ? "auth_show_err" : ""
											}
											type="password"
											value={
												this.state.reg_repeat !== null
													? this.state.reg_repeat
													: ""
											}
											onChange={this.inputRegRepeat}
										/>
									</div>
								</div>
								<div
									className={`auth_form_area ${
										this.state.reg_email_error !== null ? `auth_error` : ``
									}`}
								>
									<div className="icons">
										<img src={svgs["gmail"]} width="32" height="32" />
									</div>
									<div className="text-fields">
										<p>Your E-mail</p>
										<input
											onClick={() => this.clickInputBox(INPUT_TYPE_REGMAIL)}
											className={
												this.state.reg_email_error_anim ? "auth_show_err" : ""
											}
											type="text"
											value={
												this.state.reg_mail !== null ? this.state.reg_mail : ""
											}
											onChange={this.inputRegEmail}
										/>
									</div>
								</div>
								<div
									className={`auth_form_key ${this.state.isSending ? "disabled" : ""}`}
									onClick={() =>
										!this.state.isSending && this.sendData(TYPE_REG)
									}
								>
									<p>Registration</p>
								</div>
								{this.state.reg_login_error !== null ||
								this.state.reg_pass_error !== null ||
								this.state.reg_email_error !== null ? (
									<div className="auth_error_box">
										<p>Error</p>
										<p>{this.state.reg_login_error_text}</p>
										<p>{this.state.reg_pass_error_text}</p>
										<p>{this.state.reg_email_error_text}</p>
									</div>
								) : (
									<div className="auth_error_null" />
								)}
							</div>
						</div>
					</div>
				) : null}
				{this.state.type === TYPE_SELECT_CHARACTER ? (
					<NewPersonage
						data={this.state.characters}
						donate={this.state.donate}
					/>
				) : null}
			</div>
		);
	}
}

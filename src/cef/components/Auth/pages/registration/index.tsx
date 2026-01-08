// biome-ignore lint/style/useImportType: <explanation>
import React from "react";
import { useState } from "react";
import corner from "../../img/corner.png";
import registrationImg from "../../img/registration.png";
import logo1 from "../../img/logo-1.png";
import loginImg from "../../img/Login.png";
import emailImg from "../../img/Email.png";
import keyImg from "../../img/Key.png";
import showImg from "../../img/show.png";
import noshowImg from "../../img/noshow.png";
import { CustomEvent } from "../../../../modules/custom.event";
import { CEF } from "../../../../modules/CEF";
import { LangString, SetLang, GetCurrentLang } from "../../../../modules/lang";
import { getAllLangs } from "../../../../../shared/lang";

type Props = {
	toggleVisibility: (tabId: number) => void;
};

type InputState = {
	value: string;
	isMaxLength: boolean;
};

type InputStates = {
	registerUsername?: InputState;
	registerEmail?: InputState;
	registerPassword?: InputState;
};

export function Registration({ toggleVisibility }: Props) {
	const [showPassword, setShowPassword] = useState(false);
	const togglePasswordVisibility = () => {
		setShowPassword((prevState) => !prevState);
	};
	const [showRepeatPassword, setRepeatShowPassword] = useState(false);
	const toggleRepeatPasswordVisibility = () => {
		setRepeatShowPassword((prevState) => !prevState);
	};

	// Управление языком
	const [currentLanguage, setCurrentLanguage] = useState(GetCurrentLang());
	const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
	const availableLanguages = getAllLangs();
	
	const handleLanguageSelect = (lang: any) => {
		SetLang(lang);
		setCurrentLanguage(lang);
		setIsLanguageDropdownOpen(false);
		CustomEvent.triggerClient("player:setPreferredLanguage", lang);
	};

	// Названия языков для отображения
	const languageNames: Record<string, string> = {
		ru: "Русский",
		en: "English",
		de: "Deutsch",
		es: "Español",
		pl: "Polski",
		kr: "한국어",
		rs: "Српски",
		tr: "Türkçe",
	};

	//   All form DATA
	const [registerUsername, setRegisterUsername] = useState("");
	const [registerEmail, setRegisterEmail] = useState("");
	const [registerPassword, setRegisterPassword] = useState("");
	const [registerRepeatPassword, setRegisterRepeatPassword] = useState("");
	const [disableButton, setdisableButton] = useState(false);
	const [errorMessage, setErrorMessage] = useState("");

	// REGISTER BUTTON FUNCTION

	const handleRegisterClick = async () => {
		setdisableButton(true);
		await CustomEvent.callServer(
			"server:user:account:register",
			registerUsername,
			registerPassword,
			registerEmail,
		)
			.then((res: { status: boolean; text: string }) => {
				console.log(res);
				if (!res.status) {
					setErrorMessage(res.text);
					setdisableButton(false);
				} else {
					toggleVisibility(4);
					CEF.gui.saveLogin(registerUsername);
				}
			})
			.catch((err) => {
				console.error(err);
				setErrorMessage(LangString("components.registrationError"));
				setdisableButton(false);
			});
	};

	const maxChar = 30;
	const [inputStates, setInputStates] = useState<InputStates>({});

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		if (name === "registerUsername") {
			setRegisterUsername(value);
		} else if (name === "registerEmail") {
			setRegisterEmail(value);
		} else if (name === "registerPassword") {
			setRegisterPassword(value);
		} else if (name === "registerRepeatPassword") {
			setRegisterRepeatPassword(value);
		}

		setInputStates((prevState) => ({
			...prevState,
			[name]: {
				value: value,
				isMaxLength: value.length >= maxChar,
			},
		}));

		if (name === "registerPassword") {
			setRegisterPassword(value);
		} else if (name === "registerRepeatPassword") {
			setRegisterRepeatPassword(value);
		}
	};

	const isFormValid =
		registerUsername.trim() &&
		registerEmail.trim() &&
		registerPassword.trim() &&
		registerRepeatPassword.trim() &&
		registerPassword === registerRepeatPassword;

	return (
		<div className="stage">
			<div className="page-container">
				<div className="corners">
					{/* biome-ignore lint/a11y/useAltText: <explanation> */}
					<img className="corner-top-right" src={corner} />
				</div>
				<img className="logo" src={logo1} alt="" />

				{/* Выбор языка - кастомный выпадающий список */}
				<div style={{
					position: "absolute",
					top: "20px",
					right: "80px",
					zIndex: 9999,
				}}>
					{/* Кнопка выбора языка */}
					<div
						onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
						style={{
							padding: "10px 16px",
							fontSize: "16px",
							fontWeight: "500",
							backgroundColor: "rgba(30, 30, 30, 0.95)",
							color: "white",
							border: "2px solid rgba(255, 255, 255, 0.5)",
							borderRadius: "8px",
							cursor: "pointer",
							minWidth: "150px",
							transition: "all 0.3s ease",
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							userSelect: "none",
						}}
						onMouseEnter={(e) => {
							e.currentTarget.style.borderColor = "#ff6b00";
							e.currentTarget.style.backgroundColor = "rgba(40, 40, 40, 0.95)";
						}}
						onMouseLeave={(e) => {
							e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.5)";
							e.currentTarget.style.backgroundColor = "rgba(30, 30, 30, 0.95)";
						}}
					>
						<span>{languageNames[currentLanguage] || currentLanguage}</span>
						<span style={{ marginLeft: "10px", fontSize: "12px" }}>
							{isLanguageDropdownOpen ? "▲" : "▼"}
						</span>
					</div>

					{/* Выпадающий список */}
					{isLanguageDropdownOpen && (
						<div style={{
							position: "absolute",
							top: "55px",
							left: "0",
							right: "0",
							backgroundColor: "rgba(20, 20, 20, 0.98)",
							border: "2px solid rgba(255, 255, 255, 0.5)",
							borderRadius: "8px",
							overflow: "hidden",
							maxHeight: "300px",
							overflowY: "auto",
						}}>
							{availableLanguages.map((lang) => (
								<div
									key={lang}
									onClick={() => handleLanguageSelect(lang)}
									style={{
										padding: "12px 16px",
										cursor: "pointer",
										transition: "all 0.2s ease",
										backgroundColor: currentLanguage === lang ? "rgba(255, 107, 0, 0.3)" : "transparent",
										color: "white",
										fontSize: "15px",
										borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
									}}
									onMouseEnter={(e) => {
										e.currentTarget.style.backgroundColor = currentLanguage === lang 
											? "rgba(255, 107, 0, 0.5)" 
											: "rgba(255, 107, 0, 0.2)";
									}}
									onMouseLeave={(e) => {
										e.currentTarget.style.backgroundColor = currentLanguage === lang 
											? "rgba(255, 107, 0, 0.3)" 
											: "transparent";
									}}
								>
									{languageNames[lang] || lang}
									{currentLanguage === lang && (
										<span style={{ float: "right", color: "#ff6b00" }}>✓</span>
									)}
								</div>
							))}
						</div>
					)}
				</div>
				<h1 className="title">{LangString("components.Auth.registration.title")}</h1>
				<p className="description">
				{LangString("components.Auth.registration.createAccount")}
				</p>
				{errorMessage && (
					<div
						style={{ color: "red", marginBottom: "15px", textAlign: "center" }}
					>
						{errorMessage}
					</div>
				)}
				<div className="input-box login">
					<img src={loginImg} alt="" />
					<div className="input">
						<input
							type="text"
							id="register-username"
							name="registerUsername"
							placeholder={LangString("components.Auth.registration.username")}
							maxLength={maxChar}
							onChange={handleInputChange}
						/>
						{inputStates.registerUsername?.isMaxLength ? (
							// biome-ignore lint/a11y/noLabelWithoutControl: <explanation>
							<label style={{ color: "red" }}>
								{LangString("components.maxCharacterLimit")}
							</label>
						) : (
							<label htmlFor="register-username">{LangString("components.Auth.registration.username")}</label>
						)}
					</div>
				</div>
				<div className="input-box">
					<img src={emailImg} alt="" />
					<div className="input">
						<input
							type="email"
							id="register-email"
							name="registerEmail"
							placeholder={LangString("components.Auth.registration.email")}
							maxLength={maxChar}
							onChange={handleInputChange}
						/>
						{inputStates.registerEmail?.isMaxLength ? (
							// biome-ignore lint/a11y/noLabelWithoutControl: <explanation>
							<label style={{ color: "red" }}>
								{LangString("components.maxCharacterLimit")}
							</label>
						) : (
							<label htmlFor="register-email">{LangString("components.Auth.registration.email")}</label>
						)}
					</div>
				</div>
				<div className="input-box">
					<img src={keyImg} alt="" />
					<div className="input">
						<input
							type={showPassword ? "text" : "password"}
							id="register-password"
							name="registerPassword"
							placeholder={LangString("components.Auth.registration.password")}
							maxLength={maxChar}
							onChange={handleInputChange}
						/>
						{inputStates.registerPassword?.isMaxLength ? (
							<label style={{ color: "red" }} htmlFor="register-password">
								{LangString("components.maxCharacterLimit")}
							</label>
						) : (
							<label htmlFor="register-password">{LangString("components.Auth.registration.password")}</label>
						)}
					</div>
					{/* biome-ignore lint/a11y/useKeyWithClickEvents: <explanation> */}
					<img
						src={!showPassword ? showImg : noshowImg}
						alt="Toggle password visibility"
						onClick={togglePasswordVisibility}
						style={{ cursor: "pointer" }}
					/>
				</div>

				<div className="input-box">
					<img src={keyImg} alt="" />
					<div className="input">
						<input
							type={showRepeatPassword ? "text" : "password"}
							id="register-repeat-password"
							name="registerRepeatPassword"
							placeholder={LangString("components.Auth.registration.confirmPassword")}
							maxLength={maxChar}
							onChange={handleInputChange}
						/>
						{registerRepeatPassword &&
						registerPassword === registerRepeatPassword ? (
							<label
								style={{ color: "green" }}
								htmlFor="register-repeat-password"
							>
								{LangString("components.passwordsMatch")}
							</label>
						) : registerRepeatPassword &&
							registerPassword !== registerRepeatPassword ? (
							<label
								style={{ color: "red" }}
								htmlFor="register-repeat-password"
							>
								{LangString("components.passwordsNotMatch")}
							</label>
						) : (
							<label htmlFor="register-repeat-password">
								{LangString("components.repeatPassword")}
							</label>
						)}
					</div>
					{/* biome-ignore lint/a11y/useKeyWithClickEvents: <explanation> */}
					<img
						src={!showRepeatPassword ? showImg : noshowImg}
						alt="Toggle password visibility"
						onClick={toggleRepeatPasswordVisibility}
						style={{ cursor: "pointer" }}
					/>
				</div>
				<button
					style={{
						backgroundColor: disableButton ? "#ccc" : "#007BFF",
						cursor: disableButton ? "not-allowed" : "pointer",
					}}
					className="button"
					type="button"
					onClick={handleRegisterClick}
					disabled={!isFormValid || disableButton}
				>
					{LangString("components.Auth.registration.createAccount")}
				</button>
				<p style={{ marginTop: "25px" }}>
				{LangString("components.Auth.registration.haveAccount")}{" "}
					{/* biome-ignore lint/a11y/useKeyWithClickEvents: <explanation> */}
					<i onClick={() => toggleVisibility(2)} className="login-page-button">
					{LangString("components.Auth.registration.login")}
					</i>{" "}
				</p>
				<img className="registration-img" src={registrationImg} alt="" />
				<div className="corners">
					{/* biome-ignore lint/a11y/useAltText: <explanation> */}
					<img className="corner-bottom-left" src={corner} />
				</div>
			</div>
		</div>
	);
}

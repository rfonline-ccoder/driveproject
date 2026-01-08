// biome-ignore lint/style/useImportType: <explanation>
import React from "react";
import { useState } from "react";
import corner from "../../img/corner.png";
import authorizationImage from "../../img/authorization.png";
import logo1 from "../../img/logo-1.png";
import loginImg from "../../img/Login.png";
import emailImg from "../../img/Email.png";
import keyImg from "../../img/Key.png";
import showImg from "../../img/show.png";
import noshowImg from "../../img/noshow.png";
import { CustomEvent } from "../../../../modules/custom.event";
import type { personageLoginData } from "../../../../../shared/login.state";
import { CEF } from "../../../../modules/CEF";
import { LangString, SetLang, GetCurrentLang } from "../../../../modules/lang";
import { getAllLangs } from "../../../../../shared/lang";

type Props = {
	toggleVisibility: (tabId: number) => void;
	showResetPassword: boolean;
	setCharacters: (characters: personageLoginData[]) => void;
};

export function Authorization({
	toggleVisibility,
	showResetPassword,
	setCharacters,
}: Props) {
	// Управление видимостью пароля
	const [showPassword, setShowPassword] = useState(false);
	const togglePasswordVisibility = () => {
		setShowPassword((prevState) => !prevState);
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

	// Максимальная длина символов
	const maxChar = 30;

	// Состояние инпутов
	const [inputStates, setInputStates] = useState<
		Record<string, { value: string; isMaxLength: boolean }>
	>({});
	const [authotizationUsername, setauthotizationUsername] = useState("");
	const [authotizationPassword, setauthotizationPassword] = useState("");
	const [restoreEmail, setrestoreEmail] = useState("");
	const [disableButton, setdisableButton] = useState(false);
	const [errorMessage, setErrorMessage] = useState("");

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		if (name === "authotizationUsername") {
			setauthotizationUsername(value);
		} else if (name === "authotizationPassword") {
			setauthotizationPassword(value);
		} else if (name === "restoreEmail") {
			setrestoreEmail(value);
		}

		setInputStates((prevState) => ({
			...prevState,
			[name]: {
				value: value,
				isMaxLength: value.length >= maxChar,
			},
		}));
	};

	// Функция входа
	const handleLoginIn = async () => {
		console.log("handleLoginIn");
		setdisableButton(true);
		CustomEvent.callServer(
			"server:user:account:login",
			authotizationUsername,
			authotizationPassword,
		).then(
			(res: {
				status: boolean;
				text?: string;
				personages?: personageLoginData[];
				donate: number;
			}) => {
				console.log(res);
				if (!res.status) {
					setErrorMessage(res.text);
					setdisableButton(false);
					//CEF.playSound("errorClick");
				} else {
					//CEF.playSound("okLogin");
					toggleVisibility(4);
					setCharacters(res.personages);
					CEF.gui.saveLogin(authotizationUsername);
					CustomEvent.triggerClient("loadingscreen:load");
					CustomEvent.triggerClient("fractionCfg:cefReady");
				}
			},
		);
	};

	// Функция сброса пароля
	const handleReset = () => {
		CustomEvent.callServer("account:restorePassword", restoreEmail);
	};

	return (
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

			{!showResetPassword ? (
				<>
					<h1 className="title">{LangString("components.Auth.authorization.title")}</h1>
					<p className="description">
						{LangString("components.Auth.authorization.nextStep")}
					</p>
					{errorMessage && (
						<div
							style={{
								color: "red",
								marginBottom: "15px",
								textAlign: "center",
							}}
						>
							{errorMessage}
						</div>
					)}
				</>
			) : (
				<>
					<h1 className="title">{LangString("components.Auth.authorization.forgotPassword")}</h1>
					<p className="description">
						{LangString("components.Auth.authorization.forgotPassword")}
					</p>
				</>
			)}

			{!showResetPassword ? (
				<div className="input-box">
					<img src={loginImg} alt="" />
					<div className="input">
						<input
							type="text"
							id="authotization-username"
							name="authotizationUsername"
							placeholder={LangString("components.Auth.authorization.login")}
							maxLength={maxChar}
							onChange={handleInputChange}
							value={authotizationUsername}
						/>
						{inputStates.authotizationUsername?.isMaxLength ? (
							// biome-ignore lint/a11y/noLabelWithoutControl: <explanation>
							<label style={{ color: "red" }}>
								{LangString("components.maxCharacterLimit")}
							</label>
						) : (
							<label htmlFor="authotization-username">{LangString("components.Auth.authorization.login")}</label>
						)}
					</div>
				</div>
			) : (
				<div className="input-box">
					<img src={emailImg} alt="" />
					<div className="input">
						<input
							type="email"
							id="restore-email"
							name="restoreEmail"
							placeholder={LangString("components.Auth.registration.email")}
							maxLength={maxChar}
							onChange={handleInputChange}
							value={restoreEmail}
						/>
						{inputStates.restoreEmail?.isMaxLength ? (
							// biome-ignore lint/a11y/noLabelWithoutControl: <explanation>
							<label style={{ color: "red" }}>
								{LangString("components.maxCharacterLimit")}
							</label>
						) : (
							<label htmlFor="restore-email">{LangString("components.Auth.registration.email")}</label>
						)}
					</div>
				</div>
			)}

			{!showResetPassword && (
				<div className="input-box">
					<img src={keyImg} alt="" />
					<div className="input">
						<input
							type={showPassword ? "text" : "password"}
							id="authotization-password"
							name="authotizationPassword"
							placeholder={LangString("components.Auth.authorization.password")}
							maxLength={maxChar}
							onChange={handleInputChange}
							value={authotizationPassword}
						/>
						{inputStates.authotizationPassword?.isMaxLength ? (
							// biome-ignore lint/a11y/noLabelWithoutControl: <explanation>
							<label style={{ color: "red" }}>
								{LangString("components.maxCharacterLimit")}
							</label>
						) : (
							<label htmlFor="authotization-password">{LangString("components.Auth.authorization.password")}</label>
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
			)}

			{!showResetPassword ? (
				<>
					<button
						className="button"
						type="button"
						style={{
							backgroundColor: disableButton ? "#ccc" : "#007BFF",
							cursor: disableButton ? "not-allowed" : "pointer",
						}}
						onClick={handleLoginIn}
						disabled={disableButton}
					>
						{LangString("components.Auth.authorization.loginButton")}
					</button>
					<button
						className="create-acc"
						type="button"
						style={{ marginTop: "15px" }}
						onClick={() => toggleVisibility(1)}
					>
						{LangString("components.Auth.authorization.register")}
					</button>
					<p style={{ marginTop: "25px" }}>
						{LangString("components.Auth.authorization.forgotPassword")}{" "}
						{/* biome-ignore lint/a11y/useKeyWithClickEvents: <explanation> */}
						<i onClick={() => toggleVisibility(3)} className="restore-pass-i">
							{LangString("components.Auth.authorization.forgotPassword")}
						</i>{" "}
					</p>
				</>
			) : (
				<>
					<button className="button" type="button" onClick={handleReset}>
						{LangString("components.Auth.authorization.forgotPassword")}
					</button>
					<button
						className="restore-cancel"
						type="button"
						style={{ marginTop: "15px" }}
						onClick={() => toggleVisibility(2)}
					>
						{LangString("components.Dialog.dialog.decline")}
					</button>
				</>
			)}

			{/* biome-ignore lint/a11y/useAltText: <explanation> */}
			<img className="registration-img" src={authorizationImage} />
			<div className="corners">
				{/* biome-ignore lint/a11y/useAltText: <explanation> */}
				<img className="corner-bottom-left" src={corner} />
			</div>
		</div>
	);
}

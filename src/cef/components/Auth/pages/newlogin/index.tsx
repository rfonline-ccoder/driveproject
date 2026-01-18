import React, { useState, useEffect } from "react";
import { CustomEvent } from "../../../../modules/custom.event";
import { CEF } from "../../../../modules/CEF";
import type { personageLoginData } from "../../../../../shared/login.state";
import "./style.scss";

type Props = {
	toggleVisibility: (tabId: number) => void;
};

export function NewLogin({ toggleVisibility }: Props) {
	const [activeTab, setActiveTab] = useState<"login" | "register">("login");
	const [loginUsername, setLoginUsername] = useState("");
	const [loginPassword, setLoginPassword] = useState("");
	const [rememberMe, setRememberMe] = useState(false);
	const [loginError, setLoginError] = useState("");
	const [isLoginLoading, setIsLoginLoading] = useState(false);

	const [registerUsername, setRegisterUsername] = useState("");
	const [registerEmail, setRegisterEmail] = useState("");
	const [registerPassword, setRegisterPassword] = useState("");
	const [registerRepeatPassword, setRegisterRepeatPassword] = useState("");
	const [registerError, setRegisterError] = useState("");
	const [isRegisterLoading, setIsRegisterLoading] = useState(false);

	// Загрузка сохраненного логина при монтировании
	useEffect(() => {
		try {
			const savedLogin = localStorage.getItem("rage_login_username");
			const savedRemember = localStorage.getItem("rage_remember_me") === "true";
			if (savedLogin && savedRemember) {
				setLoginUsername(savedLogin);
				setRememberMe(true);
			}
		} catch (e) {
			console.error("Error loading saved login:", e);
		}
	}, []);

	// Сохранение логина
	const saveLogin = (username: string, remember: boolean) => {
		try {
			if (remember) {
				localStorage.setItem("rage_login_username", username);
				localStorage.setItem("rage_remember_me", "true");
			} else {
				localStorage.removeItem("rage_login_username");
				localStorage.removeItem("rage_remember_me");
			}
		} catch (e) {
			console.error("Error saving login:", e);
		}
	};

	// Обработчик изменения галочки "Запомнить меня"
	const handleRememberMeChange = (checked: boolean) => {
		setRememberMe(checked);
		// Если галочка снята, удаляем сохраненный логин
		if (!checked) {
			try {
				localStorage.removeItem("rage_login_username");
				localStorage.removeItem("rage_remember_me");
			} catch (e) {
				console.error("Error removing saved login:", e);
			}
		} else if (loginUsername.trim()) {
			// Если галочка установлена и есть логин, сохраняем его
			saveLogin(loginUsername.trim(), true);
		}
	};

	const handleLogin = async () => {
		if (!loginUsername.trim() || !loginPassword) {
			setLoginError("Заполните все поля");
			return;
		}

		setLoginError("");
		setIsLoginLoading(true);

		try {
			const response = await CustomEvent.callServer(
				"server:user:account:login",
				loginUsername.trim(),
				loginPassword
			);

			if (response && response.status) {
				saveLogin(loginUsername.trim(), rememberMe);
				// Вызываем те же события, что и в старом меню
				CEF.gui.saveLogin(loginUsername.trim());
				CustomEvent.triggerClient("loadingscreen:load");
				CustomEvent.triggerClient("fractionCfg:cefReady");
				// Персонаж выбирается автоматически на сервере, просто ждем перехода к спавну
			} else {
				setLoginError(response?.text || "Неверный логин или пароль");
			}
		} catch (error: any) {
			setLoginError("Ошибка подключения к серверу");
		} finally {
			setIsLoginLoading(false);
		}
	};

	const handleRegister = async () => {
		if (!registerUsername.trim() || !registerEmail.trim() || !registerPassword || !registerRepeatPassword) {
			setRegisterError("Заполните все поля");
			return;
		}

		if (registerPassword !== registerRepeatPassword) {
			setRegisterError("Пароли не совпадают");
			return;
		}

		setRegisterError("");
		setIsRegisterLoading(true);

		try {
			const response = await CustomEvent.callServer(
				"server:user:account:register",
				registerUsername.trim(),
				registerPassword,
				registerEmail.trim(),
				registerRepeatPassword
			);

			if (response && response.status) {
				setRegisterError("");
				// После регистрации переходим к созданию персонажа
				toggleVisibility(5); // PathSelector для создания персонажа
			} else {
				setRegisterError(response?.text || "Ошибка регистрации");
			}
		} catch (error: any) {
			setRegisterError("Ошибка подключения к серверу");
		} finally {
			setIsRegisterLoading(false);
		}
	};

	return (
		<div className="new-login-container">
			{/* Background Layer */}
			<div className="bg-gta"></div>
			<div className="gradient-overlay"></div>

			{/* Decorative Elements */}
			<div className="decorative-elements">
				<div className="blur-circle-1"></div>
				<div className="blur-circle-2"></div>
			</div>

			{/* Main Container */}
			<main className="main-container">
				{/* Auth Card */}
				<div className="auth-card">
					{/* Top Accent Line */}
					<div className="accent-line"></div>

					<div className="card-content">
						{/* Logo Section */}
						<div className="logo-section">
							<img src="img/logo-1.png" alt="Drive Project Logo" className="logo-img" />
						</div>

						{/* Tabs */}
						<div className="tabs-container">
							<button
								className={`tab-button ${activeTab === "login" ? "active" : ""}`}
								onClick={() => {
									setActiveTab("login");
									setLoginError("");
								}}
							>
								Вход
							</button>
							<button
								className={`tab-button ${activeTab === "register" ? "active" : ""}`}
								onClick={() => {
									setActiveTab("register");
									setRegisterError("");
								}}
							>
								Регистрация
							</button>
						</div>

						{/* LOGIN FORM */}
						{activeTab === "login" && (
							<div className="form-container fade-in">
								<div className="input-group">
									<label className="input-label">Логин</label>
									<div className="input-glass">
										<svg
											className="input-icon"
											width="20"
											height="20"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
										>
											<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
											<circle cx="12" cy="7" r="4"></circle>
										</svg>
										<input
											type="text"
											value={loginUsername}
											onChange={(e) => setLoginUsername(e.target.value)}
											onKeyPress={(e) => e.key === "Enter" && handleLogin()}
											placeholder="Логин"
											className="input-field"
										/>
									</div>
								</div>

								<div className="input-group">
									<label className="input-label">Пароль</label>
									<div className="input-glass">
										<svg
											className="input-icon"
											width="20"
											height="20"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
										>
											<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
											<path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
										</svg>
										<input
											type="password"
											value={loginPassword}
											onChange={(e) => setLoginPassword(e.target.value)}
											onKeyPress={(e) => e.key === "Enter" && handleLogin()}
											placeholder="••••••••"
											className="input-field"
										/>
									</div>
								</div>

								<div className="login-options">
									<label className="checkbox-label">
										<input
											type="checkbox"
											checked={rememberMe}
											onChange={(e) => handleRememberMeChange(e.target.checked)}
											className="checkbox-input"
										/>
										<span>Запомнить меня</span>
									</label>
									<a href="#" className="forgot-link">
										Забыли пароль?
									</a>
								</div>

								{loginError && <div className="error-message">{loginError}</div>}

								<button
									onClick={handleLogin}
									disabled={isLoginLoading}
									className="submit-button login-button"
								>
									{isLoginLoading ? "ВХОД..." : "ВОЙТИ НА СЕРВЕР"}
									<svg
										className="button-icon"
										width="16"
										height="16"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
									>
										<line x1="5" y1="12" x2="19" y2="12"></line>
										<polyline points="12 5 19 12 12 19"></polyline>
									</svg>
								</button>
							</div>
						)}

						{/* REGISTER FORM */}
						{activeTab === "register" && (
							<div className="form-container fade-in">
								<div className="input-group">
									<label className="input-label">Логин</label>
									<div className="input-glass">
										<svg
											className="input-icon"
											width="20"
											height="20"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
										>
											<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
											<circle cx="8.5" cy="7" r="4"></circle>
											<line x1="20" y1="8" x2="20" y2="14"></line>
											<line x1="23" y1="11" x2="17" y2="11"></line>
										</svg>
										<input
											type="text"
											value={registerUsername}
											onChange={(e) => setRegisterUsername(e.target.value)}
											placeholder="Логин"
											className="input-field"
										/>
									</div>
								</div>

								<div className="input-group">
									<label className="input-label">Email адрес</label>
									<div className="input-glass">
										<svg
											className="input-icon"
											width="20"
											height="20"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
										>
											<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
											<polyline points="22,6 12,13 2,6"></polyline>
										</svg>
										<input
											type="email"
											value={registerEmail}
											onChange={(e) => setRegisterEmail(e.target.value)}
											placeholder="example@mail.ru"
											className="input-field"
										/>
									</div>
								</div>

								<div className="input-group">
									<label className="input-label">Придумайте пароль</label>
									<div className="input-glass">
										<svg
											className="input-icon"
											width="20"
											height="20"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
										>
											<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
											<path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
										</svg>
										<input
											type="password"
											value={registerPassword}
											onChange={(e) => setRegisterPassword(e.target.value)}
											placeholder="••••••••"
											className="input-field"
										/>
									</div>
								</div>

								<div className="input-group">
									<label className="input-label">Повторение пароля</label>
									<div className="input-glass">
										<svg
											className="input-icon"
											width="20"
											height="20"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
										>
											<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
											<path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
										</svg>
										<input
											type="password"
											value={registerRepeatPassword}
											onChange={(e) => setRegisterRepeatPassword(e.target.value)}
											onKeyPress={(e) => e.key === "Enter" && handleRegister()}
											placeholder="••••••••"
											className="input-field"
										/>
									</div>
								</div>

								{registerError && <div className="error-message">{registerError}</div>}

								<button
									onClick={handleRegister}
									disabled={isRegisterLoading}
									className="submit-button register-button"
								>
									{isRegisterLoading ? "СОЗДАНИЕ..." : "СОЗДАТЬ АККАУНТ"}
									<svg
										className="button-icon"
										width="16"
										height="16"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
									>
										<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
										<circle cx="8.5" cy="7" r="4"></circle>
										<polyline points="17 11 19 13 23 9"></polyline>
									</svg>
								</button>
							</div>
						)}
					</div>
				</div>
			</main>
		</div>
	);
}


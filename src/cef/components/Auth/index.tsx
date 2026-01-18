import React, { useState, useEffect } from "react";
import "./style/style.scss";
import { CustomEvent } from "../../modules/custom.event";
import type { guiNames } from "../../../shared/gui";
import {
	PathSelector,
	NewLogin,
	SpawnSelector,
} from "./pages";

export function Auth() {
	const [isVisible, setVisible] = useState(true);
	const [showNewLogin, setshowNewLogin] = useState(true); // Новое меню авторизации
	const [showPathSelector, setshowPathSelector] = useState(false);
	const [showSpawnSelector, setshowSpawnSelector] = useState(false);

		// Слушаем изменения GUI для переключения между авторизацией и выбором персонажа
		React.useEffect(() => {
			const handleGuiChange = (guiName: string | null) => {
				// Обрабатываем "null" как строку для закрытия меню
				if (guiName === "null" || guiName === null || guiName === undefined) {
					// Закрываем все меню при null (принудительно)
					setVisible(false);
					setshowNewLogin(false);
					setshowPathSelector(false);
					setshowSpawnSelector(false);
					// Дополнительная проверка через небольшую задержку
					setTimeout(() => {
						setVisible(false);
						setshowNewLogin(false);
						setshowPathSelector(false);
						setshowSpawnSelector(false);
					}, 50);
				} else if (guiName === "login") {
					setVisible(true);
					setshowNewLogin(true);
					setshowPathSelector(false);
					setshowSpawnSelector(false);
				} else if (guiName === "reg") {
					setVisible(true);
					setshowNewLogin(false);
					setshowPathSelector(true);
					setshowSpawnSelector(false);
				} else if (guiName === "spawn") {
					// Меню спавна открывается через GUI
					setVisible(true);
					setshowNewLogin(false);
					setshowPathSelector(false);
					setshowSpawnSelector(true);
				} else if (guiName === "init") {
					// При инициализации показываем авторизацию
					setVisible(true);
					setshowNewLogin(true);
					setshowPathSelector(false);
					setshowSpawnSelector(false);
				} else {
					// Для всех других GUI полностью скрываем компонент Auth
					setVisible(false);
					setshowNewLogin(false);
					setshowPathSelector(false);
					setshowSpawnSelector(false);
				}
			};

		CustomEvent.register("setGui", handleGuiChange);

		// Слушаем событие spawn:select для открытия меню спавна
		const spawnHandler = CustomEvent.register("spawn:select", (...args: any[]) => {
			// Открываем меню спавна при получении события
			setVisible(true);
			setshowNewLogin(false);
			setshowPathSelector(false);
			setshowSpawnSelector(true);
		});

		// Устанавливаем начальное состояние при монтировании
		setVisible(true);
		setshowNewLogin(true);
		setshowPathSelector(false);
		setshowSpawnSelector(false);

		return () => {
			// Cleanup
			if (spawnHandler && spawnHandler.destroy) {
				spawnHandler.destroy();
			}
		};
	}, []);
	const toggleVisibility = (argument: number) => {
		switch (argument) {
			case 5:
				// Создание персонажа (PathSelector)
				setshowNewLogin(false);
				setshowPathSelector(true);
				setshowSpawnSelector(false);
				break;
			case 6:
				// Меню выбора спавна
				setshowNewLogin(false);
				setshowPathSelector(false);
				setshowSpawnSelector(true);
				break;
			default:
				setshowNewLogin(true);
				setshowPathSelector(false);
				setshowSpawnSelector(false);
				break;
		}
	};

	const selectLine = async (line: number) => {
		await CustomEvent.callServer("cef:user:create", false, line);
		setshowPathSelector(false);
		setVisible(false);
		// .then((status) => {
		// 	if (!status) return;
		// 	setshowPathSelector(false);
		// 	setVisible(false);
		// });
	};

	// Всегда показываем компонент при входе - он будет скрыт только если явно установлено isVisible = false
	return (
		<div 
			className={`auth-container-box ${showSpawnSelector ? 'spawn-mode' : 'login-mode'} ${!isVisible ? 'hidden' : ''}`} 
			style={{ 
				display: isVisible ? 'flex' : 'none',
				visibility: isVisible ? 'visible' : 'hidden',
				opacity: isVisible ? 1 : 0,
				pointerEvents: isVisible ? 'auto' : 'none'
			}}
		>
			{showNewLogin && (
				<NewLogin
					toggleVisibility={toggleVisibility}
				/>
			)}
			{showPathSelector && <PathSelector selectLine={selectLine} />}
			{showSpawnSelector && (
				<SpawnSelector 
					onClose={() => {
						setVisible(false);
						setshowSpawnSelector(false);
						setshowNewLogin(false);
						setshowPathSelector(false);
					}}
				/>
			)}
		</div>
	);
}

import React, { useState, useEffect } from "react";
import { CustomEvent } from "../../../../modules/custom.event";
import "./style.scss";

export interface SpawnSelectorProps {
	onClose?: () => void;
}

export function SpawnSelector({ onClose }: SpawnSelectorProps) {
	const [spawnData, setSpawnData] = useState({
		canSpawnHouse: false,
		haveHouse: false,
		haveFamily: false,
		haveFamilyHouse: false,
		fraction: 0,
		nextSpawnTime: 0
	});

	useEffect(() => {
		// Слушаем данные о спавне от сервера
		const handler = CustomEvent.register("spawn:select", (...args: any[]) => {
			try {
				// Аргументы могут приходить как массив или отдельные параметры
				let canSpawnHouse = false;
				let haveHouse = false;
				let haveFamily = false;
				let haveFamilyHouse = false;
				let fraction = 0;
				let nextSpawnTime: number | string | null = null;

				if (args && args.length >= 6) {
					canSpawnHouse = Boolean(args[0]);
					haveHouse = Boolean(args[1]);
					haveFamily = Boolean(args[2]);
					haveFamilyHouse = Boolean(args[3]);
					fraction = Number(args[4]) || 0;
					nextSpawnTime = args[5] !== undefined && args[5] !== null ? args[5] : null;
				}

				// nextSpawnTime может быть строкой или числом
				let spawnTime = 0;
				if (nextSpawnTime !== null && nextSpawnTime !== undefined) {
					if (typeof nextSpawnTime === 'string') {
						spawnTime = parseInt(nextSpawnTime) || 0;
					} else {
						spawnTime = Number(nextSpawnTime) || 0;
					}
				}
				
				setSpawnData({
					canSpawnHouse,
					haveHouse,
					haveFamily,
					haveFamilyHouse,
					fraction,
					nextSpawnTime: spawnTime
				});
			} catch (error) {
				console.error("Error processing spawn data:", error, args);
			}
		});

		return () => {
			if (handler && handler.destroy) {
				handler.destroy();
			}
		};
	}, []);

	const handleSpawnSelect = (spawnId: number) => {
		// Сразу закрываем меню через callback родителя
		if (onClose) {
			onClose();
		}
		
		// Также закрываем через события
		CustomEvent.triggerCef("setGui", "null");
		CustomEvent.triggerClient("setGui", null);
		CustomEvent.triggerClient("cef:setGui", null);
		
		CustomEvent.callServer("spawn:select", spawnId).then(() => {
			// Дополнительное закрытие после ответа сервера
			if (onClose) {
				onClose();
			}
			CustomEvent.triggerCef("setGui", "null");
			CustomEvent.triggerClient("setGui", null);
			CustomEvent.triggerClient("cef:setGui", null);
			
			// Еще раз через задержку для надежности
			setTimeout(() => {
				if (onClose) {
					onClose();
				}
				CustomEvent.triggerCef("setGui", "null");
				CustomEvent.triggerClient("setGui", null);
			}, 200);
		}).catch((error) => {
			console.error("Error selecting spawn:", error);
		});
	};

	const locations = [
		{
			id: 0,
			title: "ДОМА",
			description: "В своей квартире или доме\nСамый комфортный и безопасный старт",
			icon: "home",
			gradient: "from-drive-gradientStart to-drive-gradientEnd",
			available: spawnData.canSpawnHouse && spawnData.haveHouse,
			buttonText: "ПОЯВИТЬСЯ ДОМА"
		},
		{
			id: 1,
			title: "ОРГАНИЗАЦИЯ",
			description: "Появиться на базе своей семьи/банды\nИдеально для командной игры",
			icon: "briefcase",
			gradient: "from-indigo-600 to-indigo-800",
			available: spawnData.fraction > 0,
			buttonText: "СПАВН В ОРГАНИЗАЦИИ"
		},
		{
			id: 2,
			title: "В СЕМЬЕ",
			description: "Рядом со своей второй половинкой\nРомантический и душевный вариант",
			icon: "heart",
			gradient: "from-pink-600 to-rose-700",
			available: spawnData.haveFamily && spawnData.haveFamilyHouse,
			buttonText: "ПОЯВИТЬСЯ В СЕМЬЕ"
		},
		{
			id: 3,
			title: "ПОСЛЕДНЕЕ МЕСТО",
			description: "Там, где вы в последний раз вышли\nКлассический и самый быстрый вариант",
			icon: "map-pin",
			gradient: "from-emerald-600 to-teal-700",
			available: true, // Всегда доступно
			buttonText: spawnData.nextSpawnTime > 0 ? `ДОСТУПНО ЧЕРЕЗ ${spawnData.nextSpawnTime} МИН.` : "СПАВН НА ПОСЛЕДНЕМ МЕСТЕ"
		}
	];

	return (
		<div className="spawn-selector-container">
			{/* Main Container */}
			<main className="main-container">
				<div className="header-section">
					<h1 className="title">ВЫБОР МЕСТОПОЛОЖЕНИЯ</h1>
					<p className="subtitle">Выберите, где начнётся ваша новая жизнь в штате</p>
				</div>

				{/* Spawn Cards */}
				<div className="spawn-cards">
					{locations.map((location) => (
						<div
							key={location.id}
							className={`spawn-card ${location.available ? 'available' : 'disabled'}`}
						>
							<div className="card-accent-line"></div>
							
							<div className="card-content">
								<div className="icon-container">
									{location.id === 0 && (
										<svg className="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
											<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
											<polyline points="9 22 9 12 15 12 15 22"></polyline>
										</svg>
									)}
									{location.id === 1 && (
										<svg className="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
											<rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
											<path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
										</svg>
									)}
									{location.id === 2 && (
										<svg className="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
											<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
										</svg>
									)}
									{location.id === 3 && (
										<svg className="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
											<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
											<circle cx="12" cy="10" r="3"></circle>
										</svg>
									)}
								</div>

								<h3 className="card-title">{location.title}</h3>
								<p className="card-description">{location.description}</p>

								<button
									className={`spawn-button ${location.gradient}`}
									disabled={!location.available || (location.id === 3 && spawnData.nextSpawnTime > 0)}
									onClick={() => {
										if (!location.available || (location.id === 3 && spawnData.nextSpawnTime > 0)) return;
										handleSpawnSelect(location.id);
									}}
								>
									{location.id === 3 && spawnData.nextSpawnTime > 0 
										? `ДОСТУПНО ЧЕРЕЗ ${spawnData.nextSpawnTime} МИН.`
										: location.buttonText
									}
								</button>
							</div>
						</div>
					))}
				</div>
			</main>
		</div>
	);
}


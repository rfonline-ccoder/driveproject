import React, { useState } from "react";
import "./style/style.scss";
import { CustomEvent } from "../../modules/custom.event";
import { LangString } from "../../modules/lang";
import "./fonts/Gilroy-ExtraBold.otf";
import "./fonts/Gilroy-Light.otf";
import "./fonts/d_kallisto.otf";
import type { personageLoginData } from "../../../shared/login.state";
import {
	CharacterSelector,
	Authorization,
	Registration,
	PathSelector,
} from "./pages";

export function Auth() {
	const [isVisible, setVisible] = useState(true);
	const [showRegistration, setshowRegistration] = useState(false);
	const [showAuthorization, setshowAuthorization] = useState(true);
	const [showResetPassword, setshowResetPassword] = useState(false);
	const [showCharacterSelector, setshowCharacterSelector] = useState(false);
	const [showPathSelector, setshowPathSelector] = useState(false);
	const emptyCharacters = [
		{
			id: 1,
			name: "",
			level: 0,
			gender: "Male",
			faction: 0,
			rank: 0,
			bank: "$0",
			cash: "$0",
			playTime: 0,
			pay: false,
			bought: false,
		},
		{
			id: 2,
			name: "",
			gender: "Male",
			level: 0,
			faction: 0,
			rank: 0,
			bank: "$0",
			cash: "$0",
			playTime: 0,
			pay: false,
			bought: false,
		},
		{
			id: 3,
			name: "",
			level: 0,
			gender: "Male",
			faction: 0,
			rank: 0,
			bank: "$0",
			cash: "$0",
			playTime: 0,
			pay: true,
			bought: false,
		},
	];
	const [characters, setCharacters] = useState(emptyCharacters);

	const transformCharacterData = async (data: personageLoginData[]) => {
		console.log(data);
		while (data.length < 3) {
			data.push({
				id: 0,
				name: "",
				level: 0,
				money: 0,
				bank: 0,
				playTime: 0,
				fraction: 0,
				rank: 0,
				gender: 0,
				haveSkin: false,
			});
		}

		return data.map((char, index) => ({
			id: char.id || 0,
			name: char.name || "Unknown",
			level: char.level || 0,
			faction: char.fraction ? char.fraction : 0,
			cash: char.money ? `$${char.money.toLocaleString()}` : "$0",
			rank: char.rank || 0,
			bank: char.bank ? `$${char.bank.toLocaleString()}` : "$0",
			playTime: char.playTime,
			pay: index === 2,
			gender: typeof char.gender === 'string' 
				? char.gender 
				: (char.gender === 0 
					? LangString("components.Personage.Sex.male") 
					: LangString("components.Personage.Sex.female")),
			bought: char.haveSkin || false,
		}));
	};

	const toggleVisibility = (argument: number) => {
		switch (argument) {
			case 1:
				setshowRegistration(true);
				setshowAuthorization(false);
				setshowResetPassword(false);
				break;
			case 2:
				setshowRegistration(false);
				setshowAuthorization(true);
				setshowResetPassword(false);
				break;
			case 3:
				setshowRegistration(false);
				setshowAuthorization(true);
				setshowResetPassword(true);
				break;
			case 4:
				setshowRegistration(false);
				setshowAuthorization(false);
				setshowResetPassword(false);
				setshowCharacterSelector(true);
				break;
			case 5:
				setshowRegistration(false);
				setshowAuthorization(false);
				setshowResetPassword(false);
				setshowCharacterSelector(false);
				setVisible(false);
				break;
			case 6:
				setshowRegistration(false);
				setshowAuthorization(false);
				setshowResetPassword(false);
				setshowCharacterSelector(false);
				setshowPathSelector(true);
				break;
			default:
				setshowRegistration(false);
				setshowAuthorization(true);
				setshowResetPassword(false);
				setshowCharacterSelector(false);
				setVisible(false);
				break;
		}
	};
	const handleSetCharacters = async (
		serverCharacters: personageLoginData[],
	) => {
		const transformedCharacters =
			await transformCharacterData(serverCharacters);
		setCharacters(transformedCharacters);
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

	return (
		isVisible && (
			<div className="auth-container-box">
				{showRegistration && (
					<Registration toggleVisibility={toggleVisibility} />
				)}
				{showAuthorization && (
					<Authorization
						toggleVisibility={toggleVisibility}
						showResetPassword={showResetPassword}
						setCharacters={handleSetCharacters}
					/>
				)}
				{showCharacterSelector && (
					<CharacterSelector
						toggleVisibility={toggleVisibility}
						characters={characters}
					/>
				)}
				{showPathSelector && <PathSelector selectLine={selectLine} />}
			</div>
		)
	);
}

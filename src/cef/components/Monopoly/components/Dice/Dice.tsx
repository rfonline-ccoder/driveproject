import { LangString } from "../../../../modules/lang";
import React, {
	useCallback,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import "./style.less";

const dice = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../assets/dice/*.svg", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.svg$/)[1];
		return [name, value.default];
	}),
);
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("../../assets/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
import { CustomEvent } from "../../../../modules/custom.event";
import { CEF } from "../../../../modules/CEF";

const Dice = (props: { hide: () => void }) => {
	const [secondsLeft, setSecondsLeft] = useState<number>(9);
	const [diceResults, setDiceResults] = useState<[number, number]>([6, 6]);
	const intervalId = useRef(-1);

	const throwDices = useCallback(async () => {
		CEF.playSound("dice-sound");
		setTimeout(props.hide, 3000);
		const diceThrowResult: [number, number] = await CustomEvent.callServer(
			"monopoly:throwDices",
		);
		console.log(diceThrowResult);
		setDiceResults(diceThrowResult);
	}, [intervalId]);

	const onClick = useCallback(async () => {
		setSecondsLeft(0);
	}, []);

	useEffect(() => {
		intervalId.current = setInterval(() => {
			setSecondsLeft((secondsLeft) => {
				if (secondsLeft <= 0) {
					clearInterval(intervalId.current);
					throwDices();
					return 0;
				} else return secondsLeft - 1;
			});
		}, 1000);
		return () => clearInterval(intervalId.current);
	}, [secondsLeft]);

	return (
		<div className="monopoly-dice" onClick={onClick}>
			<div className="monopoly-dice-gradient monopoly-dice-gradient__top" />
			<div className="monopoly-dice-gradient monopoly-dice-gradient__bottom" />

			<div className="monopoly-dice-time">
				<div className="monopoly-dice-time__text">
					{LangString(
						"components.Monopoly.components.Dice.Dice.4af3ef6c7c4ca29458a435a7a72ee4d2",
					)}
				</div>
				<div className="monopoly-dice-time__timer">
					{LangString(
						"components.Monopoly.components.Dice.Dice.0f6b1793b7edb5d2a0aa8669b1eb262a",
					)}
					{secondsLeft}
				</div>
			</div>

			<img
				src={dice[`${diceResults[0]}`]}
				alt=""
				className="monopoly-dice__image-left"
			/>
			<img
				src={dice[`${diceResults[1]}`]}
				alt=""
				className="monopoly-dice__image-right"
			/>

			<div className="monopoly-dice-description">
				<img src={svg["mouse"]} alt="" />
				<div className="monopoly-dice-description-text">
					<div>
						{LangString(
							"components.Monopoly.components.Dice.Dice.486b8249c61f3c9fe9828122025b92b9",
						)}
					</div>
					<span>
						{LangString(
							"components.Monopoly.components.Dice.Dice.fe9d42e48e9c6287b1426323e8f32578",
						)}
					</span>
				</div>
			</div>
		</div>
	);
};

export default Dice;

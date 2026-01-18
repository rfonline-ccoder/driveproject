import { LangString } from "../../modules/lang";
import React, { useCallback, useLayoutEffect, useState } from "react";
import "./style.less";
const svg = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
const png = Object.fromEntries(
	Object.entries(import.meta.glob("./assets/*.png", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.png$/)[1];
			return [name, value.default];
		},
	),
);
import { CustomEvent } from "../../modules/custom.event";
import { CEF } from "../../modules/CEF";

const Garbage = () => {
	const [working, setWorking] = useState<boolean>(false);

	useLayoutEffect(() => {
		const event = CustomEvent.register(
			"sanitation:sort:hiring",
			(data: boolean) => {
				setWorking(data);
			},
		);

		return () => event.destroy();
	}, []);

	const join = useCallback(() => {
		CustomEvent.triggerServer("sanitation:sort:join");
	}, []);

	const leave = useCallback(() => {
		CustomEvent.triggerServer("sanitation:sort:leave");
	}, []);

	return (
		<div className="garbage">
			<div className="exit" onClick={() => CEF.gui.setGui(null)}>
				<div className="exit__icon">
					<img src={svg["closeIcon"]} alt="#" />
				</div>
				<div className="exit__title">
					{LangString(
						"components.Garbage.Garbage.5cca28d6598447cfb22866b049b1918f",
					)}
				</div>
			</div>

			<img src={svg["background"]} alt="" className="garbage__background" />

			<img src={png["car"]} alt="" className="garbage__car" />

			<div className="garbage-content">
				<div className="garbage-content__title">
					{LangString(
						"components.Garbage.Garbage.9e9c0c1e2a84dc63d4a38b29d611e7bd",
					)}
					<span>
						{LangString(
							"components.Garbage.Garbage.2a03b937cfbc260f1f9e04d6d5791962",
						)}
					</span>
				</div>

				<div className="garbage-content__text">
					{LangString(
						"components.Garbage.Garbage.6f9d526d2c95786c839a59e723f87ed3",
					)}
					<br />
					<br />
					{LangString(
						"components.Garbage.Garbage.2689c3e21c04b0e781d616201a25083f",
					)}
				</div>

				<div className="garbage-content-boxes">
					<div className="garbage-content-boxes-block garbage-active">
						<div className="garbage-content-boxes-block__tag">
							{LangString(
								"components.Garbage.Garbage.9a1f9d50f78a22dd01af76c015447364",
							)}
						</div>

						{working ? (
							<div
								className="garbage-content-boxes-block__accept"
								onClick={() => leave()}
							>
								<img src={svg["checkMark"]} alt="" />{" "}
								{LangString(
									"components.Garbage.Garbage.e2d0684981baf5f0b4d66af58c81d01c",
								)}
							</div>
						) : (
							<div
								className="garbage-content-boxes-block__proceed"
								onClick={() => join()}
							>
								<img src={svg["helmetIcon"]} alt="" />{" "}
								{LangString(
									"components.Garbage.Garbage.e59fbfc5bacdbc8d7e439f2abde72d8b",
								)}
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Garbage;

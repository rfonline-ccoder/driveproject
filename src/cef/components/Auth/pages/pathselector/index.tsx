import React from "react";
import { LangString } from "../../../../modules/lang";

type Props = {
	selectLine: (line: number) => void;
};

export function PathSelector({ selectLine }: Props) {
	return (
		<div className="plot-selection">
			<div className="plot plot-1">
				<div className="top">
					<div className="title">
						<h5>{LangString("components.Auth.pathselector.storyline")}</h5>
						<h1>{LangString("components.Auth.pathselector.slipperySlope")}</h1>
					</div>
					<div className="text">
						<p>
							{LangString("components.Auth.pathselector.slipperySlope.description")}
						</p>
					</div>
				</div>
				<div className="controls">
					{/* biome-ignore lint/a11y/useButtonType: <explanation> */}
					<button className="button" onClick={() => selectLine(0)}>
						{LangString("components.Auth.pathselector.selectPath")}
					</button>
				</div>
			</div>
			<div className="plot plot-2">
				<div className="top">
					<div className="title">
						<h5>{LangString("components.Auth.pathselector.storyline")}</h5>
						<h1>{LangString("components.Auth.pathselector.americanDream")}</h1>
					</div>
					<div className="text">
						<p>
							{LangString("components.Auth.pathselector.americanDream.description")}
						</p>
					</div>
				</div>
				<div className="controls">
					{/* biome-ignore lint/a11y/useButtonType: <explanation> */}
					<button className="button" onClick={() => selectLine(1)}>
						{LangString("components.Auth.pathselector.selectPath")}
					</button>
				</div>
			</div>
			<div className="plot plot-3">
				<div className="top">
					<div className="title">
						<h5>{LangString("components.Auth.pathselector.storyline")}</h5>
						<h1>{LangString("components.Auth.pathselector.advancedPath")}</h1>
					</div>
					<div className="text">
						<p>
							{LangString("components.Auth.pathselector.advancedPath.description")}
						</p>
						<p className="attention">
							<span className="title">{LangString("components.Auth.pathselector.attention")}</span>
							<span className="content">
								{LangString("components.Auth.pathselector.attention.content")}
							</span>
						</p>
					</div>
				</div>
				<div className="controls">
					{/* biome-ignore lint/a11y/useButtonType: <explanation> */}
					<button className="button" onClick={() => selectLine(2)}>
						{LangString("components.Auth.pathselector.selectPath")}
					</button>
				</div>
			</div>
		</div>
	);
}

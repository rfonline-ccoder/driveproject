import "./header.less";
import React, { Component } from "react";
const svgs = Object.fromEntries(
	Object.entries(import.meta.glob("./images/svg/*.svg", { eager: true })).map(
		([key, value]) => {
			const name = key.match(/\/([^/]+)\.svg$/)[1];
			return [name, value.default];
		},
	),
);
import { HudQuestClass } from "./quest";
import { CEF } from "../../modules/CEF";
import { CustomEvent } from "../../modules/custom.event";
const iconsItems = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../../shared/icons/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);
import { system } from "../../modules/system";
import { JailMission } from "./JailMission";
import { StorageAlertData } from "../../../shared/alertsSettings";
import Flag from "./images/svg/Flag";
import Logo from "./images/svg/Logo";
import AdminLogo from "./images/svg/AdminLogo";
import Donate from "./images/svg/Donate";
import { LangString, currentLang } from "../../modules/lang";

export class HudHeaderClass extends Component<
	{
		alertsData: StorageAlertData;
	},
	{
		date?: string;
		online?: number;
		isAdmin?: boolean;
		realHour?: number;
		realMinutes?: number;
		weapon?: {
			magazines: number[];
			weapon: number;
			ammo: number;
			maxMagazine: number;
		};
	}
> {
	constructor(props: any) {
		super(props);

		this.state = {};

		CustomEvent.register(
			"hud:data",
			(
				date: string,
				time1: string,
				time2: string,
				online: number,
				isAdmin: boolean,
				id: number,
				realHour: number,
				realMinutes: number,
			) => {
				this.setState({ date, online, isAdmin, realHour, realMinutes });
				CEF.setId(id);
				CEF.setAdmin(isAdmin);
			},
		);

		CustomEvent.register(
			"hud:weapon",
			(weapon: {
				magazines: number[];
				weapon: number;
				ammo: number;
				maxMagazine: number;
			}) => {
				this.setState({ weapon });
			},
		);

		CustomEvent.register("hud:ammo", (ammo: number) => {
			if (!this.state.weapon) return;
			this.setState({ weapon: { ...this.state.weapon, ammo } });
		});
	}

	get totalMagazineAmmo() {
		if (!this.state.weapon) return 0;
		let sum = 0;
		this.state.weapon.magazines.map((q) => (sum += q));
		return sum;
	}
	render() {
		return (
			<div className="hud-top-right">
				<div className="hud-main-info">
					<div className="hud-main-info-box-default">
						<span>{LangString("HEADER_ID")}</span>
						<span>{CEF.id}</span>
					</div>
					<div className="hud-main-info-box-default">
						<span>{LangString("HEADER_ONLINE")}</span>
						<span>{this.state.online}</span>
					</div>
					<div className="hud-main-info-box-line"></div>
					<div className="hud-main-info-box-date">
						<span>
							{this.state.realHour < 10 ? "0" : ""}
							{this.state.realHour}:{this.state.realMinutes < 10 ? "0" : ""}
							{this.state.realMinutes}
						</span>
						<span>{this.state.date}</span>
					</div>
					<div className="hud-main-info-box-logo">
						<div className="hud-main-info-box-logo-flag">
							<Flag country={currentLang} />
						</div>
						{/* <Logo /> */}
						{this.state.isAdmin ? <AdminLogo /> : <Logo />}
					</div>
				</div>
				{/*
        <div className="hud-main-x2donate">
          <Donate />
          <span>DONATE</span>
        </div>
        */}
				{this.state.weapon ? (
					<div className="hud-main-weapon">
						<img
							src={iconsItems["Item_" + this.state.weapon.weapon]}
							width="24"
							height="24"
						/>
						<div className="hud-main-weapon-ammos">
							<span>{this.state.weapon.ammo}</span>
							<span>{this.totalMagazineAmmo}</span>
						</div>
					</div>
				) : null}
				<JailMission />
				<HudQuestClass alertsData={this.props.alertsData} />
			</div>
			//   <div className="hud-top-right">
			//     <div className="hud-main-info">
			//       <div className="hud-main-info-date">
			//         <p className="p-date">{this.state.date}</p>
			//       </div>
			//       <div className="hud-main-info-extra">
			//         <div className="hud-mount-user">
			//           <img src={svgs["user-hud"]} width="24" height="24" />
			//           <div className="text-wrap">
			//             <p>{this.state.online}</p>
			//             <p>1 500</p>
			//           </div>
			//         </div>
			//         {this.state.isAdmin ? <p className="p-admin">admin</p> : <></>}
			//         <p className="p-id">
			//           id <span>{CEF.id}</span>
			//         </p>
			//         <div className="mini-logo">
			//           <img src={svgs["mini-logo"]} width="24" height="24" />
			//           <img src={svgs["ru"]} className={"mini-logo__ru"} alt="" />
			//           <div className="mini-logo__line" />
			//           <div className="server-number">1</div>
			//         </div>
			//       </div>
			//       <p className="p-time">
			//         {this.state.realHour < 10 ? "0" : ""}
			//         {this.state.realHour}:{this.state.realMinutes < 10 ? "0" : ""}
			//         {this.state.realMinutes}
			//       </p>
			//     </div>
			//     <div>X2 Donate</div>
			//     {this.state.weapon ? (
			//       <div className="magazine-gun">
			//         {/*<div className="fullness-magazine-wrap">*/}
			//         {/*    {system.sortArray([...this.state.weapon.magazines], "ASC").map(magazine => {*/}
			//         {/*        if(!magazine) return <div className="fullness-magazine-item empty" />*/}
			//         {/*        if(magazine === this.state.weapon.maxMagazine) return <div className="fullness-magazine-item full" />*/}
			//         {/*        return <div className="fullness-magazine-item half" />*/}
			//         {/*    })}*/}
			//         {/*</div>*/}
			//         <div className="magazine-wrapper">
			//           <div className="bullets-wrap">
			//             <img src={svgs["bullets"]} width="24" height="24" />
			//           </div>
			//           <div className="nums-wrap">
			//             <p className="p-big">{this.state.weapon.ammo}</p>
			//             <p className="p-of">{this.totalMagazineAmmo}</p>
			//           </div>
			//           <div className="img-gun-wrap">
			//             <img
			//               src={iconsItems["Item_" + this.state.weapon.weapon]}
			//               width="24"
			//               height="24"
			//             />
			//           </div>
			//         </div>
			//       </div>
			//     ) : (
			//       <></>
			//     )}
			//     <JailMission />
			//     <HudQuestClass alertsData={this.props.alertsData} />
			//   </div>
		);
	}
}

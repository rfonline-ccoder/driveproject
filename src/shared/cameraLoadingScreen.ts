export const LOADING_SCREEN_SELECTED_SCENE = "main";

interface CameraLoadingScreenSceneData {
	id: string;
	mainMenu: {
		playerPos?: { x: number; y: number; z: number };
		time: {
			hour: number;
			minute: number;
			second: number;
		};
		weather: string;
		snow?: boolean;
		/** List of ambient url, if doesn't set - select random from LOADING_SCREEN_AMBIENTS  */
		ambientMusic?: string[];
		splashScreen: {
			fadeIn: number;
			defaultSceneDuration: number;
			transitionDuration: number;
			shuffleScenes?: boolean;
			camScenes: {
				from: {
					pos: { x: number; y: number; z: number };
					pointAt: { x: number; y: number; z: number };
					shake?: {
						type: string;
						amplitude: number;
					};
					fov: number;
					dof?: {
						nearDof: number;
						farDof: number;
						strength: number;
						shallowMode: boolean;
					};
				};
				to?: {
					pos: { x: number; y: number; z: number };
					pointAt: { x: number; y: number; z: number };
					shake: {
						type: string;
						amplitude: number;
					};
					fov: number;
					dof?: {
						nearDof: number;
						farDof: number;
						strength: number;
						shallowMode: boolean;
					};
				};

				duration?: number;
			}[];
		};
	};
	peds?: {
		model: string;
		position: { x: number; y: number; z: number };
		rotation: { x: number; y: number; z: number } | number;
		freezePosition?: boolean;
		variations?: {
			componentId: number;
			drawableId?: number;
			textureId?: number;
		}[];
		animation?: { animDict: string; animName: string };
		scenario?: string;
	}[];
	vehicles?: {
		model: string;
		position: { x: number; y: number; z: number };
		rotation?: { x: number; y: number; z: number };
		heading?: number;
		colors: [number, number];
		freezePosition?: boolean;
		lights?: number;
		numberPlate: string;
		engine?: boolean;
		dirt?: number;
		modkit?: number;
		doors?: { [doorIndex: number]: boolean };
		tuning?: { [modId: number]: number };
	}[];
	deleteObjects?: {
		x: number;
		y: number;
		z: number;
		radius: number;
		model: string | number;
	}[];
	disableStaticEmitters?: string[];
	loadIPL?: string[];
}

// export const LOADING_SCREEN_DEFAULT_AMBIENTS: string[] = [
//   "https://cdn.arsgame.pro/files/music/BOTA.ogg",
//   "https://cdn.arsgame.pro/files/music/DeepDown.ogg",
//   "https://cdn.arsgame.pro/files/music/FakeId.ogg",
//   "https://cdn.arsgame.pro/files/music/GetOver.ogg",
//   "https://cdn.arsgame.pro/files/music/HundredMiles.ogg",
//   "https://cdn.arsgame.pro/files/music/OneKiss.ogg",
//   "https://cdn.arsgame.pro/files/music/TikTok.ogg",
//   "https://cdn.arsgame.pro/files/music/Woman.ogg",
// ];

export const CAMERA_LOADING_SCREEN_SCENES: CameraLoadingScreenSceneData[] = [
	{
		id: "main",
		mainMenu: {
			playerPos: {x: 1533.79053, y: 6623.119, z: 1.50712311},
			time: {
				hour: 13,
				minute: 10,
				second: 0,
			},
			weather: "CLEAR",
			splashScreen: {
				fadeIn: 1500,
				defaultSceneDuration: 7e3,
				transitionDuration: 2e3,
				camScenes: [
					{
						from: {
							pos: {x: 1483.96826, y: 6760.72559, z: -20.0270805},
							pointAt: {x: 1491.64966, y: 6741.7041, z: -12.7472305},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 30,
							dof: {
								nearDof: 1,
								farDof: 30,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 1e4,
					},
					{
						from: {
							pos: {x: 1493.13013, y: 6627.9126, z: 2.44088411},
							pointAt: {x: 1495.8418, y: 6631.29053, z: 2.600281},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 1,
								farDof: 50,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 1545.60327, y: 6654.479, z: 6.48325872},
							pointAt: {x: 1547.7948, y: 6649.0332, z: 1.77074158},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 1,
								farDof: 10,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 1541.30432, y: 6649.87451, z: 6.48325872},
							pointAt: {x: 1547.7948, y: 6649.0332, z: 1.77074158},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 1,
								farDof: 10,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 8e3,
					},
					{
						from: {
							pos: {x: 1501.14319, y: 6634.85352, z: 1.29143095},
							pointAt: {x: 1502.05566, y: 6635.60693, z: 1.22276545},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 1,
								farDof: 10,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 1562.49084, y: 6647.36963, z: 2.98420596},
							pointAt: {x: 1560.36816, y: 6648.51953, z: 3.01998615},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 40,
							dof: {
								nearDof: 1,
								farDof: 6,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 1537.1687, y: 6625.30127, z: 3.01284862},
							pointAt: {x: 1527.56836, y: 6629.74561, z: 2.50184679},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 25,
							dof: {
								nearDof: 1,
								farDof: 15,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 1533.76953, y: 6620.39648, z: 2.51284909},
							pointAt: {x: 1527.56836, y: 6629.74561, z: 2.50184679},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 25,
							dof: {
								nearDof: 1,
								farDof: 15,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 8e3,
					},
					{
						from: {
							pos: {x: 1495.86499, y: 6629.69287, z: 1.64574385},
							pointAt: {x: 1506.56494, y: 6612.87988, z: 3.47582316},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 13,
							dof: {
								nearDof: 1,
								farDof: 15,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 1486.00525, y: 6600.95264, z: 15.7759609},
							pointAt: {x: 1494.60437, y: 6613.31494, z: 14.8240366},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 20,
							dof: {
								nearDof: 1,
								farDof: 60,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 1486.57886, y: 6630.11328, z: 3.38183713},
							pointAt: {x: 1482.2948, y: 6644.44043, z: 3.43600988},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 20,
							dof: {
								nearDof: 1,
								farDof: 60,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 1486.57886, y: 6630.11328, z: 2.33183813},
							pointAt: {x: 1482.2948, y: 6644.44043, z: 2.34601092},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 20,
							dof: {
								nearDof: 1,
								farDof: 60,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 8e3,
					},
					{
						from: {
							pos: {x: 1541.00317, y: 6637.23828, z: 1.46332622},
							pointAt: {x: 1543.76428, y: 6638.37988, z: 1.79957092},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 19,
							dof: {
								nearDof: 1,
								farDof: 7,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 1538.02539, y: 6635.9375, z: 1.51807857},
							pointAt: {x: 1532.81177, y: 6649.896, z: 0.67993027},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 12,
							dof: {
								nearDof: 1,
								farDof: 6,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 1557.78821, y: 6661.04785, z: 3.26499271},
							pointAt: {x: 1565.67249, y: 6662.54443, z: 1.24814212},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 25,
							dof: {
								nearDof: 1,
								farDof: 10,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 1557.78821, y: 6661.04785, z: 3.26499271},
							pointAt: {x: 1584.05469, y: 6700.53516, z: 0.103681572},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 25,
							dof: {
								nearDof: 1,
								farDof: 30,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 8e3,
					},
				],
			},
		},
		peds: [
			{
				model: "a_f_m_beach_01",
				position: {x: 1548.7356, y: 6646.60254, z: 1.87852359},
				rotation: {x: -4.70000124, y: 2.14163549e-7, z: 45.805603},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@female@hands_by_sides@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "a_m_m_soucent_03",
				position: {x: 1559.9187, y: 6648.26562, z: 2.38473654},
				rotation: {x: 0, y: 0, z: -84.2144165},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_bar@male@hands_on_bar@idle_a",
					animName: "idle_c",
				},
			},
			{
				model: "g_f_y_ballas_01",
				position: {x: 1560.20813, y: 6649.74609, z: 2.61748791},
				rotation: {x: 0, y: 0, z: -95.7610703},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@casino@brawl@reacts@bar@",
					animName: "f_bar_01_gawk_loop_03",
				},
			},
			{
				model: "a_f_y_business_04",
				position: {x: 1561.81519, y: 6648.35986, z: 2.50145664},
				rotation: {x: 0, y: 0, z: 89.4556274},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@clubhouse@bar@drink@base",
					animName: "idle_a",
				},
			},
			{
				model: "a_f_y_bevhills_04",
				position: {x: 1550.94446, y: 6620.94482, z: 1.95577824},
				rotation: {x: 0, y: 0, z: 81.3665466},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@beach_party@",
					animName: "seated_female_a_idle_d",
				},
			},
			{
				model: "a_f_y_juggalo_01",
				position: {x: 1530.52588, y: 6623.55664, z: 2.54418349},
				rotation: {x: 0, y: 0, z: -53.5772705},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub_island@dancers@crowddance_groups@groupe@",
					animName: "hi_dance_crowd_11_v2_female^2",
				},
			},
			{
				model: "a_f_y_beach_01",
				position: {x: 1547.06226, y: 6646.88623, z: 1.78640342},
				rotation: {x: -4.20000172, y: 2.14018115e-7, z: 42.9840393},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_sunlounger@female@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "a_f_y_clubcust_02",
				position: {x: 1533.85229, y: 6627.1875, z: 2.51726508},
				rotation: {x: 0, y: 0, z: 49.1267357},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub_island@dancers@crowddance_facedj@hi_intensity",
					animName: "hi_dance_facedj_hu_15_v1_female^3",
				},
			},
			{
				model: "a_m_m_salton_03",
				position: {x: 1532.85889, y: 6623.97852, z: 2.52177405},
				rotation: {x: 0, y: 0, z: 64.5840988},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@crowddance_facedj@hi_intensity",
					animName: "hi_dance_facedj_17_v1_male^3",
				},
			},
			{
				model: "a_m_m_beach_01",
				position: {x: 1501.23718, y: 6618.23975, z: 2.50197721},
				rotation: {x: 0, y: 0, z: -34.9875374},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_muscle_chin_ups@male@base",
					animName: "base",
				},
			},
			{
				model: "a_m_y_vinewood_02",
				position: {x: 1527.04517, y: 6630.33936, z: 2.6085403},
				rotation: {x: 0, y: 0, z: -143.512573},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@djs@solomun@",
					animName: "temp_slmn_set_solomun",
				},
			},
			{
				model: "a_f_y_hippie_01",
				position: {x: 1512.75415, y: 6631.93994, z: 2.13129926},
				rotation: {x: -4.89999819, y: 2.14226276e-7, z: -48.330822},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "savecouch@",
					animName: "t_sleep_loop_couch",
				},
			},
			{
				model: "a_f_y_tourist_01",
				position: {x: 1509.38623, y: 6631.04199, z: 2.59243703},
				rotation: {x: 0, y: 0, z: 3.57143688},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@business@bgen@bgen_no_work@",
					animName: "sit_phone_idle_01-noworkfemale",
				},
			},
			{
				model: "a_m_m_rurmeth_01",
				position: {x: 1561.67151, y: 6661.37549, z: 1.65883613},
				rotation: {x: 27.9999771, y: -3.19999886, z: 24.0067596},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@male@hands_in_lap@idle_b",
					animName: "idle_d",
				},
			},
			{
				model: "a_f_y_topless_01",
				position: {x: 1486.052, y: 6633.28955, z: 1.90834641},
				rotation: {x: 0, y: 0, z: 19.1409988},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@female@hands_by_sides@idle_b",
					animName: "idle_f",
				},
			},
			{
				model: "a_m_y_salton_01",
				position: {x: 1553.33386, y: 6623.53418, z: 2.37230349},
				rotation: {x: 368484743e-24, y: 309777816e-24, z: 44.5316658},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				scenario: "PROP_HUMAN_BBQ",
			},
			{
				model: "a_m_y_jetski_01",
				position: {x: 1544.37109, y: 6638.92578, z: 2.40327525},
				rotation: {x: 0, y: 0, z: -35.9179497},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@garage@chassis_repair@",
					animName: "look_around_01_amy_skater_01",
				},
			},
			{
				model: "a_m_y_surfer_01",
				position: {x: 1497.38159, y: 6630.98535, z: 2.56662226},
				rotation: {x: 0, y: 0, z: 79.219902},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@casino@brawl@fights@guard@",
					animName: "argument_loop_mp_m_brawler_02",
				},
			},
			{
				model: "a_m_y_jetski_01",
				position: {x: 1543.1947, y: 6657.40234, z: -0.322343141},
				rotation: {x: 20.8455372, y: 0, z: 43.8888435},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@clubhouse@seating@male@var_a@base@",
					animName: "idle_b",
				},
			},
			{
				model: "s_f_y_shop_low",
				position: {x: 1547.43188, y: 6637.39355, z: 2.43003607},
				rotation: {x: 0, y: 0, z: -39.2043915},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_picnic@female@idle_a",
					animName: "idle_b",
				},
			},
			{
				model: "a_m_y_breakdance_01",
				position: {x: 1503.86548, y: 6618.18799, z: 2.43877125},
				rotation: {x: 6.25322405e-10, y: 155300513e-26, z: 88.2068863},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@beach_party@",
					animName: "lean_male_a_idle_b",
				},
			},
			{
				model: "s_f_y_baywatch_01",
				position: {x: 1496.09009, y: 6631.26221, z: 2.54332852},
				rotation: {x: 0, y: 0, z: -116.400871},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@beach_party@",
					animName: "lean_female_a_idle_c",
				},
			},
			{
				model: "u_f_y_lauren",
				position: {x: 1548.94519, y: 6651.25049, z: 2.73291612},
				rotation: {x: -135536557e-13, y: 1.99999833, z: 144.816757},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "timetable@tracy@sleep@",
					animName: "idle_c",
				},
			},
			{
				model: "a_m_y_stwhi_01",
				position: {x: 1550.10339, y: 6634.14551, z: 2.20641446},
				rotation: {x: 0, y: 0, z: 31.7974186},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@male@hands_in_lap@idle_a",
					animName: "idle_b",
				},
			},
			{
				model: "a_m_y_musclbeac_02",
				position: {x: 1530.80627, y: 6625.62891, z: 2.54361105},
				rotation: {x: 0, y: 0, z: -119.756653},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub_island@dancers@crowddance_facedj@hi_intensity",
					animName: "hi_dance_facedj_hu_15_v1_male^6",
				},
			},
			{
				model: "a_m_y_polynesian_01",
				position: {x: 1546.81848, y: 6621.21143, z: 1.90268731},
				rotation: {x: 0, y: 0, z: -126.127991},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@beach_party@",
					animName: "seated_male_a_idle_d",
				},
			},
			{
				model: "a_c_husky",
				position: {x: 1548.23865, y: 6638.81396, z: 1.89050555},
				rotation: {x: -2.18919873, y: -1.06799625e-7, z: 143.938812},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@rottweiler@amb@world_dog_sitting@idle_a",
					animName: "idle_c",
				},
			},
			{
				model: "a_c_dolphin",
				position: {x: 1491.36182, y: 6741.11133, z: -14.0295181},
				rotation: {x: 23.0701275, y: 9.27988594e-7, z: 133.551895},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@dolphin@move",
					animName: "swim_turn_r",
				},
			},
			{
				model: "a_c_killerwhale",
				position: {x: 1487.0011, y: 6741.30371, z: -12.3238207},
				rotation: {x: 0, y: -0, z: -126.236549},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@killerwhale@move",
					animName: "idle_turn_l",
				},
			},
			{
				model: "g_f_y_vagos_01",
				position: {x: 1533.0675, y: 6628.58301, z: 2.51810122},
				rotation: {x: 0, y: -0, z: 141.438629},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub@dancers@crowddance_facedj_transitions@from_hi_intensity",
					animName: "trans_dance_facedj_hi_to_li_07_v1_female^2",
				},
			},
			{
				model: "a_c_rhesus",
				position: {x: 1487.9965, y: 6603.1338, z: 15.312},
				rotation: {x: -9.18587685, y: 2.16216264e-7, z: 109.050674},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_sunlounger@male@idle_a",
					animName: "idle_d",
				},
			},
			{
				model: "a_c_seagull",
				position: {x: 1536.2782, y: 6639.65088, z: 1.106969},
				rotation: {x: -0, y: -0, z: -78.4371262},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@gull@amb@world_gull_standing@idle_a",
					animName: "idle_b",
				},
			},
			{
				model: "a_c_seagull",
				position: {x: 1537.00854, y: 6640.12598, z: 1.26923108},
				rotation: {x: -40989421e-13, y: -508888789e-22, z: 170.163574},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						drawableId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@gull@amb@world_gull_standing@idle_a",
					animName: "idle_a",
				},
			},
		],
		vehicles: [
			{
				model: "supervolito",
				position: {x: 1436.7189, y: 6648.2778, z: 11.9355},
				heading: 177.6,
				colors: [0, 28],
				freezePosition: !1,
				lights: 2,
				numberPlate: "LENDOS",
				engine: !1,
				dirt: 0,
				doors: {
					5: !0,
				},
				tuning: {
					48: 6,
				},
			},
			{
				model: "tropic",
				position: {x: 1485.0243, y: 6700.1987, z: 1.1255},
				heading: 149.6,
				colors: [111, 0],
				freezePosition: !0,
				lights: 2,
				numberPlate: "LENDOS",
				engine: !1,
				dirt: 0,
				doors: {
					5: !0,
				},
				tuning: {
					48: 2,
				},
			},
		],
		loadIPL: ["mj_startscreen_summer"],
	},

	{
		id: "1",
		mainMenu: {
			playerPos: {x: 417.57, y: -245.3952, z: 74.24924},
			time: {
				hour: 23,
				minute: 27,
				second: 0,
			},
			weather: "CLEAR",
			snow: !1,
			ambientMusic: [
				"https://cdn.arsgame.pro/files/music/AWAY.ogg",
				"https://cdn.arsgame.pro/files/music/La_Romana.ogg",
				"https://cdn.arsgame.pro/files/music/Callaita.ogg",
				"https://cdn.arsgame.pro/files/music/COMO_UN_BEBE.ogg",
				"https://cdn.arsgame.pro/files/music/Rrrrico.ogg",
				"https://cdn.arsgame.pro/files/music/SG.ogg",
				"https://cdn.arsgame.pro/files/music/Voodoo.ogg",
				"https://cdn.arsgame.pro/files/music/TheMood.ogg",
				"https://cdn.arsgame.pro/files/music/LaVainaSePrendio.ogg",
			],
			splashScreen: {
				fadeIn: 1500,
				defaultSceneDuration: 5e3,
				transitionDuration: 2e3,
				camScenes: [
					{
						from: {
							pos: {x: 441.6356, y: -267.0901, z: 71.75332},
							pointAt: {x: 431.3993, y: -258.3128, z: 70.30997},
							fov: 40,
							dof: {
								nearDof: 2,
								farDof: 5,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 435.7891, y: -266.0482, z: 91.25694},
							pointAt: {x: 437.6809, y: -260.9068, z: 69.79926},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 43,
						},
						to: {
							pos: {x: 429.3665, y: -263.575, z: 91.25694},
							pointAt: {x: 431.1938, y: -258.4684, z: 69.79926},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 43,
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 439.5769, y: -255.0066, z: 74.89699},
							pointAt: {x: 440.4311, y: -256.7866, z: 74.89783},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 45,
							dof: {
								nearDof: 0,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 422.3689, y: -263.0855, z: 71.50049},
							pointAt: {x: 426.7594, y: -263.8123, z: 71.53094},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 33,
							dof: {
								nearDof: 0,
								farDof: 8,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 427.9396, y: -274.4458, z: 72.74697},
							pointAt: {x: 434.9877, y: -255.6629, z: 73.25294},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 35,
							dof: {
								nearDof: 5,
								farDof: 30,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 429.9746, y: -269.0444, z: 72.74697},
							pointAt: {x: 434.9877, y: -255.6629, z: 73.25294},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 5,
								farDof: 30,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 428.5129, y: -255.9117, z: 74.9686},
							pointAt: {x: 429.5041, y: -253.3664, z: 74.94},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 447.35, y: -262.55, z: 70.53816},
							pointAt: {x: 444.57, y: -261.51, z: 70.56},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 30,
							dof: {
								nearDof: 1,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 438.8867, y: -267.5786, z: 71.70633},
							pointAt: {x: 440.2265, y: -268.5744, z: 71.45898},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 2,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 439.4761, y: -267.371, z: 71.70633},
							pointAt: {x: 440.2265, y: -268.5744, z: 71.45898},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 38,
							dof: {
								nearDof: 0,
								farDof: 2,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 438.1888, y: -263.4052, z: 70.64851},
							pointAt: {x: 442.9548, y: -266.3503, z: 70.66},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 41,
							dof: {
								nearDof: 0,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 419.4036, y: -258.7137, z: 71.18},
							pointAt: {x: 420.3923, y: -255.7682, z: 71.1},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 4,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 427.0503, y: -256.578, z: 71.1397},
							pointAt: {x: 425.1963, y: -255.0862, z: 71.40678},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.5,
							},
							fov: 35,
							dof: {
								nearDof: 0,
								farDof: 4,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 425.9315, y: -257.1624, z: 71.4997},
							pointAt: {x: 425.1963, y: -255.0862, z: 71.40678},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 0,
								farDof: 4,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 428.3182, y: -255.3753, z: 71.05},
							pointAt: {x: 430.4212, y: -253.6216, z: 70.94956},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 0,
								farDof: 2.5,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
				],
			},
		},
		peds: [
			{
				model: "ig_sol",
				position: {x: 439.874725, y: -268.82251, z: 71.2440109},
				rotation: {x: 0, y: 0, z: 15.6528492},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@djs@solomun@",
					animName: "temp_slmn_set_solomun",
				},
			},
			{
				model: "a_f_y_beach_01",
				position: {x: 432.150787, y: -258.405701, z: 70.188797},
				rotation: {x: 0, y: 0, z: 158.965271},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@female@hands_by_sides@idle_b",
					animName: "idle_d",
				},
			},
			{
				model: "a_f_y_business_04",
				position: {x: 419.396484, y: -257.572296, z: 71.1543427},
				rotation: {x: 0, y: 0, z: 65.5730667},
				freezePosition: !0,
				variations: [
					{
						componentId: 1,
						textureId: 0,
					},
				],
				animation: {
					animDict: "savecouch@",
					animName: "t_sleep_loop_couch",
				},
			},
			{
				model: "u_f_y_jewelass_01",
				position: {x: 439.608948, y: -257.175537, z: 70.687767},
				rotation: {x: 0, y: 0, z: 175.693146},
				freezePosition: !0,
				variations: [
					{
						componentId: 1,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_chair@female@arms_folded@idle_a",
					animName: "idle_c",
				},
			},
			{
				model: "a_m_y_gay_01",
				position: {x: 423.761963, y: -252.603699, z: 71.2541656},
				rotation: {x: 0, y: 0, z: 172.20047},
				freezePosition: !1,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_leaning@male@wall@back@foot_up@idle_a",
					animName: "idle_c",
				},
			},
			{
				model: "a_m_y_jetski_01",
				position: {x: 433.298828, y: -258.914093, z: 70.2670593},
				rotation: {x: 0, y: 0, z: 159.84407},
				freezePosition: !0,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				scenario: "world_human_seat_wall",
			},
			{
				model: "u_m_m_willyfist",
				position: {x: 439.717438, y: -256.098236, z: 74.5611343},
				rotation: {x: 0, y: 0, z: -28.8628311},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"amb@world_human_leaning@male@wall@back@legs_crossed@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "u_m_y_dancerave_01",
				position: {x: 426.336273, y: -255.440826, z: 71.2468033},
				rotation: {x: 0, y: 0, z: 86.016983},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@podium_dancers@",
					animName: "hi_dance_facedj_17_v2_male^5",
				},
			},
			{
				model: "u_f_y_dancerave_01",
				position: {x: 425.25351, y: -254.83139, z: 71.2434998},
				rotation: {x: 0, y: 0, z: -178.066101},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@podium_dancers@",
					animName: "hi_dance_facedj_17_v2_female^2",
				},
			},
			{
				model: "u_f_y_spyactress",
				position: {x: 431.423462, y: -253.043427, z: 74.5441437},
				rotation: {x: 0, y: 0, z: 147.89209},
				freezePosition: !0,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@club_ambientpeds@",
					animName: "li-mi_amb_club_06_base_female^2",
				},
			},
			{
				model: "u_f_y_dancerave_01",
				position: {x: 424.667114, y: -256.031097, z: 71.2532349},
				rotation: {x: 0, y: 0, z: -118.734421},
				freezePosition: !1,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub@dancers@crowddance_facedj@low_intesnsity",
					animName: "li_dance_facedj_11_v1_female^3",
				},
			},
			{
				model: "u_m_m_jesus_01",
				position: {x: 430.385315, y: -253.357346, z: 74.6730042},
				rotation: {x: 0, y: 0, z: 159.463959},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_wall@male@hands_in_lap@base",
					animName: "base",
				},
			},
			{
				model: "u_m_m_partytarget",
				position: {x: 430.678558, y: -254.065399, z: 71.690033},
				rotation: {x: 0, y: 0, z: 83.1689987},
				freezePosition: !0,
				variations: [
					{
						componentId: 1,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_STUPOR",
			},
			{
				model: "cs_jimmydisanto",
				position: {x: 445.069763, y: -261.13382, z: 71.235611},
				rotation: {x: 0, y: 0, z: 164.597031},
				freezePosition: !1,
				variations: [
					{
						componentId: 5,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_STUPOR",
			},
			{
				model: "a_f_y_tourist_01",
				position: {x: 442.584229, y: -258.425232, z: 71.2430878},
				rotation: {x: 0, y: 0, z: -140.096054},
				freezePosition: !1,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_SMOKING_POT",
			},
			{
				model: "a_f_y_hipster_02",
				position: {x: 439.297089, y: -264.426544, z: 71.1949387},
				rotation: {x: 0, y: 0, z: 79.7905655},
				freezePosition: !0,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_PICNIC",
			},
			{
				model: "u_f_y_dancerave_01",
				position: {x: 443.411011, y: -259.25296, z: 71.2518387},
				rotation: {x: 0, y: 0, z: 26.718441},
				freezePosition: !1,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_HANG_OUT_STREET",
			},
			{
				model: "u_m_y_dancerave_01",
				position: {x: 424.035767, y: -264.050537, z: 71.250206},
				rotation: {x: 0, y: 0, z: -55.8904915},
				freezePosition: !1,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_STAND_MOBILE",
			},
			{
				model: "a_m_y_vinewood_01",
				position: {x: 423.012695, y: -259.551514, z: 71.2333832},
				rotation: {x: 0, y: 0, z: -34.9930573},
				freezePosition: !1,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_STAND_MOBILE",
			},
			{
				model: "a_m_m_mlcrisis_01",
				position: {x: 420.966309, y: -256.126526, z: 71.2568207},
				rotation: {x: 0, y: 0, z: -121.275101},
				freezePosition: !0,
				variations: [
					{
						componentId: 5,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@scripted@carmeet@tun_meet_ig2_race@",
					animName: "base",
				},
			},
			{
				model: "a_m_y_stbla_02",
				position: {x: 417.077698, y: -260.188446, z: 70.6770935},
				rotation: {x: 0, y: 0, z: -102.026817},
				freezePosition: !0,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_chair@male@generic_skinny@base",
					animName: "base",
				},
			},
			{
				model: "u_m_y_dancerave_01",
				position: {x: 441.412384, y: -261.795166, z: 71.2452087},
				rotation: {x: 0, y: 0, z: -160.691208},
				freezePosition: !1,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@black_madonna_entourage@",
					animName: "hi_dance_facedj_09_v2_male^5",
				},
			},
			{
				model: "a_m_y_vinewood_04",
				position: {x: 441.567719, y: -263.092957, z: 71.2465134},
				rotation: {x: 0, y: 0, z: 12.887846},
				freezePosition: !1,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub@dancers@crowddance_facedj@low_intesnsity",
					animName: "li_dance_facedj_13_v2_male^4",
				},
			},
			{
				model: "a_m_y_business_02",
				position: {x: 436.75412, y: -258.801727, z: 71.254631},
				rotation: {x: 0, y: 0, z: 81.7725601},
				freezePosition: !1,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub_island@dancers@crowddance_facedj_transitions@",
					animName: "trans_dance_facedj_mi_to_li_09_v1_male^5",
				},
			},
			{
				model: "u_f_y_dancerave_01",
				position: {x: 442.691376, y: -262.228912, z: 71.2429428},
				rotation: {x: 0, y: 0, z: 127.189468},
				freezePosition: !1,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@crowddance_facedj@",
					animName: "hi_dance_facedj_09_v1_female^3",
				},
			},
			{
				model: "a_f_y_hipster_03",
				position: {x: 432.228302, y: -254.580231, z: 71.2525864},
				rotation: {x: 0, y: 0, z: -101.496841},
				freezePosition: !1,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub@dancers@club_ambientpeds@low-med_intensity",
					animName: "li-mi_amb_club_09_v1_female^3",
				},
			},
			{
				model: "a_f_y_vinewood_04",
				position: {x: 436.243805, y: -258.326721, z: 71.2500229},
				rotation: {x: 0, y: 0, z: 162.069061},
				freezePosition: !1,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@crowddance_groups@hi_intensity",
					animName: "hi_dance_crowd_09_v1_female^1",
				},
			},
		],
		deleteObjects: [
			{
				x: 413.3616,
				y: -255.1277,
				z: 70.23516,
				radius: 1,
				model: 2580107545,
			},
			{
				x: 410.4957,
				y: -259.38,
				z: 70.23577,
				radius: 1,
				model: 977744387,
			},
			{
				x: 406.1225,
				y: -255.0734,
				z: 70.64162,
				radius: 1,
				model: 702477265,
			},
			{
				x: 406.1866,
				y: -256.1353,
				z: 70.24013,
				radius: 1,
				model: 2533307946,
			},
			{
				x: 407.1402,
				y: -255.0118,
				z: 70.24013,
				radius: 1,
				model: 2533307946,
			},
			{
				x: 406.0504,
				y: -253.9627,
				z: 70.24013,
				radius: 1,
				model: 2533307946,
			},
			{
				x: 415.6478,
				y: -250.0494,
				z: 70.62975,
				radius: 1,
				model: 4087940966,
			},
			{
				x: 418.9924,
				y: -251.3105,
				z: 70.64227,
				radius: 1,
				model: 4087940966,
			},
			{
				x: 431.9688,
				y: -255.5809,
				z: 70.2565,
				radius: 1,
				model: 3702106121,
			},
			{
				x: 434.5309,
				y: -253.83,
				z: 73.507,
				radius: 1,
				model: 2580107545,
			},
			{
				x: 427.7083,
				y: -251.3617,
				z: 73.925,
				radius: 1,
				model: 4087940966,
			},
			{
				x: 428.4743,
				y: -251.6326,
				z: 73.50294,
				radius: 1,
				model: 2533307946,
			},
			{
				x: 427.0161,
				y: -251.1125,
				z: 73.50294,
				radius: 1,
				model: 2533307946,
			},
		],
		disableStaticEmitters: ["collision_781bnhb", "collision_8cue4t5"],
		loadIPL: ["mj_startscreen_autumn"],
	},
	// intro halloween

	{
		id: "2",
		mainMenu: {
			playerPos: {x: 417.57, y: -245.3952, z: 74.24924},
			time: {
				hour: 23,
				minute: 27,
				second: 0,
			},
			weather: "CLEAR",
			snow: !1,
			ambientMusic: [
				"https://cdn.arsgame.pro/files/music/Blinding_Lights.ogg",
				"https://cdn.arsgame.pro/files/music/Ghostbusters.ogg",
				"https://cdn.arsgame.pro/files/music/Men_In_Black.ogg",
				"https://cdn.arsgame.pro/files/music/Smooth_Criminal.ogg",
				"https://cdn.arsgame.pro/files/music/Somebodys_Watching_Me.ogg",
				"https://cdn.arsgame.pro/files/music/Spooky_Scary_Skeletons.ogg",
				"https://cdn.arsgame.pro/files/music/Super_Freak.ogg",
				"https://cdn.arsgame.pro/files/music/This_Is_Halloween.ogg",
				"https://cdn.arsgame.pro/files/music/Thriller.ogg",
			],
			splashScreen: {
				fadeIn: 1500,
				defaultSceneDuration: 5e3,
				transitionDuration: 2e3,
				camScenes: [
					{
						from: {
							pos: {x: 441.6356, y: -267.0901, z: 71.75332},
							pointAt: {x: 431.3993, y: -258.3128, z: 70.30997},
							fov: 40,
							dof: {
								nearDof: 2,
								farDof: 5,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 435.7891, y: -266.0482, z: 91.25694},
							pointAt: {x: 437.6809, y: -260.9068, z: 69.79926},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 43,
						},
						to: {
							pos: {x: 429.3665, y: -263.575, z: 91.25694},
							pointAt: {x: 431.1938, y: -258.4684, z: 69.79926},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 43,
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 439.5769, y: -255.0066, z: 74.89699},
							pointAt: {x: 440.4311, y: -256.7866, z: 74.89783},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 45,
							dof: {
								nearDof: 0,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 422.3689, y: -263.0855, z: 71.50049},
							pointAt: {x: 426.7594, y: -263.8123, z: 71.53094},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 33,
							dof: {
								nearDof: 0,
								farDof: 8,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 427.9396, y: -274.4458, z: 72.74697},
							pointAt: {x: 434.9877, y: -255.6629, z: 73.25294},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 35,
							dof: {
								nearDof: 5,
								farDof: 30,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 429.9746, y: -269.0444, z: 72.74697},
							pointAt: {x: 434.9877, y: -255.6629, z: 73.25294},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 5,
								farDof: 30,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 428.5129, y: -255.9117, z: 74.9686},
							pointAt: {x: 429.5041, y: -253.3664, z: 74.94},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 447.35, y: -262.55, z: 70.53816},
							pointAt: {x: 444.57, y: -261.51, z: 70.56},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 30,
							dof: {
								nearDof: 1,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 438.8867, y: -267.5786, z: 71.70633},
							pointAt: {x: 440.2265, y: -268.5744, z: 71.45898},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 2,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 439.4761, y: -267.371, z: 71.70633},
							pointAt: {x: 440.2265, y: -268.5744, z: 71.45898},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 38,
							dof: {
								nearDof: 0,
								farDof: 2,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 438.1888, y: -263.4052, z: 70.64851},
							pointAt: {x: 442.9548, y: -266.3503, z: 70.66},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 41,
							dof: {
								nearDof: 0,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 419.4036, y: -258.7137, z: 71.18},
							pointAt: {x: 420.3923, y: -255.7682, z: 71.1},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 4,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 427.0503, y: -256.578, z: 71.1397},
							pointAt: {x: 425.1963, y: -255.0862, z: 71.40678},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.5,
							},
							fov: 35,
							dof: {
								nearDof: 0,
								farDof: 4,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 425.9315, y: -257.1624, z: 71.4997},
							pointAt: {x: 425.1963, y: -255.0862, z: 71.40678},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 0,
								farDof: 4,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 428.3182, y: -255.3753, z: 71.05},
							pointAt: {x: 430.4212, y: -253.6216, z: 70.94956},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 0,
								farDof: 2.5,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
				],
			},
		},
		peds: [
			{
				model: "s_m_m_movspace_01",
				position: {x: 439.874725, y: -268.82251, z: 71.2440109},
				rotation: {x: 0, y: 0, z: 15.6528492},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@djs@solomun@",
					animName: "temp_slmn_set_solomun",
				},
			},
			{
				model: "u_m_y_zombie_01",
				position: {x: 432.150787, y: -258.405701, z: 70.188797},
				rotation: {x: 0, y: 0, z: 158.965271},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@female@hands_by_sides@idle_b",
					animName: "idle_d",
				},
			},
			{
				model: "cs_orleans",
				position: {x: 419.396484, y: -257.572296, z: 71.1543427},
				rotation: {x: 0, y: 0, z: 65.5730667},
				freezePosition: !0,
				variations: [
					{
						componentId: 1,
						textureId: 0,
					},
				],
				animation: {
					animDict: "savecouch@",
					animName: "t_sleep_loop_couch",
				},
			},
			{
				model: "u_m_y_zombie_01",
				position: {x: 439.608948, y: -257.175537, z: 70.687767},
				rotation: {x: 0, y: 0, z: 175.693146},
				freezePosition: !0,
				variations: [
					{
						componentId: 1,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_chair@female@arms_folded@idle_a",
					animName: "idle_c",
				},
			},
			{
				model: "s_m_m_movalien_01",
				position: {x: 423.761963, y: -252.603699, z: 71.2541656},
				rotation: {x: 0, y: 0, z: 172.20047},
				freezePosition: !1,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_leaning@male@wall@back@foot_up@idle_a",
					animName: "idle_c",
				},
			},
			{
				model: "u_m_y_zombie_01",
				position: {x: 433.298828, y: -258.914093, z: 70.2670593},
				rotation: {x: 0, y: 0, z: 159.84407},
				freezePosition: !0,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				scenario: "world_human_seat_wall",
			},
			{
				model: "s_m_m_movalien_01",
				position: {x: 439.717438, y: -256.098236, z: 74.5611343},
				rotation: {x: 0, y: 0, z: -28.8628311},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"amb@world_human_leaning@male@wall@back@legs_crossed@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "cs_orleans",
				position: {x: 426.336273, y: -255.440826, z: 71.2468033},
				rotation: {x: 0, y: 0, z: 86.016983},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@podium_dancers@",
					animName: "hi_dance_facedj_17_v2_male^5",
				},
			},
			{
				model: "s_m_m_movalien_01",
				position: {x: 425.25351, y: -254.83139, z: 71.2434998},
				rotation: {x: 0, y: 0, z: -178.066101},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@podium_dancers@",
					animName: "hi_dance_facedj_17_v2_female^2",
				},
			},
			{
				model: "s_m_m_movalien_01",
				position: {x: 431.423462, y: -253.043427, z: 74.5441437},
				rotation: {x: 0, y: 0, z: 147.89209},
				freezePosition: !0,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@club_ambientpeds@",
					animName: "li-mi_amb_club_06_base_female^2",
				},
			},
			{
				model: "u_m_y_zombie_01",
				position: {x: 424.667114, y: -256.031097, z: 71.2532349},
				rotation: {x: 0, y: 0, z: -118.734421},
				freezePosition: !1,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub@dancers@crowddance_facedj@low_intesnsity",
					animName: "li_dance_facedj_11_v1_female^3",
				},
			},
			{
				model: "u_m_m_jesus_01",
				position: {x: 430.385315, y: -253.357346, z: 74.6730042},
				rotation: {x: 0, y: 0, z: 159.463959},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_wall@male@hands_in_lap@base",
					animName: "base",
				},
			},
			{
				model: "s_m_m_movalien_01",
				position: {x: 430.678558, y: -254.065399, z: 71.690033},
				rotation: {x: 0, y: 0, z: 83.1689987},
				freezePosition: !0,
				variations: [
					{
						componentId: 1,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_STUPOR",
			},
			{
				model: "s_m_m_movalien_01",
				position: {x: 445.069763, y: -261.13382, z: 71.235611},
				rotation: {x: 0, y: 0, z: 164.597031},
				freezePosition: !1,
				variations: [
					{
						componentId: 5,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_STUPOR",
			},
			{
				model: "u_m_y_zombie_01",
				position: {x: 442.584229, y: -258.425232, z: 71.2430878},
				rotation: {x: 0, y: 0, z: -140.096054},
				freezePosition: !1,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_SMOKING_POT",
			},
			{
				model: "u_m_y_zombie_01",
				position: {x: 439.297089, y: -264.426544, z: 71.1949387},
				rotation: {x: 0, y: 0, z: 79.7905655},
				freezePosition: !0,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_PICNIC",
			},
			{
				model: "s_m_m_movalien_01",
				position: {x: 443.411011, y: -259.25296, z: 71.2518387},
				rotation: {x: 0, y: 0, z: 26.718441},
				freezePosition: !1,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_HANG_OUT_STREET",
			},
			{
				model: "s_m_m_movalien_01",
				position: {x: 424.035767, y: -264.050537, z: 71.250206},
				rotation: {x: 0, y: 0, z: -55.8904915},
				freezePosition: !1,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_STAND_MOBILE",
			},
			{
				model: "u_m_y_zombie_01",
				position: {x: 423.012695, y: -259.551514, z: 71.2333832},
				rotation: {x: 0, y: 0, z: -34.9930573},
				freezePosition: !1,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_STAND_MOBILE",
			},
			{
				model: "u_m_y_zombie_01",
				position: {x: 420.966309, y: -256.126526, z: 71.2568207},
				rotation: {x: 0, y: 0, z: -121.275101},
				freezePosition: !0,
				variations: [
					{
						componentId: 5,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@scripted@carmeet@tun_meet_ig2_race@",
					animName: "base",
				},
			},
			{
				model: "u_m_y_zombie_01",
				position: {x: 417.077698, y: -260.188446, z: 70.6770935},
				rotation: {x: 0, y: 0, z: -102.026817},
				freezePosition: !0,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_chair@male@generic_skinny@base",
					animName: "base",
				},
			},
			{
				model: "s_m_m_movalien_01",
				position: {x: 441.412384, y: -261.795166, z: 71.2452087},
				rotation: {x: 0, y: 0, z: -160.691208},
				freezePosition: !1,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@black_madonna_entourage@",
					animName: "hi_dance_facedj_09_v2_male^5",
				},
			},
			{
				model: "a_c_rhesus",
				position: {x: 441.567719, y: -263.092957, z: 71.2465134},
				rotation: {x: 0, y: 0, z: 12.887846},
				freezePosition: !1,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub@dancers@crowddance_facedj@low_intesnsity",
					animName: "li_dance_facedj_13_v2_male^4",
				},
			},
			{
				model: "u_m_y_rsranger_01",
				position: {x: 436.75412, y: -258.801727, z: 71.254631},
				rotation: {x: 0, y: 0, z: 81.7725601},
				freezePosition: !1,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub_island@dancers@crowddance_facedj_transitions@",
					animName: "trans_dance_facedj_mi_to_li_09_v1_male^5",
				},
			},
			{
				model: "u_m_y_rsranger_01",
				position: {x: 442.691376, y: -262.228912, z: 71.2429428},
				rotation: {x: 0, y: 0, z: 127.189468},
				freezePosition: !1,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@crowddance_facedj@",
					animName: "hi_dance_facedj_09_v1_female^3",
				},
			},
			{
				model: "a_c_rhesus",
				position: {x: 432.228302, y: -254.580231, z: 71.2525864},
				rotation: {x: 0, y: 0, z: -101.496841},
				freezePosition: !1,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@amb@nightclub@dancers@club_ambientpeds@low-med_intensity",
					animName: "li-mi_amb_club_09_v1_female^3",
				},
			},
			{
				model: "u_m_y_rsranger_01",
				position: {x: 436.243805, y: -258.326721, z: 71.2500229},
				rotation: {x: 0, y: 0, z: 162.069061},
				freezePosition: !1,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@crowddance_groups@hi_intensity",
					animName: "hi_dance_crowd_09_v1_female^1",
				},
			},
		],
		deleteObjects: [
			{
				x: 413.3616,
				y: -255.1277,
				z: 70.23516,
				radius: 1,
				model: 2580107545,
			},
			{
				x: 410.4957,
				y: -259.38,
				z: 70.23577,
				radius: 1,
				model: 977744387,
			},
			{
				x: 406.1225,
				y: -255.0734,
				z: 70.64162,
				radius: 1,
				model: 702477265,
			},
			{
				x: 406.1866,
				y: -256.1353,
				z: 70.24013,
				radius: 1,
				model: 2533307946,
			},
			{
				x: 407.1402,
				y: -255.0118,
				z: 70.24013,
				radius: 1,
				model: 2533307946,
			},
			{
				x: 406.0504,
				y: -253.9627,
				z: 70.24013,
				radius: 1,
				model: 2533307946,
			},
			{
				x: 415.6478,
				y: -250.0494,
				z: 70.62975,
				radius: 1,
				model: 4087940966,
			},
			{
				x: 418.9924,
				y: -251.3105,
				z: 70.64227,
				radius: 1,
				model: 4087940966,
			},
			{
				x: 431.9688,
				y: -255.5809,
				z: 70.2565,
				radius: 1,
				model: 3702106121,
			},
			{
				x: 434.5309,
				y: -253.83,
				z: 73.507,
				radius: 1,
				model: 2580107545,
			},
			{
				x: 427.7083,
				y: -251.3617,
				z: 73.925,
				radius: 1,
				model: 4087940966,
			},
			{
				x: 428.4743,
				y: -251.6326,
				z: 73.50294,
				radius: 1,
				model: 2533307946,
			},
			{
				x: 427.0161,
				y: -251.1125,
				z: 73.50294,
				radius: 1,
				model: 2533307946,
			},
		],
		disableStaticEmitters: ["collision_781bnhb", "collision_8cue4t5"],
		loadIPL: ["mj_startscreen_autumn"],
	},

	//intro xmas 2
	{
		id: "3",
		mainMenu: {
			playerPos: {x: 3301.14722, y: 5176.35205, z: 19.484026},
			time: {
				hour: 21,
				minute: 0,
				second: 0,
			},
			weather: "CLEAR",
			snow: !0,
			ambientMusic: [
				"https://cdn.arsgame.pro/files/music/oneGreaterThanOne.ogg",
				"https://cdn.arsgame.pro/files/music/Sunflower.ogg",
				"https://cdn.arsgame.pro/files/music/HeatWaves.ogg",
				"https://cdn.arsgame.pro/files/music/Cities.ogg",
				"https://cdn.arsgame.pro/files/music/MoyMarmeladniy.ogg",
				"https://cdn.arsgame.pro/files/music/WhereWeComeFrom.ogg",
				"https://cdn.arsgame.pro/files/music/SilkAndCologne.ogg",
				"https://cdn.arsgame.pro/files/music/LilNasXHoliday.ogg",
			],
			splashScreen: {
				fadeIn: 1500,
				defaultSceneDuration: 5e3,
				transitionDuration: 2e3,
				camScenes: [
					{
						from: {
							pos: {x: 3301.14722, y: 5176.35205, z: 19.484026},
							pointAt: {x: 3300.97681, y: 5175.45215, z: 19.4872799},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 50,
							dof: {
								nearDof: 1,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3309.06421, y: 5182.146, z: 19.9708157},
							pointAt: {x: 3308.29077, y: 5181.62012, z: 19.9839725},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 5,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 4e3,
					},
					{
						from: {
							pos: {x: 3306.4397, y: 5178.74707, z: 19.5877438},
							pointAt: {x: 3305.17603, y: 5177.90088, z: 19.6398258},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 40,
							dof: {
								nearDof: 1,
								farDof: 4,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 3305.46997, y: 5179.68311, z: 20.0977554},
							pointAt: {x: 3304.7561, y: 5177.1709, z: 19.8562908},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.5,
							},
							fov: 35,
							dof: {
								nearDof: 1,
								farDof: 6,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 8e3,
					},
					{
						from: {
							pos: {x: 3304, y: 5180.76416, z: 19.1540184},
							pointAt: {x: 3302.8916, y: 5180.82861, z: 19.1959534},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 30,
							dof: {
								nearDof: 0,
								farDof: 2,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 4e3,
					},
					{
						from: {
							pos: {x: 3298.63403, y: 5174.28076, z: 23.6242943},
							pointAt: {x: 3296.86108, y: 5177.31299, z: 23.4286804},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 40,
							dof: {
								nearDof: 1,
								farDof: 5,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 4e3,
					},
					{
						from: {
							pos: {x: 3299.49048, y: 5180.04736, z: 18.8240108},
							pointAt: {x: 3300.23193, y: 5178.88965, z: 18.8189583},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.1,
							},
							fov: 35,
							dof: {
								nearDof: 0,
								farDof: 2,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 3299.49048, y: 5180.04736, z: 18.8240108},
							pointAt: {x: 3298.98901, y: 5177.49365, z: 19.3065968},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.1,
							},
							fov: 35,
							dof: {
								nearDof: 1,
								farDof: 4,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 7e3,
					},
					{
						from: {
							pos: {x: 3309.93823, y: 5183.21484, z: 20.0040379},
							pointAt: {x: 3310.96997, y: 5185.29688, z: 20.0030098},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 0,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3301.86865, y: 5170.89453, z: 23.3784199},
							pointAt: {x: 3301.95947, y: 5172.65771, z: 23.4355202},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 4,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3296.71997, y: 5176.90771, z: 19.8940353},
							pointAt: {x: 3306.66992, y: 5176.1416, z: 19.8362045},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 38,
							dof: {
								nearDof: 0,
								farDof: 5,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 3297.15039, y: 5176.64062, z: 21.2361584},
							pointAt: {x: 3297.68848, y: 5176.25049, z: 21.2876053},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 38,
							dof: {
								nearDof: 0,
								farDof: 1,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 3297.15039, y: 5176.64062, z: 21.2361584},
							pointAt: {x: 3297.68848, y: 5176.25049, z: 21.2876053},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 38,
							dof: {
								nearDof: 0,
								farDof: 1,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 2e3,
					},
					{
						from: {
							pos: {x: 3299.86084, y: 5172.47852, z: 19.1640186},
							pointAt: {x: 3302.76685, y: 5172.31689, z: 19.2804966},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 38,
							dof: {
								nearDof: 0,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3304.54443, y: 5170.37695, z: 19.5930557},
							pointAt: {x: 3307.68433, y: 5170.93311, z: 19.7903786},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 8,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3306.94531, y: 5177.08398, z: 21.1910801},
							pointAt: {x: 3306.7168, y: 5178.30762, z: 21.0238266},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 20,
							dof: {
								nearDof: 0,
								farDof: 1,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 3306.94531, y: 5177.08398, z: 21.1910801},
							pointAt: {x: 3303.40479, y: 5182.72852, z: 20.713604},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 20,
							dof: {
								nearDof: 1,
								farDof: 10,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 4e3,
					},
					{
						from: {
							pos: {x: 3306.94531, y: 5177.08398, z: 21.1910801},
							pointAt: {x: 3303.40479, y: 5182.72852, z: 20.713604},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 20,
							dof: {
								nearDof: 1,
								farDof: 10,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 2e3,
					},
				],
			},
		},
		peds: [
			{
				model: "a_c_cat_01",
				position: {x: 3300.7937, y: 5175.38281, z: 19.3612022},
				rotation: {x: -605892501e-14, y: -0, z: -155.628113},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@cat@amb@world_cat_sleeping_ground@base",
					animName: "base",
				},
			},
			{
				model: "g_f_importexport_01",
				position: {x: 3300.41357, y: 5175.35107, z: 20.0763283},
				rotation: {x: 0, y: -0, z: -134.862579},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@business@bgen@bgen_no_work@",
					animName: "sit_phone_idle_01_nowork",
				},
			},
			{
				model: "a_m_y_bevhills_01",
				position: {x: 3303.01685, y: 5172.32129, z: 19.6163921},
				rotation: {x: 0, y: -0, z: -160.31604},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_AA_COFFEE",
			},
			{
				model: "a_f_y_tourist_01",
				position: {x: 3302.62964, y: 5171.29248, z: 19.1639843},
				rotation: {x: 0, y: 0, z: -43.0577049},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_chair@female@arms_folded@idle_a",
					animName: "idle_b",
				},
			},
			{
				model: "a_f_y_business_04",
				position: {x: 3304.68066, y: 5178.32324, z: 19.6449108},
				rotation: {x: -0.0433241427, y: -0.000386908068, z: -138.585892},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@crowddance_facedj@",
					animName: "mi_dance_facedj_17_v1_female^4",
				},
			},
			{
				model: "u_f_y_spyactress",
				position: {x: 3305.90527, y: 5170.14502, z: 19.1602097},
				rotation: {x: 0, y: 0, z: 46.145359},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@female@hands_by_sides@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "a_f_y_bevhills_01",
				position: {x: 3296.89917, y: 5176.70654, z: 23.4442654},
				rotation: {x: 0, y: -0, z: 62.4663849},
				freezePosition: !0,
				variations: [
					{
						componentId: 1,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_STAND_MOBILE",
			},
			{
				model: "u_f_y_lauren",
				position: {x: 3304.78003, y: 5176.72412, z: 19.6582737},
				rotation: {x: 0, y: -0, z: 17.3477669},
				freezePosition: !0,
				variations: [
					{
						componentId: 1,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@crowddance_facedj@hi_intensity",
					animName: "hi_dance_facedj_17_v2_female^3",
				},
			},
			{
				model: "u_f_y_mistress",
				position: {x: 3311.14526, y: 5185.47559, z: 19.6147366},
				rotation: {x: 0, y: -0, z: 157.963928},
				freezePosition: !0,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@club_ambientpeds@",
					animName: "li-mi_amb_club_06_base_female^2",
				},
			},
			{
				model: "a_f_y_vinewood_04",
				position: {x: 3305.75439, y: 5174.19678, z: 19.1663857},
				rotation: {x: -1.06623716e-7, y: -159027747e-23, z: 168.74086},
				freezePosition: !0,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_chair@female@legs_crossed@idle_b",
					animName: "idle_d",
				},
			},
			{
				model: "a_f_y_soucent_03",
				position: {x: 3298.46582, y: 5175.23438, z: 23.1018276},
				rotation: {x: -0.541902244, y: 8.00448561e-8, z: 51.308342},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@female@hands_by_sides@idle_b",
					animName: "idle_d",
				},
			},
			{
				model: "u_f_y_jewelass_01",
				position: {x: 3311.20239, y: 5184.35986, z: 19.6157475},
				rotation: {x: 0, y: 0, z: 32.7526894},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "missheistdockssetup1ig_10@idle_c",
					animName: "talk_pipe_c_worker2",
				},
			},
			{
				model: "u_f_y_hotposh_01",
				position: {x: 3308.02271, y: 5181.35352, z: 19.4632721},
				rotation: {x: 0, y: 0, z: -33.701107},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_bar@female@elbows_on_bar@idle_a",
					animName: "idle_b",
				},
			},
			{
				model: "a_f_y_yoga_01",
				position: {x: 3302.13208, y: 5172.83838, z: 23.3660946},
				rotation: {x: 0, y: 0, z: 47.9974709},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@mp_bedmid@left_var_02",
					animName: "f_sleep_l_loop_bighouse",
				},
			},
			{
				model: "a_m_m_bevhills_02",
				position: {x: 3303.18799, y: 5182.85303, z: 20.4526691},
				rotation: {x: 0, y: -0, z: -127.81752},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@male@elbows_on_knees@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "a_m_y_bevhills_02",
				position: {x: 3308.97998, y: 5179.32031, z: 19.6153851},
				rotation: {x: 0, y: 0, z: 42.7566147},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"amb@world_human_leaning@female@wall@back@holding_elbow@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "a_m_y_business_02",
				position: {x: 3305.29272, y: 5177.78516, z: 19.6450558},
				rotation: {x: 0, y: -0, z: 141.035919},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_PARTYING",
			},
			{
				model: "a_m_y_jetski_01",
				position: {x: 3302.54126, y: 5173.48242, z: 23.4469013},
				rotation: {x: -36283343e-13, y: 407110977e-21, z: 53.669796},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@mp_bedmid@left_var_04",
					animName: "f_sleep_l_loop_bighouse",
				},
			},
			{
				model: "a_m_m_skater_01",
				position: {x: 3300.58594, y: 5178.55615, z: 19.6211929},
				rotation: {x: 937666913e-23, y: -189575822e-30, z: 72.7882462},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_SUNBATHE",
			},
			{
				model: "a_m_y_latino_01",
				position: {x: 3303.98633, y: 5177.26465, z: 19.6680241},
				rotation: {x: 0, y: -0, z: -72.0678253},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@crowddance_facedj@",
					animName: "hi_dance_facedj_09_v1_male^2",
				},
			},
			{
				model: "a_c_westy",
				position: {x: 3302.77856, y: 5180.86719, z: 19.1998558},
				rotation: {x: 0, y: -0, z: -140.973251},
				freezePosition: !0,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@pug@amb@world_dog_sitting@idle_a",
					animName: "idle_b",
				},
			},
		],
		vehicles: [],
		deleteObjects: [],
		disableStaticEmitters: ["collision_781bnhb", "collision_8cue4t5"],
		loadIPL: ["mj_starthouse"],
	},

	//intro xmas 1
	{
		id: "4",
		mainMenu: {
			playerPos: {x: 3278.569, y: 5203.673, z: 18.43876},
			time: {
				hour: 6,
				minute: 30,
				second: 0,
			},
			weather: "SNOWLIGHT",
			snow: !0,
			ambientMusic: [
				"https://cdn.arsgame.pro/files/music/FrostyTheSnowman.ogg",
				"https://cdn.arsgame.pro/files/music/TheJollyOldManInTheBrightRedSuit.ogg",
				"https://cdn.arsgame.pro/files/music/SantaClausIsComingToTown.ogg",
				"https://cdn.arsgame.pro/files/music/BlueChristmas.ogg",
				"https://cdn.arsgame.pro/files/music/SnowyWhiteSnowAndJingleBells.ogg",
				"https://cdn.arsgame.pro/files/music/TheMistletoeKiss.ogg",
				"https://cdn.arsgame.pro/files/music/SleighRide.ogg",
			],
			splashScreen: {
				fadeIn: 1500,
				defaultSceneDuration: 5e3,
				transitionDuration: 2e3,
				camScenes: [
					{
						from: {
							pos: {x: 3343.965, y: 5168.781, z: 21.11119},
							pointAt: {x: 3333.17, y: 5165.957, z: 21.12037},
							fov: 45,
							dof: {
								nearDof: 1,
								farDof: 30,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3268.336, y: 5211.413, z: 18.65537},
							pointAt: {x: 3269.43, y: 5211.533, z: 18.62723},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 50,
							dof: {
								nearDof: 0,
								farDof: 2,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3268.926, y: 5192.617, z: 45.67708},
							pointAt: {x: 3306.289, y: 5159.876, z: 17.41537},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 43,
							dof: {
								nearDof: 1,
								farDof: 40,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 3267.863, y: 5191.196, z: 45.67708},
							pointAt: {x: 3309.299, y: 5170.49, z: 30.03579},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 43,
							dof: {
								nearDof: 1,
								farDof: 40,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 3318.321, y: 5165.814, z: 17.56521},
							pointAt: {x: 3320.426, y: 5166.352, z: 17.79021},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 45,
							dof: {
								nearDof: 0,
								farDof: 4,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3350.077, y: 5150.195, z: 20.04964},
							pointAt: {x: 3352.283, y: 5151.631, z: 20.17905},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 42,
							dof: {
								nearDof: 1,
								farDof: 10,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3334.46, y: 5165.657, z: 21.67722},
							pointAt: {x: 3334.029, y: 5162.108, z: 17.32055},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 35,
							dof: {
								nearDof: 0,
								farDof: 2,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 3332.49, y: 5164.639, z: 21.67722},
							pointAt: {x: 3334.029, y: 5162.108, z: 17.32055},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 1,
								farDof: 4,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 3297.795, y: 5141.248, z: 18.55378},
							pointAt: {x: 3308.806, y: 5145.54, z: 17.30857},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 40,
							dof: {
								nearDof: 1,
								farDof: 25,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3322.894, y: 5135.708, z: 26.22259},
							pointAt: {x: 3315.276, y: 5174.919, z: 17.86705},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 30,
							dof: {
								nearDof: 0,
								farDof: 30,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3320.902, y: 5170.535, z: 25.05699},
							pointAt: {x: 3323.902, y: 5173.854, z: 24.89101},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 7,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 3321.038, y: 5173.027, z: 18.01521},
							pointAt: {x: 3323.44, y: 5175.569, z: 18.47395},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 38,
							dof: {
								nearDof: 0,
								farDof: 7,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 6e3,
					},
					{
						from: {
							pos: {x: 3295.012, y: 5192.766, z: 17.71537},
							pointAt: {x: 3293.888, y: 5192.356, z: 17.76823},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3200.353, y: 5234.18, z: 24.553},
							pointAt: {x: 3203.352, y: 5230.677, z: 24.49544},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 50,
							dof: {
								nearDof: 0,
								farDof: 8,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 3313.457, y: 5177.349, z: 20.06018},
							pointAt: {x: 3329.281, y: 5159.19, z: 17.49922},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.5,
							},
							fov: 35,
							dof: {
								nearDof: 0,
								farDof: 10,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 3314.486, y: 5178.216, z: 20.06018},
							pointAt: {x: 3320.559, y: 5165.96, z: 17.45631},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 35,
							dof: {
								nearDof: 0,
								farDof: 10,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 6e3,
					},
				],
			},
		},
		peds: [
			{
				model: "a_m_m_eastsa_02",
				position: {x: 3370.22852, y: 5184.81201, z: 1.45543039},
				rotation: {x: 0, y: 0, z: -14.2515755},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_STAND_FISHING",
			},
			{
				model: "ig_talina",
				position: {x: 3309.1604, y: 5170.56934, z: 23.5167542},
				rotation: {x: 0, y: 0, z: -131.919983},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@club_ambientpeds@",
					animName: "li-mi_amb_club_06_base_male^3",
				},
			},
			{
				model: "a_m_y_downtown_01",
				position: {x: 3323.01367, y: 5180.98291, z: 18.4101143},
				rotation: {x: 0, y: 0, z: -82.6674271},
				freezePosition: !1,
				variations: [
					{
						componentId: 1,
						textureId: 0,
					},
				],
				scenario: "PROP_HUMAN_BBQ",
			},
			{
				model: "a_c_husky",
				position: {x: 3319.81567, y: 5165.6543, z: 17.7991924},
				rotation: {x: 0, y: 0, z: 36.8841515},
				freezePosition: !0,
				variations: [
					{
						componentId: 1,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@retriever@amb@world_dog_sitting@idle_a",
					animName: "idle_c",
				},
			},
			{
				model: "a_f_m_soucent_01",
				position: {x: 3317.62842, y: 5183.04688, z: 19.1395645},
				rotation: {x: 0, y: 0, z: 125.999306},
				freezePosition: !0,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_chair@female@arms_folded@base",
					animName: "base",
				},
			},
			{
				model: "ig_brucie2",
				position: {x: 3334.50806, y: 5163.6123, z: 18.8601246},
				rotation: {x: 0, y: 0, z: 172.036835},
				freezePosition: !0,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict: "mini@repair",
					animName: "fixing_a_player",
				},
			},
			{
				model: "a_c_rabbit_01",
				position: {x: 3269.65747, y: 5211.47559, z: 18.4818153},
				rotation: {x: 0, y: 0, z: 134.136063},
				freezePosition: !1,
				variations: [
					{
						componentId: 4,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@rabbit@amb@world_rabbit_eating@idle_a",
					animName: "idle_c",
				},
			},
			{
				model: "a_c_deer",
				position: {x: 3203.88501, y: 5229.93311, z: 24.417963},
				rotation: {x: 0, y: 0, z: 33.6960068},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@deer@amb@world_deer_grazing@idle_a",
					animName: "idle_b",
				},
			},
			{
				model: "a_c_deer",
				position: {x: 3200.8103, y: 5231.96045, z: 24.7930107},
				rotation: {x: 0, y: 0, z: -100.823029},
				freezePosition: !1,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@deer@amb@world_deer_grazing@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "a_c_crow",
				position: {x: 3322.33032, y: 5136.71094, z: 25.8094921},
				rotation: {x: 0, y: 0, z: -93.0428467},
				freezePosition: !0,
				variations: [
					{
						componentId: 2,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@crow@amb@world_crow_feeding@idle_a",
					animName: "idle_c",
				},
			},
			{
				model: "a_c_cat_01",
				position: {x: 3313.90186, y: 5180.23389, z: 19.244772},
				rotation: {x: 0, y: 0, z: 89.9555435},
				freezePosition: !0,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict: "creatures@cat@amb@world_cat_sleeping_ground@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "ig_djtalaurelia",
				position: {x: 3312.91431, y: 5174.03906, z: 19.6046715},
				rotation: {x: 0, y: 0, z: -38.0713577},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"amb@world_human_leaning@female@wall@back@holding_elbow@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "ig_natalia",
				position: {x: 3352.28442, y: 5151.26563, z: 19.5803242},
				rotation: {x: 0, y: 0, z: -86.9393692},
				freezePosition: !0,
				variations: [
					{
						componentId: 1,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@female@hands_by_sides@idle_a",
					animName: "idle_b",
				},
			},
			{
				model: "ig_chengsr",
				position: {x: 3333.19434, y: 5163.78418, z: 18.2827778},
				rotation: {x: 0, y: 0, z: -128.750259},
				freezePosition: !1,
				variations: [
					{
						componentId: 5,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_SMOKING",
			},
			{
				model: "ig_joeminuteman",
				position: {x: 3352.31885, y: 5150.58545, z: 19.6126442},
				rotation: {x: 0, y: 0, z: -93.9699249},
				freezePosition: !0,
				variations: [
					{
						componentId: 3,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@male@elbows_on_knees@idle_a",
					animName: "idle_b",
				},
			},
		],
		vehicles: [
			{
				model: "sadler2",
				position: {x: 3333.436, y: 5160.256, z: 18.03778},
				rotation: {x: 0, y: 0, z: -21.69901},
				colors: [111, 111],
				numberPlate: "6TRJ244",
				engine: !1,
				doors: {
					4: !0,
				},
			},
			{
				model: "asea2",
				position: {x: 3329.896, y: 5148.669, z: 17.79387},
				rotation: {x: 0, y: 0, z: -49.22009},
				colors: [111, 111],
				numberPlate: "6LNE878",
				engine: !1,
			},
		],
		deleteObjects: [
			{
				x: 3284.033,
				y: 5183.909,
				z: 17.40463,
				radius: 1,
				model: 1430257647,
			},
			{
				x: 3280.056,
				y: 5182.129,
				z: 17.41824,
				radius: 1,
				model: -2084538847,
			},
			{
				x: 3279.057,
				y: 5183.562,
				z: 17.42972,
				radius: 1,
				model: -2084538847,
			},
			{
				x: 3280.868,
				y: 5185.967,
				z: 17.40671,
				radius: 1,
				model: -2084538847,
			},
			{
				x: 3282.968,
				y: 5188.854,
				z: 17.54349,
				radius: 1,
				model: -2084538847,
			},
			{
				x: 3285.258,
				y: 5189.526,
				z: 17.4549,
				radius: 1,
				model: -2084538847,
			},
			{
				x: 3284.424,
				y: 5190.939,
				z: 17.44394,
				radius: 1,
				model: -2084538847,
			},
			{
				x: 3283.412,
				y: 5187.147,
				z: 17.54727,
				radius: 1,
				model: -2084538847,
			},
			{
				x: 3281.382,
				y: 5184.354,
				z: 17.49258,
				radius: 1,
				model: -2084538847,
			},
			{
				x: 3285.369,
				y: 5178.51,
				z: 17.46924,
				radius: 1,
				model: -634939447,
			},
			{
				x: 3287.369,
				y: 5180.144,
				z: 17.55673,
				radius: 1,
				model: -634939447,
			},
			{
				x: 3287.635,
				y: 5181.479,
				z: 17.50372,
				radius: 1,
				model: -634939447,
			},
			{
				x: 3289.756,
				y: 5183.258,
				z: 17.50137,
				radius: 1,
				model: -634939447,
			},
			{
				x: 3290.468,
				y: 5185.189,
				z: 17.44962,
				radius: 1,
				model: -634939447,
			},
			{
				x: 3290.935,
				y: 5191.012,
				z: 17.3992,
				radius: 1,
				model: -1572018818,
			},
			{
				x: 3292.416,
				y: 5192.964,
				z: 17.37476,
				radius: 1,
				model: -476379988,
			},
			{
				x: 3299.876,
				y: 5197.479,
				z: 17.00595,
				radius: 1,
				model: -2129526670,
			},
			{
				x: 3295.948,
				y: 5195.787,
				z: 17.57071,
				radius: 1,
				model: -1992580192,
			},
			{
				x: 3303.843,
				y: 5187.63,
				z: 17.76636,
				radius: 1,
				model: -130812911,
			},
			{
				x: 3318.349,
				y: 5183.484,
				z: 17.42154,
				radius: 1,
				model: 670963709,
			},
			{
				x: 3324.576,
				y: 5175.643,
				z: 17.39679,
				radius: 1,
				model: 667168444,
			},
			{
				x: 3314.65,
				y: 5181.181,
				z: 19.01733,
				radius: 1,
				model: -380698483,
			},
			{
				x: 3313.189,
				y: 5174.06,
				z: 18.60385,
				radius: 1,
				model: -2084538847,
			},
			{
				x: 3311.008,
				y: 5175.305,
				z: 20.53372,
				radius: 1,
				model: 123739945,
			},
			{
				x: 3311.51,
				y: 5177.44,
				z: 18.58679,
				radius: 1,
				model: 1458701228,
			},
			{
				x: 3316.377,
				y: 5183.214,
				z: 18.75513,
				radius: 1,
				model: -199904194,
			},
			{
				x: 3332.147,
				y: 5165.676,
				z: 17.45877,
				radius: 1,
				model: -774156031,
			},
			{
				x: 3337.13,
				y: 5163.469,
				z: 17.2767,
				radius: 1,
				model: -171729071,
			},
			{
				x: 3337.178,
				y: 5161.657,
				z: 17.47769,
				radius: 1,
				model: 212098417,
			},
			{
				x: 3335.966,
				y: 5153.887,
				z: 17.29013,
				radius: 1,
				model: 765541575,
			},
			{
				x: 3334.546,
				y: 5151.686,
				z: 17.23459,
				radius: 1,
				model: 765541575,
			},
			{
				x: 3332.455,
				y: 5149.065,
				z: 17.24597,
				radius: 1,
				model: 1072616162,
			},
			{
				x: 3331.057,
				y: 5147.357,
				z: 17.34763,
				radius: 1,
				model: 765541575,
			},
			{
				x: 3324.384,
				y: 5168.58,
				z: 17.42737,
				radius: 1,
				model: 731682010,
			},
			{
				x: 3333.479,
				y: 5164.159,
				z: 17.31213,
				radius: 1,
				model: -921781850,
			},
			{
				x: 3326.957,
				y: 5187.98,
				z: 17.22168,
				radius: 1,
				model: -1685705098,
			},
			{
				x: 3288.956,
				y: 5190.982,
				z: 17.40176,
				radius: 1,
				model: -1714859751,
			},
			{
				x: 3310.609,
				y: 5159.144,
				z: 17.40176,
				radius: 1,
				model: -157551270,
			},
			{
				x: 3303.46,
				y: 5184.926,
				z: 18.71429,
				radius: 1,
				model: 129608276,
			},
			{
				x: 3301.497,
				y: 5184.78,
				z: 17.92828,
				radius: 1,
				model: 1270590574,
			},
			{
				x: 3306.637,
				y: 5195.023,
				z: 17.42139,
				radius: 1,
				model: -1782242710,
			},
		],
		disableStaticEmitters: ["collision_781bnhb", "collision_8cue4t5"],
		loadIPL: ["mj_startscreen_winter"],
	},
	//intro streetrace
	{
		id: "5",
		mainMenu: {
			playerPos: {x: 385.223755, y: -752.47345, z: 26.4760361},
			time: {
				hour: 1,
				minute: 10,
				second: 0,
			},
			weather: "CLEAR",
			snow: !1,
			ambientMusic: [
				"https://cdn.arsgame.pro/files/music/DameMais.ogg",
				"https://cdn.arsgame.pro/files/music/EyezOnEm.ogg",
				"https://cdn.arsgame.pro/files/music/Komarovo.ogg",
				"https://cdn.arsgame.pro/files/music/METAMORPHOSIS.ogg",
				"https://cdn.arsgame.pro/files/music/Slay3r.ogg",
				"https://cdn.arsgame.pro/files/music/Split.ogg",
				"https://cdn.arsgame.pro/files/music/THIEF_IN_THE_NIGHT.ogg",
				"https://cdn.arsgame.pro/files/music/Vampire.ogg",
				"https://cdn.arsgame.pro/files/music/SLOWDAZE.ogg",
				"https://cdn.arsgame.pro/files/music/IceCreamMan.ogg",
				"https://cdn.arsgame.pro/files/music/HotlineDEATHWISH.ogg",
			],
			splashScreen: {
				fadeIn: 1500,
				defaultSceneDuration: 7e3,
				transitionDuration: 2e3,
				camScenes: [
					{
						from: {
							pos: {x: 377.377, y: -735.7278, z: 30.96309},
							pointAt: {x: 380.9797, y: -749.7139, z: 28.29322},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 45,
							dof: {
								nearDof: 1,
								farDof: 30,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 1e4,
					},
					{
						from: {
							pos: {x: 385.2976, y: -748.5569, z: 28.96871},
							pointAt: {x: 386.5763, y: -752.4672, z: 28.8455},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 45,
							dof: {
								nearDof: 0,
								farDof: 7,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 384.0747, y: -749.8177, z: 28.96871},
							pointAt: {x: 386.5763, y: -752.4672, z: 28.8455},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 45,
							dof: {
								nearDof: 0,
								farDof: 7,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 8e3,
					},
					{
						from: {
							pos: {x: 380.3275, y: -750.2731, z: 29.09298},
							pointAt: {x: 378.9577, y: -752.2989, z: 29.1176},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 40,
							dof: {
								nearDof: 1,
								farDof: 10,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 378.4597, y: -763.6951, z: 29.21956},
							pointAt: {x: 377.0826, y: -765.6047, z: 29.12883},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 45,
							dof: {
								nearDof: 1,
								farDof: 5,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 381.5022, y: -744.9899, z: 29.41807},
							pointAt: {x: 379.0538, y: -743.9249, z: 29.23175},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.6,
							},
							fov: 43,
							dof: {
								nearDof: 0,
								farDof: 12,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 384.4003, y: -745.272, z: 29.41807},
							pointAt: {x: 375.356, y: -748.177, z: 29.32811},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.7,
							},
							fov: 43,
							dof: {
								nearDof: 0,
								farDof: 12,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 8e3,
					},
					{
						from: {
							pos: {x: 388.1834, y: -768.0557, z: 29.25917},
							pointAt: {x: 387.0593, y: -766.274, z: 29.16228},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 45,
							dof: {
								nearDof: 0,
								farDof: 15,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 382.7247, y: -770.4851, z: 29.1062},
							pointAt: {x: 383.4579, y: -768.8051, z: 29.21866},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 6,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 393.2626, y: -743.986, z: 28.9729},
							pointAt: {x: 392.1345, y: -742.7717, z: 28.97658},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 5,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 392.1189, y: -744.3188, z: 28.9729},
							pointAt: {x: 391.5744, y: -743.0128, z: 28.97133},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 5,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 8e3,
					},
					{
						from: {
							pos: {x: 387.5726, y: -733.6839, z: 29.58487},
							pointAt: {x: 387.551, y: -734.8198, z: 29.62854},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 47,
							dof: {
								nearDof: 1,
								farDof: 25,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 386.1906, y: -774.1548, z: 39.84564},
							pointAt: {x: 386.0655, y: -773.2357, z: 39.46035},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.2,
							},
							fov: 42,
							dof: {
								nearDof: 0,
								farDof: 40,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
					{
						from: {
							pos: {x: 402.0863, y: -745.0959, z: 29.26962},
							pointAt: {x: 394.05, y: -756.7403, z: 28.99414},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 40,
							dof: {
								nearDof: 0,
								farDof: 40,
								strength: 1,
								shallowMode: !0,
							},
						},
						to: {
							pos: {x: 402.0863, y: -745.0959, z: 29.26962},
							pointAt: {x: 390.9113, y: -754.5637, z: 28.99414},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.4,
							},
							fov: 38,
							dof: {
								nearDof: 0,
								farDof: 40,
								strength: 1,
								shallowMode: !0,
							},
						},
						duration: 8e3,
					},
					{
						from: {
							pos: {x: 375.26, y: -743.4791, z: 30.09448},
							pointAt: {x: 375.8797, y: -744.1419, z: 30.11174},
							shake: {
								type: "HAND_SHAKE",
								amplitude: 0.3,
							},
							fov: 50,
							dof: {
								nearDof: 0,
								farDof: 3,
								strength: 1,
								shallowMode: !0,
							},
						},
					},
				],
			},
		},
		peds: [
			{
				model: "mp_m_waremech_01",
				position: {x: 375.833344, y: -750.473755, z: 29.3569317},
				rotation: {x: 0, y: 0, z: -14.1179447},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@warehouse@toolbox@",
					animName: "idle",
				},
			},
			{
				model: "g_m_y_azteca_01",
				position: {x: 382.921631, y: -746.786072, z: 29.2888088},
				rotation: {x: 0, y: 0, z: 13.9447088},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@crowddance_facedj@",
					animName: "hi_dance_facedj_09_v1_male^5",
				},
			},
			{
				model: "g_m_y_armgoon_02",
				position: {x: 381.211029, y: -745.451416, z: 29.2994308},
				rotation: {x: 0, y: 0, z: -130.78714},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub_island@dancers@crowddance_facedj@",
					animName: "hi_dance_facedj_09_v1_male^3",
				},
			},
			{
				model: "ig_g",
				position: {x: 386.578705, y: -773.186829, z: 39.1333656},
				rotation: {x: 0, y: 0, z: 38.1464691},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@club_ambientpeds@",
					animName: "li-mi_amb_club_06_base_male^3",
				},
			},
			{
				model: "ig_jimmydisanto",
				position: {x: 381.563049, y: -767.375488, z: 29.124464},
				rotation: {x: 0, y: 0, z: 89.2119217},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "switch@franklin@bed",
					animName: "bed_reading_loop",
				},
			},
			{
				model: "ig_hao",
				position: {x: 375.720337, y: -761.51416, z: 29.2975616},
				rotation: {x: 0, y: 0, z: 109.77182},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict:
						"anim@scripted@submarine@special_peds@pavel@hs4_pavel_ig1_screens",
					animName: "base_idle",
				},
			},
			{
				model: "ig_stretch",
				position: {x: 384.927551, y: -753.143372, z: 28.7136803},
				rotation: {x: 0, y: 0, z: -8.89052868},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@male@hands_in_lap@idle_b",
					animName: "idle_d",
				},
			},
			{
				model: "ig_sol",
				position: {x: 385.874603, y: -752.231567, z: 29.2961349},
				rotation: {x: 0, y: 0, z: 101.471817},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				scenario: "WORLD_HUMAN_SMOKING",
			},
			{
				model: "u_m_m_jesus_01",
				position: {x: 383.979584, y: -742.300659, z: 29.2979431},
				rotation: {x: 0, y: 0, z: -6.37612915},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@board_room@diagram_blueprints@",
					animName: "base_amy_skater_01",
				},
			},
			{
				model: "ig_kerrymcintosh",
				position: {x: 378.332001, y: -743.662354, z: 29.2526526},
				rotation: {x: 0, y: 0, z: -110.376442},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@djs@black_madonna@",
					animName: "temp_blkmdna_set_blackmadonna",
				},
			},
			{
				model: "s_f_y_bartender_01",
				position: {x: 382.35672, y: -744.737732, z: 29.2939701},
				rotation: {x: 0, y: 0, z: -177.676468},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@crowddance_groups@hi_intensity",
					animName: "hi_dance_crowd_09_v1_female^2",
				},
			},
			{
				model: "s_f_y_clubbar_01",
				position: {x: 382.078339, y: -746.638733, z: 29.2945805},
				rotation: {x: 0, y: 0, z: -17.0082245},
				freezePosition: !1,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@nightclub@dancers@crowddance_facedj@",
					animName: "hi_dance_facedj_09_v1_female^5",
				},
			},
			{
				model: "a_f_y_vinewood_02",
				position: {x: 381.468536, y: -769.003723, z: 28.8044434},
				rotation: {x: 0, y: 0, z: 45.0387268},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_chair_mp@female@heels@idle_b",
					animName: "idle_e",
				},
			},
			{
				model: "ig_paige",
				position: {x: 388.1091, y: -766.854187, z: 29.7517872},
				rotation: {x: 0, y: 0, z: 86.4402313},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "anim@amb@business@bgen@bgen_no_work@",
					animName: "sit_phone_phoneputdown_sleeping-noworkfemale",
				},
			},
			{
				model: "u_f_y_bikerchic",
				position: {x: 387.239319, y: -735.206177, z: 29.2523479},
				rotation: {x: 0, y: 0, z: 127.113464},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "misschinese2_crystalmazemcs1_ig",
					animName: "bar_peds_action_janet",
				},
			},
			{
				model: "g_f_y_families_01",
				position: {x: 376.845032, y: -765.207275, z: 29.0629921},
				rotation: {x: 0, y: 0, z: 14.0541124},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@female@hands_by_sides@idle_a",
					animName: "idle_b",
				},
			},
			{
				model: "ig_russiandrunk",
				position: {x: 379.013336, y: -752.542603, z: 29.2972641},
				rotation: {x: 0, y: 0, z: 77.968338},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "mini@repair",
					animName: "fixing_a_player",
				},
			},
			{
				model: "u_m_y_sbike",
				position: {x: 389.367645, y: -739.203064, z: 29.2988548},
				rotation: {x: 0, y: 0, z: 107.620529},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_leaning@male@wall@back@foot_up@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "u_m_y_party_01",
				position: {x: 391.176788, y: -760.971252, z: 28.8080997},
				rotation: {x: 0, y: 0, z: 82.8496628},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_chair@female@arms_folded@idle_a",
					animName: "idle_a",
				},
			},
			{
				model: "ig_tylerdix",
				position: {x: 375.871948, y: -744.391785, z: 29.9363499},
				rotation: {x: 0, y: 0, z: 161.554749},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "misstattoo_parlour@shop_ig_4",
					animName: "customer_loop",
				},
			},
			{
				model: "g_f_y_ballas_01",
				position: {x: 375.792847, y: -745.591858, z: 29.923439},
				rotation: {x: 0, y: 0, z: 9.8265543},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "random@shop_tattoo",
					animName: "_idle_c",
				},
			},
			{
				model: "g_f_y_vagos_01",
				position: {x: 377.042969, y: -737.39917, z: 30.4323769},
				rotation: {x: 0, y: 0, z: -144.140076},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@world_human_seat_steps@female@hands_by_sides@idle_b",
					animName: "idle_f",
				},
			},
			{
				model: "ig_talcc",
				position: {x: 379.111053, y: -768.750488, z: 28.8235931},
				rotation: {x: 0, y: 0, z: -84.8498764},
				freezePosition: !0,
				variations: [
					{
						componentId: 0,
						textureId: 0,
					},
				],
				animation: {
					animDict: "amb@prop_human_seat_chair@male@left_elbow_on_knee@idle_a",
					animName: "idle_c",
				},
			},
		],
		vehicles: [
			{
				model: "g63",
				position: {x: 384.219, y: -739.7361, z: 28.8383},
				rotation: {x: 0, y: 0, z: -4.45112},
				colors: [12, 42],
				freezePosition: !1,
				lights: 2,
				numberPlate: "LENDOS",
				engine: !1,
				dirt: 20,
				modkit: 1079,
				doors: {
					5: !0,
				},
				tuning: {
					0: 8,
					1: 14,
					2: 11,
					3: 15,
					4: 9,
					5: 8,
					6: 19,
					7: 10,
					8: 6,
					10: 2,
					37: 16,
					42: 5,
					44: 0,
					47: 3,
					48: 58,
				},
			},
			{
				model: "gt63s",
				position: {x: 385.1269, y: -753.7559, z: 28.93059},
				rotation: {x: 0, y: 0, z: 92.47385},
				colors: [0, 42],
				freezePosition: !0,
				lights: 2,
				numberPlate: "KILL4",
				engine: !0,
				dirt: 35,
				modkit: 1088,
				doors: {
					1: !0,
				},
				tuning: {
					0: 14,
					1: 14,
					2: 17,
					3: 8,
					4: 7,
					5: 3,
					6: 1,
					7: 5,
					8: 0,
					9: 4,
					10: 1,
					37: 1,
					42: 1,
					43: 1,
					44: 1,
					47: 2,
					48: 61,
				},
			},
			{
				model: "camaro2",
				position: {x: 376.6736, y: -766.9799, z: 28.45859},
				rotation: {x: 0, y: 0, z: -10.07295},
				colors: [42, 28],
				freezePosition: !0,
				lights: 2,
				numberPlate: "B4MBLB",
				engine: !1,
				dirt: 0,
				modkit: 1033,
				tuning: {
					0: 2,
					1: 5,
					2: 1,
					3: 2,
					4: 1,
					5: 1,
					6: 5,
					7: 11,
					8: 2,
					9: 1,
					42: 2,
					44: 0,
					46: 2,
					47: 2,
					48: 9,
				},
			},
			{
				model: "e63s",
				position: {x: 387.8112, y: -767.0849, z: 28.85085},
				rotation: {x: 0, y: 0, z: 5.276103},
				colors: [0, 35],
				freezePosition: !0,
				lights: 2,
				numberPlate: "ECL4S5",
				engine: !1,
				dirt: 35,
				modkit: 1060,
				tuning: {
					0: 8,
					1: 8,
					2: 4,
					3: 1,
					4: 2,
					5: 1,
					7: 1,
					8: 2,
					9: 4,
					27: 2,
					32: 0,
					33: 6,
					37: 1,
					44: 0,
					46: 2,
					47: 2,
					48: 51,
				},
			},
			{
				model: "m3e46",
				position: {x: 376.5809, y: -751.9976, z: 28.6635},
				rotation: {x: 0, y: 0, z: -100.9058},
				colors: [63, 28],
				freezePosition: !0,
				lights: 2,
				numberPlate: "MSTWNDT",
				engine: !0,
				dirt: 60,
				modkit: 1110,
				doors: {
					4: !0,
				},
				tuning: {
					0: 9,
					1: 0,
					2: 3,
					4: 1,
					5: 1,
					6: 1,
					7: 4,
					8: 1,
					9: 1,
					10: 1,
					42: 1,
					43: 2,
					44: 1,
					47: 0,
					48: 32,
				},
			},
			{
				model: "supragr",
				position: {x: 391.7046, y: -741.0031, z: 28.66117},
				rotation: {x: 0, y: 0, z: 165.3623},
				colors: [111, 0],
				freezePosition: !1,
				lights: 2,
				numberPlate: "A80THBST",
				engine: !1,
				dirt: 30,
				modkit: 1169,
				tuning: {
					0: 1,
					1: 0,
					2: 0,
					4: 0,
					7: 0,
					15: 3,
					23: 245,
					48: 10,
				},
			},
			{
				model: "cayenne2",
				position: {x: 384.3304, y: -766.7307, z: 28.69851},
				rotation: {x: 0, y: 0, z: 175.3848},
				colors: [22, 28],
				freezePosition: !1,
				lights: 2,
				numberPlate: "R1MU5",
				engine: !1,
				dirt: 20,
				modkit: 1038,
				tuning: {
					0: 4,
					1: 2,
					2: 3,
					3: 2,
					4: 2,
					5: 2,
					6: 3,
					7: 2,
					8: 9,
					9: 0,
					10: 3,
					15: 3,
					42: 3,
					44: 1,
					47: 2,
					48: 32,
				},
			},
			{
				model: "nisgtr",
				position: {x: 380.4236, y: -740.4861, z: 28.60998},
				rotation: {x: 0, y: 0, z: -173.6153},
				colors: [35, 0],
				freezePosition: !1,
				lights: 2,
				numberPlate: "P0UL4L",
				engine: !1,
				dirt: 30,
				modkit: 1133,
				tuning: {
					0: 3,
					1: 2,
					2: 1,
					3: 2,
					15: 3,
					48: 4,
				},
			},
			{
				model: "m850",
				position: {x: 387.5463, y: -740.5361, z: 28.83366},
				rotation: {x: 0, y: 0, z: -174.0692},
				colors: [61, 0],
				freezePosition: !1,
				lights: 2,
				numberPlate: "K008KB",
				engine: !1,
				dirt: 15,
				modkit: 1117,
				tuning: {
					0: 3,
					3: 0,
					15: 3,
				},
			},
			{
				model: "s15",
				position: {x: 391.2956, y: -766.3629, z: 28.87113},
				rotation: {x: 0, y: 0, z: 7.494022},
				colors: [111, 28],
				freezePosition: !1,
				lights: 2,
				numberPlate: "51IV4",
				engine: !1,
				dirt: 30,
				modkit: 1158,
				tuning: {
					0: 5,
					1: 2,
					2: 1,
					3: 1,
					6: 0,
					7: 0,
					15: 3,
					42: 0,
					47: 0,
					48: 9,
				},
			},
			{
				model: "taycan",
				position: {x: 387.3287, y: -750.9032, z: 28.9779},
				rotation: {x: 0, y: 0, z: 88.14371},
				colors: [111, 28],
				freezePosition: !1,
				lights: 2,
				numberPlate: "TM45K",
				engine: !1,
				dirt: 25,
				modkit: 1171,
				tuning: {
					0: 2,
					1: 10,
					2: 10,
					3: 14,
					7: 3,
					9: 3,
					15: 3,
					42: 3,
					47: 3,
					48: 42,
				},
			},
			{
				model: "z800",
				position: {x: 389.923, y: -739.1774, z: 28.80474},
				rotation: {x: 0, y: 0, z: -2.280946},
				colors: [0, 28],
				freezePosition: !1,
				lights: 2,
				numberPlate: "TTHEM00N",
				engine: !1,
				dirt: 60,
				modkit: 1199,
				tuning: {
					0: 1,
					1: 0,
					2: 0,
					4: 0,
					5: 4,
					6: 0,
					8: 0,
					45: 0,
					47: 0,
					48: 45,
				},
			},
			{
				model: "police4",
				position: {x: 401.657, y: -745.0707, z: 28.78043},
				rotation: {x: 0, y: 0, z: 177.3311},
				colors: [10, 28],
				freezePosition: !0,
				lights: 2,
				numberPlate: "TS4SG56K",
				engine: !1,
				dirt: 80,
			},
			{
				model: "veyron",
				position: {x: 366.7477, y: -762.5488, z: 28.74479},
				rotation: {x: 0, y: 0, z: 150.0305},
				colors: [159, 28],
				freezePosition: !0,
				lights: 2,
				numberPlate: "H4NDS0ME",
				engine: !1,
				dirt: 10,
				modkit: 1183,
				tuning: {
					1: 9,
					3: 2,
					4: 34,
					5: 2,
					6: 11,
					8: 3,
					10: 30,
					27: 2,
					28: 0,
					29: 1,
					33: 2,
					37: 3,
					40: 3,
					42: 11,
					44: 5,
					45: 4,
					46: 4,
					47: 4,
					48: 19,
				},
			},
			{
				model: "brutale",
				position: {x: 370.5275, y: -763.7045, z: 28.8109},
				rotation: {x: 0, y: 0, z: 77.93977},
				colors: [28, 42],
				freezePosition: !0,
				lights: 2,
				numberPlate: "W1NN3R",
				engine: !1,
				dirt: 30,
				modkit: 1031,
			},
			{
				model: "g63",
				position: {x: 365.3607, y: -768.5478, z: 28.84283},
				rotation: {x: 0, y: 0, z: -114.1652},
				colors: [111, 42],
				numberPlate: "JENGAS",
				engine: !1,
				dirt: 15,
				modkit: 1079,
				freezePosition: !0,
				lights: 2,
				doors: {
					0: !0,
				},
				tuning: {
					0: 3,
					1: 11,
					2: 8,
					3: 12,
					4: 6,
					6: 13,
					7: 6,
					8: 2,
					10: 2,
					31: 0,
					32: 1,
					33: 3,
					37: 11,
					42: 2,
					44: 0,
					47: 3,
					48: 54,
				},
			},
		],
		deleteObjects: [
			{
				x: 394.1849,
				y: -739.028,
				z: 28.30836,
				radius: 1,
				model: 666561306,
			},
			{
				x: 394.0705,
				y: -737.3533,
				z: 28.74813,
				radius: 1,
				model: -1738103333,
			},
			{
				x: 394.1179,
				y: -735.2967,
				z: 28.27756,
				radius: 1,
				model: -1853453107,
			},
		],
		disableStaticEmitters: ["collision_781bnhb", "collision_8cue4t5"],
		loadIPL: ["mj_startscreen_spring"],
	},
	//intro club
];

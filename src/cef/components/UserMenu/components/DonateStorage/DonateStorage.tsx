import { LangString } from "../../../../modules/lang";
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
import {
	IDonateStorageItem,
	IDonateStorageMenu,
} from "../../../../../shared/donateStorage";
import {
	getBaseItemNameById,
	inventoryShared,
	ITEM_TYPE,
} from "../../../../../shared/inventory";
import { CustomEvent } from "../../../../modules/custom.event";
const images = Object.fromEntries(
	Object.entries(
		import.meta.glob("../../../../../shared/icons/*.png", { eager: true }),
	).map(([key, value]) => {
		const name = key.match(/\/([^/]+)\.png$/)[1];
		return [name, value.default];
	}),
);

const DonateStorage = () => {
	const [storage, setStorage] = useState<IDonateStorageItem[]>([]);
	const [inventory, setInventory] = useState<IDonateStorageItem[]>([]);

	useLayoutEffect(() => {
		const ev = CustomEvent.register(
			"donateStorage:setData",
			(inventoryDTO, storageDTO) => {
				setInventory(inventoryDTO);
				setStorage(storageDTO);
			},
		);

		CustomEvent.triggerServer("donateStorage:update");

		return () => ev.destroy();
	}, []);

	const [menu, setMenu] = useState<IDonateStorageMenu>({
		show: false,
		name: "",
		styles: {
			display: "none",
			position: "absolute",
			left: "0px",
			top: "0px",
		},
		toStorage: false,
	});

	const [target, setTarget] = useState<number>(-1);

	const openInteraction = useCallback(
		(
			event: React.MouseEvent<HTMLDivElement, MouseEvent>,
			toStorage: boolean,
			id: number,
		) => {
			let itemName: string = "",
				targetItem: IDonateStorageItem;

			if (toStorage) {
				targetItem = inventory.find((el) => el.id === id);
			} else {
				targetItem = storage.find((el) => el.id === id);
			}

			if (target) {
				itemName = getBaseItemNameById(targetItem.item_id);

				if (targetItem.serial) {
					let cfg = inventoryShared.get(targetItem.item_id);

					if (cfg && cfg.type === ITEM_TYPE.CLOTH) {
						itemName += ` (${targetItem.serial})`;
					}
				}
			}

			setMenu({
				show: true,
				name: itemName,
				styles: {
					display: "block",
					position: "absolute",
					left: `${event.screenX * 0.8}px`,
					top: `${event.screenY * 0.8}px`,
				},
				toStorage,
			});

			setTarget(id);
		},
		[storage, inventory],
	);

	const closeInteraction = useCallback(() => {
		setMenu({
			show: false,
			name: "",
			styles: {
				display: "none",
				position: "absolute",
				left: "0px",
				top: "0px",
			},
			toStorage: false,
		});
	}, []);

	const transfer = useCallback(() => {
		if (!target) return;

		CustomEvent.triggerServer("donateStorage:transfer", target, menu.toStorage);

		closeInteraction();
	}, [target, menu]);

	return (
		<div className="donateStorage">
			{menu.show && (
				<div className="donateStorage-menu" style={menu.styles}>
					<div className="donateStorage-menu__name">{menu.name}</div>
					<div
						className="donateStorage-menu__button"
						onClick={() => transfer()}
					>
						<img src={svg["arrow"]} alt="" />
						{LangString(
							"components.UserMenu.components.DonateStorage.DonateStorage.41e2a64cff09a7060582b52a3d475528",
						)}{" "}
						{menu.toStorage
							? LangString(
									"components.UserMenu.components.DonateStorage.DonateStorage.47511304523df4c29182839e6d99612d",
								)
							: LangString(
									"components.UserMenu.components.DonateStorage.DonateStorage.0c2e7002f6b6531b1d1bdd9647682e1e",
								)}
					</div>
				</div>
			)}

			<div className="donateStorage__title">
				{LangString(
					"components.UserMenu.components.DonateStorage.DonateStorage.0929e2929bcd273210ded05197b4fb24",
				)}
			</div>
			<div className="donateStorage-body">
				<div className="donateStorage-body-block donateStorage-body-block-left">
					<div className="donateStorage-body-block__title">
						{LangString(
							"components.UserMenu.components.DonateStorage.DonateStorage.f7f5d6f9f59d7dd17c7d2f8587d7b248",
						)}
					</div>
					<div className="donateStorage-body-block__roominess">
						<img src={svg["infinity"]} alt="" />
						{LangString(
							"components.UserMenu.components.DonateStorage.DonateStorage.343fbb44b89793931b490863d86b9d6e",
						)}
					</div>
					<div className="donateStorage-body-block-list">
						{inventory.map((el, key) => {
							return (
								<div
									className="donateStorage-body-block-list-slot"
									key={key}
									onClick={(e) => openInteraction(e, true, el.id)}
								>
									<img src={images[`Item_${el.item_id}`]} alt="" />
								</div>
							);
						})}
					</div>
				</div>
				<div className="donateStorage-body-block">
					<div className="donateStorage-body-block__title">
						{LangString(
							"components.UserMenu.components.DonateStorage.DonateStorage.279c924cb0bf8ef6ccfccaff144c711e",
						)}
					</div>
					<div className="donateStorage-body-block__description">
						{LangString(
							"components.UserMenu.components.DonateStorage.DonateStorage.61659119edb9bcd870bb1eb9e721dabe",
						)}
					</div>
					<div className="donateStorage-body-block__roominess">
						<img src={svg["infinity"]} alt="" />
						kg
					</div>
					<div className="donateStorage-body-block-list">
						{storage.map((el, key) => {
							return (
								<div
									className="donateStorage-body-block-list-slot"
									key={key}
									onClick={(e) => openInteraction(e, false, el.id)}
								>
									<img src={images[`Item_${el.item_id}`]} alt="" />
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</div>
	);
};

export default DonateStorage;

import { CustomEvent } from "../custom.event";
import { menu } from "../menu";
import { system } from "../system";
import { business } from "../business";
import { dress } from "../customization";
import { DressEntity } from "../typeorm/entities/dress";
import { BUSINESS_TYPE } from "../../../shared/business";
import { gui } from "../gui";
import { writeSpecialLog } from "../specialLogs";
import { saveEntity, dbconnection } from "../typeorm";

export async function loadClothesToBusiness(
    businessId: number,
    defaultPrice: number = 1000,
    defaultCount: number = 100,
    defaultMaxCount: number = 100,
    onlyMale: boolean = false,
    onlyFemale: boolean = false,
    categoryFilter: number[] = [],
    excludeExisting: boolean = true,
    randomPrices: boolean = false,
    minPrice: number = 500,
    maxPrice: number = 2000,
    useDbPricesOnly: boolean = false
): Promise<{success: boolean, message: string, addedCount: number}> {
    try {
        const biz = business.get(businessId);
        if (!biz) {
            return {
                success: false,
                message: `Бизнес с ID ${businessId} не найден`,
                addedCount: 0
            };
        }

        if (biz.type !== BUSINESS_TYPE.DRESS_SHOP) {
            return {
                success: false,
                message: `Бизнес с ID ${businessId} не является магазином одежды`,
                addedCount: 0
            };
        }

        const allClothes = await dbconnection.getRepository(DressEntity).find();
        
        if (!allClothes || allClothes.length === 0) {
            return {
                success: false,
                message: "В базе данных не найдено одежды",
                addedCount: 0
            };
        }

        if (!dress.data || dress.data.length === 0) {
            console.log('[ClothLoader] Данные одежды не загружены в память, загружаем...');
            dress.data = allClothes;
        }

        let addedCount = 0;
        const existingItems = biz.catalog.map(item => item.item);
        const newCatalog = [...biz.catalog];

        console.log(`[ClothLoader] Найдено ${allClothes.length} предметов одежды в базе данных`);
        console.log(`[ClothLoader] Существующих позиций в каталоге: ${existingItems.length}`);

        for (const clothItem of allClothes) {
            if (onlyMale && !clothItem.male) continue;
            if (onlyFemale && clothItem.male) continue;
            if (categoryFilter.length > 0 && !categoryFilter.includes(clothItem.category)) continue;
            if (excludeExisting && existingItems.includes(clothItem.id)) continue;

            let itemPrice: number;
            if (randomPrices) {
                itemPrice = Math.floor(Math.random() * (maxPrice - minPrice + 1)) + minPrice;
            } else if (useDbPricesOnly) {
                if (clothItem.price <= 0) continue;
                itemPrice = clothItem.price;
            } else {
                itemPrice = clothItem.price > 0 ? clothItem.price : defaultPrice;
            }

            const catalogItem = {
                item: clothItem.id,
                price: itemPrice,
                count: defaultCount,
                max_count: defaultMaxCount
            };

            newCatalog.push(catalogItem);
            addedCount++;
            
            if (addedCount <= 5) {
                let priceSource: string;
                if (randomPrices) {
                    priceSource = 'рандом';
                } else if (useDbPricesOnly) {
                    priceSource = 'только_БД';
                } else {
                    priceSource = clothItem.price > 0 ? 'БД' : 'по_умолчанию';
                }
                console.log(`[ClothLoader] Добавлен предмет: ID=${clothItem.id}, название="${clothItem.name}", цена=${itemPrice} (${priceSource}), категория=${clothItem.category}, пол=${clothItem.male ? 'муж' : 'жен'}`);
            }
        }

        if (addedCount > 0) {
            biz.catalog = newCatalog;
            await saveEntity(biz);
            
            console.log(`[ClothLoader] Каталог обновлен. Всего позиций: ${biz.catalog.length}, добавлено: ${addedCount}`);
            
            return {
                success: true,
                message: `Успешно добавлено ${addedCount} предметов одежды в магазин ${biz.name} (ID: ${businessId}). Всего в каталоге: ${biz.catalog.length}`,
                addedCount
            };
        } else {
            console.log(`[ClothLoader] Не найдено предметов для добавления. Фильтры: onlyMale=${onlyMale}, onlyFemale=${onlyFemale}, categoryFilter=${JSON.stringify(categoryFilter)}, excludeExisting=${excludeExisting}`);
            return {
                success: false,
                message: "Не найдено предметов одежды для добавления (возможно, все уже есть в каталоге)",
                addedCount: 0
            };
        }

    } catch (error) {
        console.error('[ClothLoader] Ошибка при загрузке одежды:', error);
        return {
            success: false,
            message: `Ошибка при загрузке одежды: ${error.message}`,
            addedCount: 0
        };
    }
}

export function showClothLoaderMenu(player: PlayerMp, businessId?: number) {
    if (!player.user) return;
    const user = player.user;
    
    if (!user.hasPermission("admin:business:clothloader")) {
        return player.user.notify("У вас нет прав для использования загрузчика одежды", "error");
    }

    let selectedBusinessId = businessId || 0;
    let defaultPrice = 1000;
    let defaultCount = 100;
    let defaultMaxCount = 100;
    let onlyMale = false;
    let onlyFemale = false;
    let categoryFilter: number[] = [];
    let excludeExisting = true;
    let randomPrices = false;
    let minPrice = 500;
    let maxPrice = 2000;
    let useDbPricesOnly = false;

    const showMenu = () => {
        const m = menu.new(player, "Загрузчик одежды", "Настройка параметров загрузки");
        
        m.newItem({
            name: "Магазин одежды",
            more: selectedBusinessId > 0 ? `ID: ${selectedBusinessId}` : "Не выбран",
            desc: "Выберите магазин одежды для загрузки",
            onpress: () => {
                menu.input(player, "Введите ID магазина одежды:", selectedBusinessId, 6, "int").then(val => {
                    if (val === null) return;
                    const biz = business.get(val);
                    if (!biz) {
                        player.user.notify("Магазин с таким ID не найден", "error");
                        return showMenu();
                    }
                    if (biz.type !== BUSINESS_TYPE.DRESS_SHOP) {
                        player.user.notify("Выбранный бизнес не является магазином одежды", "error");
                        return showMenu();
                    }
                    selectedBusinessId = val;
                    showMenu();
                });
            }
        });

        m.newItem({
            name: "Режим цен",
            more: "Только из БД",
            desc: "Режим установки цен для одежды"
        });
        
        useDbPricesOnly = true;
        randomPrices = false;

        if (useDbPricesOnly) {
            m.newItem({
                name: "ℹ️ Информация",
                desc: "В режиме 'Только из БД' загружается только одежда с установленными ценами в базе данных",
                more: "Товары без цены пропускаются"
            });
        }

        m.newItem({
            name: "Количество",
            more: defaultCount.toString(),
            desc: "Количество каждого предмета одежды",
            onpress: () => {
                menu.input(player, "Введите количество:", defaultCount, 6, "int").then(val => {
                    if (val === null || val < 0) return;
                    defaultCount = val;
                    showMenu();
                });
            }
        });

        m.newItem({
            name: "Максимальное количество",
            more: defaultMaxCount.toString(),
            desc: "Максимальное количество каждого предмета",
            onpress: () => {
                menu.input(player, "Введите максимальное количество:", defaultMaxCount, 6, "int").then(val => {
                    if (val === null || val < 0) return;
                    defaultMaxCount = val;
                    showMenu();
                });
            }
        });

        m.newItem({
            name: "Фильтр по полу",
            more: onlyMale ? "Только мужская" : onlyFemale ? "Только женская" : "Вся одежда",
            desc: "Загружать только одежду определенного пола",
            onpress: () => {
                menu.selector(player, "Выберите фильтр:", ["Вся одежда", "Только мужская", "Только женская"], true).then(val => {
                    if (typeof val !== "number") return;
                    onlyMale = val === 1;
                    onlyFemale = val === 2;
                    showMenu();
                });
            }
        });

        m.newItem({
            name: "Исключить существующие",
            more: excludeExisting ? "Да" : "Нет",
            desc: "Не добавлять одежду, которая уже есть в каталоге",
            onpress: () => {
                excludeExisting = !excludeExisting;
                showMenu();
            }
        });

        m.newItem({
            name: "Фильтр категорий",
            more: categoryFilter.length > 0 ? `${categoryFilter.length} выбрано` : "Все категории",
            desc: "Загружать только определенные категории одежды",
            onpress: () => {
                menu.input(player, "Введите ID категорий через запятую (пусто = все):", categoryFilter.join(","), 50).then(val => {
                    if (val === null) return;
                    if (val.trim() === "") {
                        categoryFilter = [];
                    } else {
                        categoryFilter = val.split(",").map(s => parseInt(s.trim())).filter(n => !isNaN(n));
                    }
                    showMenu();
                });
            }
        });

        m.newItem({name: "─────────────────────"});

        m.newItem({
            name: "🔄 Загрузить одежду",
            desc: selectedBusinessId > 0 ? "Начать загрузку одежды в выбранный магазин" : "Сначала выберите магазин",
            onpress: async () => {
                if (selectedBusinessId <= 0) {
                    player.user.notify("Сначала выберите магазин одежды", "error");
                    return;
                }

                m.close();
                player.user.notify("Начинается загрузка одежды...", "info");

                const result = await loadClothesToBusiness(
                    selectedBusinessId,
                    defaultPrice,
                    defaultCount,
                    defaultMaxCount,
                    onlyMale,
                    onlyFemale,
                    categoryFilter,
                    excludeExisting,
                    randomPrices,
                    minPrice,
                    maxPrice,
                    useDbPricesOnly
                );

                if (result.success) {
                    player.user.notify(result.message, "success");
                    writeSpecialLog(`Загружена одежда в магазин ${selectedBusinessId}: ${result.addedCount} предметов`, player, selectedBusinessId);
                } else {
                    player.user.notify(result.message, "error");
                }
            }
        });

        m.open();
    };

    showMenu();
}

CustomEvent.registerClient("admin:clothloader:menu", (player, businessId?: number) => {
    showClothLoaderMenu(player, businessId);
});

gui.chat.registerCommand("dbpricesclothes", async (player, businessIdStr: string, countStr?: string, maxCountStr?: string) => {
    const user = player.user;
    if (!user) return;
    
    if (!user.hasPermission("admin:business:clothloader")) {
        return player.user.notify("У вас нет прав для использования этой команды", "error");
    }

    if (!businessIdStr) {
        return player.user.notify("Использование: /dbpricesclothes [ID магазина] [количество] [макс_количество]", "error");
    }

    const businessId = parseInt(businessIdStr);
    const defaultCount = countStr ? parseInt(countStr) : 100;
    const defaultMaxCount = maxCountStr ? parseInt(maxCountStr) : 100;

    if (isNaN(businessId)) {
        return player.user.notify("Неверный ID магазина", "error");
    }

    player.user.notify("Загрузка одежды с ценами только из базы данных...", "info");

    const result = await loadClothesToBusiness(
        businessId,
        1000,
        defaultCount,
        defaultMaxCount,
        false,
        false,
        [],
        true,
        false,
        500,
        2000,
        true
    );

    if (result.success) {
        player.user.notify(result.message, "success");
        writeSpecialLog(`Загружена одежда с ценами из БД в магазин ${businessId}: ${result.addedCount} предметов`, player, businessId);
    } else {
        player.user.notify(result.message, "error");
    }
});

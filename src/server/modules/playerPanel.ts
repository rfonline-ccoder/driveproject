import { CustomEvent } from "./custom.event";
import { User } from "./user";
import { Vehicle } from "./vehicles";
import { VehicleEntity } from "./typeorm/entities/vehicle";
import { UserEntity } from "./typeorm/entities/user";
import { fractionCfg } from "./fractions/main";
import { system } from "./system";
import { getJobData, jobsList } from "../../shared/jobs";
import { getLevelByExp } from "../../shared/jobs";
import { business } from "./business";
import { houses } from "./houses";
import { getVipConfig, VIP_TARIFS, PACKETS } from "../../shared/vip";
import { DONATE_ITEMS, getDonateItemConfig, DONATE_VIRTS_PER_COIN } from "../../shared/economy";
import { ticketManager } from "./admin/tickets/ticketManager";
import { TicketDescription } from "../../shared/ticket";
import { getVehicleConfig } from "./vehicles";
import { Family } from "./families/family";
import { BusinessEntity } from "./typeorm/entities/business";

// Отправка всех данных персонажа
export const sendPlayerPanelCharacterData = async (player: PlayerMp) => {
    const user = player.user;
    if (!user) return;
    const biz = user.business;
    const house = user.houseEntity;

    // Login, social, name
    CustomEvent.triggerCef(player, 'server::playerPanel:character:loginSocialName', {
        login: user.account.login,
        social: user.account.social || '',
        Name: user.name
    });

    // Level, exp
    CustomEvent.triggerCef(player, 'server::playerPanel:character:lvlExp', {
        lvl: user.level,
        exp: user.exp
    });

    // UUID
    CustomEvent.triggerCef(player, 'server::playerPanel:character:uuid', {
        uuid: user.id
    });

    // Money
    CustomEvent.triggerCef(player, 'server::playerPanel:character:money', {
        money: user.money
    });

    // Coins (donate money)
    CustomEvent.triggerCef(player, 'server::playerPanel:character:coins', {
        coins: user.donate_money
    });

    // House
    if (house) {
        CustomEvent.triggerCef(player, 'server::playerPanel:character:house', {
            name: house.name,
            garage: house.garage || 0,
            district: house.district || '',
            street: house.street || ''
        });
    } else {
        // Отправляем null если дома нет
        CustomEvent.triggerCef(player, 'server::playerPanel:character:house', null);
    }

    // Business
    if (biz) {
        CustomEvent.triggerCef(player, 'server::playerPanel:character:business', {
            name: biz.name,
            district: biz.district || '',
            street: biz.street || ''
        });
    } else {
        // Отправляем null если бизнеса нет
        CustomEvent.triggerCef(player, 'server::playerPanel:character:business', null);
    }

    // Fraction
    if (user.fraction && fractionCfg) {
        const fractionName = fractionCfg.getFractionName(user.fraction);
        const rankName = fractionCfg.getRankName(user.fraction, user.rank);
        if (fractionName) {
            CustomEvent.triggerCef(player, 'server::playerPanel:character:fraction', {
                name: fractionName,
                rank: rankName || ''
            });
        } else {
            CustomEvent.triggerCef(player, 'server::playerPanel:character:fraction', null);
        }
    } else {
        CustomEvent.triggerCef(player, 'server::playerPanel:character:fraction', null);
    }

    // Work
    if (user.job) {
        const jobData = getJobData(user.job);
        CustomEvent.triggerCef(player, 'server::playerPanel:character:work', {
            name: jobData ? jobData.name : user.job,
            lvl: user.jobLevel || 1
        });
    } else {
        CustomEvent.triggerCef(player, 'server::playerPanel:character:work', null);
    }

    // Licenses
    const licenses = user.entity.licenses || [];
    CustomEvent.triggerCef(player, 'server::playerPanel:character:license', licenses.map((lic: any) => ({
        uuid: lic.type || 0,
        img: lic.type || 'drive',
        text: lic.name || ''
    })));
};

// Отправка данных навыков
export const sendPlayerPanelSkillsData = async (player: PlayerMp) => {
    const user = player.user;
    if (!user) return;

    // Общая информация
    const regDate = system.timeStampString(user.entity.reg_date, true);
    const arrests = user.entity.arrests || 0;
    const blocks = user.entity.blocks || 0;
    const kills = user.entity.kills || 0;
    const deaths = user.entity.deaths || 0;
    const warns = user.entity.warns.filter((w: any) => w.time > system.timestamp).length;
    const allMoneyConvert = user.entity.total_money_earned || 0;
    const friends = 0; // TODO: получить количество друзей

    CustomEvent.triggerCef(player, 'server::playerPanel:skills:info', {
        friends: friends,
        dateRegister: regDate,
        arrests: arrests,
        blcks: blocks,
        kills: kills,
        death: deaths,
        warns: warns,
        allMoneyConvert: allMoneyConvert
    });

    // Навыки работы
    const skillsData = jobsList.map((job) => {
        if (!job || !job.id) return null;
        const exp = user.jobStats[job.id] || 0;
        const lvl = getLevelByExp(exp);
        const maxExp = 1000; // TODO: получить максимальный опыт для уровня
        
        return {
            title: job.name,
            description: job.desc || '',
            currentExp: exp,
            maxExp: maxExp,
            currentLvl: lvl
        };
    }).filter(Boolean);

    CustomEvent.triggerCef(player, 'server::playerPanel:skills:data', skillsData);
};

// Отправка данных машин
export const sendPlayerPanelCarsData = async (player: PlayerMp) => {
    const user = player.user;
    if (!user) return;

    const vehicleEntities = await VehicleEntity.find({ 
        where: { user: { id: user.id } }
    });

    const carsData = vehicleEntities.map((vehEntity) => {
        const veh = Vehicle.get(vehEntity.id);
        const config = veh?.config;
        const condition = vehEntity.condition ? JSON.parse(vehEntity.condition) : {};
        
        return {
            name: config?.name || vehEntity.name || 'Unknown',
            type: vehEntity.fuel_type === 1 ? 'electro' : 'fuel',
            number: vehEntity.number || '',
            model: vehEntity.model || '',
            spec: [
                { title: 'Турбо', description: vehEntity.tuning?.find((t: any) => t[0] === 18) ? 'Стоит' : 'Не стоит' },
                { title: 'Гоночные диски', description: vehEntity.tuning?.find((t: any) => t[0] === 23) ? 'Стоит' : 'Не стоит' },
                { title: 'Нитро', description: vehEntity.tuning?.find((t: any) => t[0] === 17) ? 'Стоит' : 'Не стоит' }
            ],
            eng: [
                { title: 'Двигатель', description: `${Math.round((condition.engine || 1000) / 10)}%` },
                { title: 'Подвеска', description: `${Math.round((condition.suspension || 1000) / 10)}%` },
                { title: 'Коробка', description: `${Math.round((condition.gearbox || 1000) / 10)}%` },
                { title: 'Багажник', description: `${Math.round((condition.trunk || 1000) / 10)}%` },
                { title: 'Трансмиссия', description: `${Math.round((condition.transmission || 1000) / 10)}%` }
            ]
        };
    });

    CustomEvent.triggerCef(player, 'server::playerPanel:cars:data', carsData);
};

// Отправка данных Forbes
export const sendPlayerPanelForbesData = async (player: PlayerMp) => {
    const topUsers = await UserEntity.find({
        order: { money: 'DESC' },
        take: 100
    });

    const forbesData = topUsers
        .filter((userEntity) => userEntity && userEntity.rp_name) // Фильтруем невалидные записи
        .map((userEntity) => {
            const biz = business.getByOwner(userEntity.id);
            const family = userEntity.family ? Family.getByID(userEntity.family) : null;
            
            return {
                name: userEntity.rp_name || 'Unknown',
                id: userEntity.id,
                lvl: userEntity.level || 1,
                business: biz ? biz.name : '',
                family: family ? family.name : '',
                money: userEntity.money || 0
            };
        });

    CustomEvent.triggerCef(player, 'server::playerPanel:forbes:data', forbesData);
};

// Отправка данных магазина
export const sendPlayerPanelShopData = async (player: PlayerMp) => {
    // Кейсы
    const cases = [
        {
            id: 0,
            count: 0, // TODO: получить количество кейсов у игрока
            img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
            name: "Обычный кейс",
            price: 200,
            items: []
        },
        {
            id: 1,
            count: 0,
            img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
            name: "Обычный кейс 2",
            price: 300,
            items: []
        }
    ];
    CustomEvent.triggerCef(player, 'server::playerPanel:shop:cases', cases);

    // Валюта
    const currency = [
        {
            id: 0,
            img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
            name: "100 000$",
            price: 10000,
            discount: 0
        }
    ];
    CustomEvent.triggerCef(player, 'server::playerPanel:shop:currency', currency);

    // Машины
    const vehicles = [
        {
            id: 0,
            img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
            engineType: 0,
            rarity: 'common' as const,
            name: "Mercedes E-Class 200",
            price: 300,
            discount: 0
        }
    ];
    CustomEvent.triggerCef(player, 'server::playerPanel:shop:vehicles', vehicles);

    // Одежда
    const clothes: any[] = []; // TODO: получить одежду из магазина
    CustomEvent.triggerCef(player, 'server::playerPanel:shop:clothes', clothes);

    // Персонаж
    const personages = [
        {
            id: 0,
            img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
            name: "Смена ника",
            price: 100000000,
            discount: 0
        },
        {
            id: 1,
            img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
            name: "Снятие варна",
            price: 100000000,
            discount: 0
        }
    ];
    CustomEvent.triggerCef(player, 'server::playerPanel:shop:personages', personages);

    // Анимации
    const animations = [
        {
            id: 0,
            img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
            name: "Анимация 1",
            price: 100,
            discount: 0
        }
    ];
    CustomEvent.triggerCef(player, 'server::playerPanel:shop:animations', animations);

    // Премиум
    const premium = VIP_TARIFS.filter((vip) => vip.cost).map((vip, index) => ({
        id: index,
        img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
        name: vip.name,
        price: vip.cost,
        advantages: vip.advantages || []
    }));
    CustomEvent.triggerCef(player, 'server::playerPanel:shop:premium', premium);

    // Стартовые наборы
    const startPack = PACKETS.map((packet, index) => ({
        id: index,
        img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
        name: packet.name,
        price: packet.price,
        advantages: packet.items ? [
            packet.items.vip ? `VIP: ${packet.items.vip.type}` : '',
            packet.items.money ? `Деньги: ${packet.items.money}` : '',
            packet.items.licenses ? `Лицензии: ${packet.items.licenses.length}` : '',
            packet.items.items ? `Предметы: ${packet.items.items.length}` : ''
        ].filter(Boolean) : []
    }));
    CustomEvent.triggerCef(player, 'server::playerPanel:shop:startPack', startPack);

    // Детализация
    const details = [
        {
            title: 'Таблица',
            list: [] // TODO: получить историю транзакций из банка или доната
        }
    ];
    CustomEvent.triggerCef(player, 'server::playerPanel:shop:details', details);

    // Предметы (объединенный список всех категорий)
    const items: any[] = [
        ...currency.map(item => ({ ...item, category: 'Currency' as const })),
        ...vehicles.map(item => ({ ...item, category: 'Vehicle' as const })),
        ...personages.map(item => ({ ...item, category: 'Personages' as const })),
        ...animations.map(item => ({ ...item, category: 'Animation' as const })),
        ...clothes.map(item => ({ ...item, category: 'Clothes' as const })),
        ...cases.map(item => ({ ...item, category: 'Case' as const }))
    ];
    CustomEvent.triggerCef(player, 'server::playerPanel:shop:items', items);
};

// Отправка данных репортов
export const sendPlayerPanelReportsData = async (player: PlayerMp) => {
    const user = player.user;
    if (!user) return;

    // IsAdmin
    const isAdmin = user.isAdminNow(1);
    CustomEvent.triggerCef(player, 'server::playerPanel:reports:admin', {
        state: isAdmin
    });

    if (isAdmin) {
        // Получить все репорты для админа
        const ticketDescriptions = ticketManager.queue.getAllDescriptions();
        const reports = ticketDescriptions.map((desc: TicketDescription) => {
            const ticket = ticketManager.queue.getById(desc.id);
            const fullData = ticket?.getFulldata();
            const creator = User.get(desc.creatorId);
            
            return {
                uuid: desc.id,
                type: 'report' as const,
                Admin: desc.adminName ? -1 : -1, // TODO: получить ID админа
                date: system.timeStampString(desc.createTime, true).split(' ')[0],
                time: system.timeStampString(desc.createTime, true).split(' ')[1] || '',
                IsClosed: false, // TODO: проверить закрыт ли репорт
                Author: {
                    uuid: desc.creatorId,
                    name: desc.creatorName,
                    avatar: `https://a.rsg.sc/n/${creator?.user?.account?.login || ''}`
                },
                ChatMessages: fullData?.answers.map((answer: string, index: number) => ({
                    AuthorUuid: index === 0 ? desc.creatorId : -1,
                    IsAdmin: index > 0,
                    Text: answer,
                    Date: system.timeStampString(desc.createTime, true),
                    Avatar: index === 0 ? `https://a.rsg.sc/n/${creator?.user?.account?.login || ''}` : undefined
                })) || []
            };
        });
        
        CustomEvent.triggerCef(player, 'server::playerPanel:reports:data', reports);
        
        // Статистика
        CustomEvent.triggerCef(player, 'server::playerPanel:reports:stats', {
            list: [
                { title: 'Среднее время ответа', description: '150 с.' },
                { title: 'Всего отвечено', description: '0' },
                { title: 'Принято', description: '0' },
                { title: 'Отклонено', description: '0' }
            ],
            charts: [
                {
                    title: 'График репортов',
                    week: [
                        { text: '01.05', value: 500 }
                    ]
                }
            ]
        });
    } else {
        // Получить репорты игрока
        const ticketDescriptions = ticketManager.queue.getAllDescriptions().filter((desc: TicketDescription) => desc.creatorId === user.id);
        const reports = ticketDescriptions.map((desc: TicketDescription) => {
            const ticket = ticketManager.queue.getById(desc.id);
            const fullData = ticket?.getFulldata();
            
            return {
                uuid: desc.id,
                type: 'report' as const,
                date: system.timeStampString(desc.createTime, true).split(' ')[0],
                time: system.timeStampString(desc.createTime, true).split(' ')[1] || '',
                IsClosed: false,
                Author: {
                    uuid: desc.creatorId,
                    name: desc.creatorName,
                    avatar: `https://a.rsg.sc/n/${user.account.login}`
                },
                ChatMessages: fullData?.answers.map((answer: string, index: number) => ({
                    AuthorUuid: index === 0 ? desc.creatorId : -1,
                    IsAdmin: index > 0,
                    Text: answer,
                    Date: system.timeStampString(desc.createTime, true),
                    Avatar: index === 0 ? `https://a.rsg.sc/n/${user.account.login}` : undefined
                })) || []
            };
        });
        
        CustomEvent.triggerCef(player, 'server::playerPanel:reports:data', reports);
    }
};

// Отправка данных настроек
export const sendPlayerPanelSettingsData = async (player: PlayerMp) => {
    const user = player.user;
    if (!user) return;

    // Настройки прицела
    const aimSettings = [
        {
            uuid: 0,
            type: 'view',
            text: 'Вид прицела',
            viewScope: 'full' as const
        }
    ];
    CustomEvent.triggerCef(player, 'server::playerPanel:settings:aim', aimSettings);

    // Настройки игры
    const gameSettings = [
        {
            uuid: 1,
            type: 'toggle',
            text: 'Войс',
            state: false
        }
    ];
    CustomEvent.triggerCef(player, 'server::playerPanel:settings:game', gameSettings);

    // Настройки клавиш
    const bindSettings = [
        {
            uuid: 1,
            type: 'bind',
            text: 'Войс',
            keyCode: 71 // G
        }
    ];
    CustomEvent.triggerCef(player, 'server::playerPanel:settings:bind', bindSettings);
};

// Главная функция отправки всех данных
export const sendAllPlayerPanelData = async (player: PlayerMp) => {
    await sendPlayerPanelCharacterData(player);
    await sendPlayerPanelSkillsData(player);
    await sendPlayerPanelCarsData(player);
    await sendPlayerPanelForbesData(player);
    await sendPlayerPanelShopData(player);
    await sendPlayerPanelReportsData(player);
    await sendPlayerPanelSettingsData(player);
};

// Обработчики событий от клиента
CustomEvent.registerCef('cef::playerPanel:settings:aim:scope', (player, uuid: number, key: string, value: string) => {
    // TODO: сохранить настройки прицела
});

CustomEvent.registerCef('cef::playerPanel:settings:aim:toggle', (player, uuid: number, state: boolean) => {
    // TODO: сохранить toggle прицела
});

CustomEvent.registerCef('cef::playerPanel:settings:aim:progress', (player, uuid: number, progress: number) => {
    // TODO: сохранить progress прицела
});

CustomEvent.registerCef('cef::playerPanel:settings:aim:scroll', (player, uuid: number, selected: number) => {
    // TODO: сохранить scroll прицела
});

CustomEvent.registerCef('cef::playerPanel:settings:game:toggle', (player, uuid: number, state: boolean) => {
    // TODO: сохранить настройки игры
});

CustomEvent.registerCef('cef::playerPanel:settings:bind:key', (player, uuid: number, keyCode: number) => {
    // TODO: сохранить клавишу
});

CustomEvent.registerCef('cef::playerPanel:shop:case:buy', (player, id: number) => {
    // TODO: купить кейс
});

CustomEvent.registerCef('cef::playerPanel:shop:case:open', (player, id: number, type: number) => {
    const user = player.user;
    if (!user) return;
    
    // TODO: реализовать логику открытия кейса
    // После открытия отправляем результат
    CustomEvent.triggerCef(player, 'server::playerPanel:shop:case:open', {
        id: id,
        type: type
    });
});

CustomEvent.registerCef('cef::playerPanel:shop:case:takeAward', (player, caseId: number, itemId: number) => {
    // TODO: забрать награду
});

CustomEvent.registerCef('cef::playerPanel:shop:items:take', (player, id: number) => {
    // TODO: забрать предмет
});

CustomEvent.registerCef('cef::playerPanel:shop:buy', (player, id: number, type: string) => {
    // TODO: купить предмет
});

CustomEvent.registerCef('cef::playerPanel:shop:premium:buy', (player, id: number) => {
    const user = player.user;
    if (!user) return;
    
    const vipConfig = VIP_TARIFS[id];
    if (!vipConfig || !vipConfig.cost) {
        return player.notify(user.LangString("main.f52b53a03d6ea06185442287696d042e"), 'error');
    }
    
    if (user.donate_money < vipConfig.cost) {
        return player.notify(user.LangString("main.5c3bab9a65dd6e146a4529268ee4fcf3", vipConfig.name), 'error');
    }
    
    user.giveVip(id as any, 30); // 1 месяц
    user.removeDonateMoney(vipConfig.cost, user.LangString("main.911af134e8ff70e8bb66d1e8aced5d27"));
    user.save();
    
    player.notify(user.LangString("main.bc5dea711ac4b7fa9de27ef2e3d5ec39"), 'success');
    
    // Обновляем данные
    CustomEvent.triggerCef(player, 'server::playerPanel:character:coins', {
        coins: user.donate_money
    });
});

CustomEvent.registerCef('cef::playerPanel:shop:startPack:buy', (player, id: number) => {
    const user = player.user;
    if (!user) return;
    
    const cfg = PACKETS.find(q => q.id === id);
    if (!cfg) return player.notify(user.LangString("main.8bc014741178a1a48fcdb2c3a4f707bd"), 'error');
    
    if (user.donate_money < cfg.price) {
        return player.notify(user.LangString("main.2f93a68cbcf1ab22a22f40c8a3dff4fc"), 'error');
    }
    
    user.removeDonateMoney(cfg.price, user.LangString("main.9659be5aee62f239d8b00697a7a82699") + cfg.name);
    const item = cfg.items;
    if (item.vip) user.giveVip(item.vip.type, item.vip.time * 30);
    if (item.licenses) item.licenses.map(lic => user.giveLicense(lic.id, lic.days));
    if (item.money) user.addMoney(item.money, true, user.LangString("main.b8297628bd775d07d8db432999595f64", cfg.name));
    if (item.items) item.items.map(q => user.giveItem(q));
    user.save();
    
    player.notify(user.LangString("main.c34e6253658a194c336a4a3d3462918d"), 'success');
    
    // Обновляем данные
    CustomEvent.triggerCef(player, 'server::playerPanel:character:coins', {
        coins: user.donate_money
    });
    CustomEvent.triggerCef(player, 'server::playerPanel:character:money', {
        money: user.money
    });
});

CustomEvent.registerCef('cef::playerPanel:shop:nick', (player, name: string) => {
    const user = player.user;
    if (!user) return;
    
    // Проверка формата ника (должно быть имя и фамилия)
    if (!name || name.split(' ').length !== 2) {
        return player.notify(user.LangString("main.3d2559dec4ecb34013a07a2e69645e28"), 'error');
    }
    
    const cfg = getDonateItemConfig(1); // ID для смены ника
    if (!cfg) return player.notify(user.LangString("main.8bc014741178a1a48fcdb2c3a4f707bd"), 'error');
    
    if (user.donate_money < cfg.price) {
        return player.notify(user.LangString("main.a970f41f42bbe07523e31efe40981405"), 'error');
    }
    
    user.removeDonateMoney(cfg.price, user.LangString("main.e54f98a24eb0005a5dc4b2d62d499a48"));
    user.name = name;
    user.save();
    
    player.notify(user.LangString("main.bc5dea711ac4b7fa9de27ef2e3d5ec39"), 'success');
    
    // Обновляем данные
    CustomEvent.triggerCef(player, 'server::playerPanel:character:loginSocialName', {
        login: user.account.login,
        social: user.account.social || '',
        Name: user.name
    });
    CustomEvent.triggerCef(player, 'server::playerPanel:character:coins', {
        coins: user.donate_money
    });
});

CustomEvent.registerCef('cef::playerPanel:report:admin:action', (player, ticketId: number, actionId: number) => {
    const user = player.user;
    if (!user || !user.isAdminNow(1)) return;
    
    if (ticketId === undefined || ticketId === null) return;
    
    const ticket = ticketManager.queue.getById(ticketId);
    if (!ticket) return;
    
    switch (actionId) {
        case 0: // Телепорт к игроку
            ticketManager.tp(player, ticketId);
            break;
        case 1: // Следить (спектатор)
            // TODO: реализовать спектатор режим
            break;
        case 2: // Телепортировать к себе
            ticketManager.tpm(player, ticketId);
            break;
        case 3: // Закрыть репорт
            ticketManager.close(player, ticketId).then(async () => {
                // Обновляем данные репортов после закрытия
                await sendPlayerPanelReportsData(player);
            });
            break;
        case 4: // Помощь другого админа
            // TODO: отправить уведомление всем админам
            break;
    }
});

CustomEvent.registerCef('cef::playerPanel:report:advertisement:action', (player, id: number, state: boolean) => {
    // TODO: модерация объявлений
});

CustomEvent.registerCef('cef::playerPanel:report:changeLogo:action', (player, id: number, state: boolean) => {
    // TODO: модерация смены логотипов
});

CustomEvent.registerCef('cef::playerPanel:report:create', (player, targetPlayerId: number, message?: string) => {
    const user = player.user;
    if (!user) return;
    
    // Создаем репорт на игрока
    const targetPlayer = mp.players.toArray().find(p => p.user && p.user.id === targetPlayerId);
    if (!targetPlayer || !targetPlayer.user) {
        return player.notify(user.LangString("main.8bc014741178a1a48fcdb2c3a4f707bd"), 'error');
    }
    
    // Если сообщение не передано, создаем стандартное
    const reportMessage = message || `Репорт на игрока ${targetPlayer.user.name} (ID: ${targetPlayerId})`;
    ticketManager.create(player, reportMessage);
    
    // Обновляем данные репортов после создания
    setTimeout(async () => {
        await sendPlayerPanelReportsData(player);
        
        // Устанавливаем текущий репорт
        const lastTicket = ticketManager.queue.lastTicket;
        if (lastTicket) {
            CustomEvent.triggerCef(player, 'server::playerPanel:reports:currentReport', {
                id: lastTicket.description.id
            });
        }
    }, 100);
});

CustomEvent.registerCef('cef::playerPanel:shop:currency:exchange', (player, amount: number) => {
    const user = player.user;
    if (!user) return;
    
    // Обмен: 1 донат валюта = 1000 игровых рублей
    const exchangeRate = 1000;
    const cost = amount; // количество донат валюты
    const reward = amount * exchangeRate; // количество игровых рублей
    
    if (user.donate_money < cost) {
        return player.notify(user.LangString("main.29e1464563133ce463cfbdeba6cc533b"), 'error');
    }
    
    user.removeDonateMoney(cost, user.LangString("main.767bdd18f610fcb885fb001f9ff4dfc0"));
    user.addMoney(reward, true, user.LangString("main.c47c79a3a981bb81715c69f95b528733"));
    user.save();
    
    // Обновляем данные о деньгах
    CustomEvent.triggerCef(player, 'server::playerPanel:character:money', {
        money: user.money
    });
    CustomEvent.triggerCef(player, 'server::playerPanel:character:coins', {
        coins: user.donate_money
    });
});


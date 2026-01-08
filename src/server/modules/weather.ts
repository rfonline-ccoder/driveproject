import { NoSQLbase } from "./nosql";
import { system } from "./system";
import { randomArrayElement } from "../../shared/arrays";
import { CustomEvent } from "./custom.event";
import { User } from "./user";
import { MenuClass } from "./menu";
import {WEATHERS_LIST, XMAS_ENABLE} from "../../shared/world";

let data = new NoSQLbase<{ weather: weathers, temp: number}>("weather");

setTimeout(() => {
    if (data.data.length == 0) {
        data.insert({ weather: "CLEAR", temp: 0 });
        system.debug.info("Insert new weather data")
    }

    weather.randomTimer();
    weather.setWeather(data.data[0].weather)

    setInterval(() => {
        data.save();
    }, 60000)
}, 5000)

let weathersConfig:[weathers, number][] = XMAS_ENABLE ? [["XMAS", 1]] : WEATHERS_LIST

let weathers: weathers[] = [];
weathersConfig.map(item => {
    for (let id = 0; id < item[1]; id++) weathers.push(item[0]);
})


CustomEvent.registerClient("admin:weather:control", player => {
    weather.adminMenu(player);
})

// Добавляем обработчик для получения информации о погоде из телефона
CustomEvent.registerClient('phone:weather:getInfo', (player) => {
    // Проверяем, существует ли игрок
    if (!player || !mp.players.exists(player)) {
        console.log('Ошибка: игрок не существует');
        return;
    }
    
    try {
        // Получаем текущую температуру
        // Температура варьируется от 15 до 35 градусов в зависимости от типа погоды
        let currentTemp = 25; // Среднее значение по умолчанию
        
        switch (weather.weather) {
            case 'EXTRASUNNY':
                currentTemp = Math.floor(Math.random() * 5) + 30; // 30-35
                break;
            case 'CLEAR':
                currentTemp = Math.floor(Math.random() * 5) + 25; // 25-30
                break;
            case 'CLOUDS':
                currentTemp = Math.floor(Math.random() * 5) + 20; // 20-25
                break;
            case 'SMOG':
                currentTemp = Math.floor(Math.random() * 5) + 20; // 20-25
                break;
            case 'FOGGY':
                currentTemp = Math.floor(Math.random() * 5) + 15; // 15-20
                break;
            case 'OVERCAST':
                currentTemp = Math.floor(Math.random() * 5) + 15; // 15-20
                break;
            case 'RAIN':
                currentTemp = Math.floor(Math.random() * 5) + 10; // 10-15
                break;
            case 'THUNDER':
                currentTemp = Math.floor(Math.random() * 5) + 10; // 10-15
                break;
            case 'CLEARING':
                currentTemp = Math.floor(Math.random() * 5) + 15; // 15-20
                break;
            case 'SNOW':
                currentTemp = Math.floor(Math.random() * 5) - 5; // -5-0
                break;
            case 'XMAS':
                currentTemp = Math.floor(Math.random() * 5) - 5; // -5-0
                break;
            case 'HALLOWEEN':
                currentTemp = Math.floor(Math.random() * 5) + 10; // 10-15
                break;
            default:
                currentTemp = Math.floor(Math.random() * 10) + 20; // 20-30
        }
        
        // Генерируем прогноз погоды на 5 дней
        const weatherTypes = ['CLEAR', 'CLOUDS', 'OVERCAST', 'RAIN', 'THUNDER', 'FOGGY'];
        
        const today = new Date().getDay();
        const forecast = Array.from({ length: 5 }, (_, index) => {
            const dayIndex = (today + index) % 7;
            // Для первого дня используем текущую погоду и температуру
            const forecastWeather = index === 0 ? weather.weather : weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
            
            // Генерируем температуру для прогноза 
            let forecastTemp = currentTemp;
            if (index > 0) {
                // Добавляем небольшую случайную вариацию для следующих дней
                forecastTemp = currentTemp + Math.floor(Math.random() * 10) - 5; // ±5 градусов от текущей температуры
            }
            
            return {
                dayIndex: dayIndex, // Отправляем индекс дня для локализации на клиенте
                weather: forecastWeather,
                temp: forecastTemp
            };
        });
        
        // Отправляем информацию о текущей погоде и прогноз
        const weatherInfo = {
            weather: weather.weather,
            temp: currentTemp,
            forecast: forecast
        };
        
        // Используем try-catch для отлова ошибок при отправке данных
        try {
            CustomEvent.triggerClient(player, 'phone:weather:info', weatherInfo);
        } catch (error) {
            console.error(`Ошибка при отправке данных игроку ${player.name}:`, error);
        }
    } catch (error) {
        console.error('Ошибка в обработчике phone:weather:getInfo:', error);
    }
})

export const weather = {
    freezeWeather: false,
    halloweenEnabled: false,
    adminMenu: (player: PlayerMp) => {
        if(!player.user) return;
        const user = player.user;
        if (!user.hasPermission("admin:weather:set")) return user.notify(user.LangString("weather.adminmenu.noperm"), "error");
        let m = new MenuClass(player, player.user.LangString("weather.adminmenu.title"), player.user.LangString("weather.adminmenu.subtitle"));
        // m.sprite = "admin";
        m.newItem({
            name: player.user.LangString("weather.adminmenu.item1"),
            more: player.user.LangString(weather.freezeWeather ? "weather.adminmenu.item1.more1" : "weather.adminmenu.item1.more2"),
            onpress: () => {
                weather.freezeWeather = !weather.freezeWeather;
                if(weather.freezeWeather){
                    user.notify(user.LangString("weather.adminmenu.item1.notify1"), "success")
                } else {
                    user.notify(user.LangString("weather.adminmenu.item1.notify2"), "success")
                }
            }
        })
        m.newItem({
            name: user.LangString("weather.adminmenu.item2"),
            type: "list",
            list: weathersConfig.map(q => {return q[0]}),
            listSelected: weathersConfig.findIndex(q => q[0] == weather.weather),
            onpress: (itm) => {
                weather.setWeather(weathersConfig[itm.listSelected][0]);
                user.notify(user.LangString("weather.adminmenu.item2.notify"), "success");
            }
        })
        // m.newItem({
        //     name: "Часы",
        //     type: "range",
        //     rangeselect: [0, 23],
        //     listSelected: weather.hour,
        //     onpress: (itm) => {
        //         weather.hour = itm.listSelected;
        //         weather.sync();
        //         user.notify('Время Eingerichtetо', "success");
        //     }
        // })
        // m.newItem({
        //     name: "Минуты",
        //     type: "range",
        //     rangeselect: [0, 59],
        //     listSelected: weather.minute,
        //     onpress: (itm) => {
        //         weather.minute = itm.listSelected;
        //         weather.sync();
        //         user.notify('Время Eingerichtetо', "success");
        //     }
        // })
        m.open();
    },
    get hour(){
        const currentTime = new Date();
        return currentTime.getHours()
    },
    get minute(){
        const currentTime = new Date();
        return currentTime.getMinutes()
    },
    weather: <weathers>"CLEAR",
    getWeatherName: function (type: weathers) {
        return system.getWeatherName(type);
    },
    randomTimer: function () {
        weather.nextRandomWeather();
        setTimeout(weather.randomTimer, 2 * 1000 * 60 * 60); // 2 часа - кд смены погоды
    },

    getFullRpTime: function () {
        return `${system.digitFormat(weather.hour)}:${system.digitFormat(weather.minute)}`;
    },
    nextRandomWeather: () => {
        if (weather.freezeWeather) return;
        weather.setWeather(randomArrayElement(weathers));
    },
    setWeather: (name: weathers) => {
        if (weather.halloweenEnabled) {
            name = "HALLOWEEN"
            mp.world.weather = name;
        }

        if(XMAS_ENABLE){
            name = "XMAS"
            mp.world.weather = name;
        }
        weather.weather = name;
        mp.players.toArray().forEach(q => {
            if(q.user){
                q.user.notifyWithPicture(`Weazel News [${weather.getFullRpTime()}]`, q.user.LangString("weather.notify"),
                `${weather.getWeatherName(weather.weather)}`,
                "WEAZEL")
            }
        })
        weather.sync();
    },
    sync: (player?: PlayerMp) => {
        const currentTime = new Date();
        if (player) CustomEvent.triggerClient(player, "weather:sync", weather.weather, 0, currentTime.getFullYear(), currentTime.getMonth(), currentTime.getDate(), currentTime.getHours(), currentTime.getMinutes(), currentTime.getSeconds());
        else CustomEvent.triggerClients("weather:sync", weather.weather, 0, currentTime.getFullYear(), currentTime.getMonth(), currentTime.getDate(), currentTime.getHours(), currentTime.getMinutes(), currentTime.getSeconds());
    }
}

const ipls = [
    { name: "rc12b_fixed" },
    { name: "rc12b_destroyed" },
    { name: "rc12b_default" },
    { name: "rc12b_hospitalinterior_lod" },
    { name: "rc12b_hospitalinterior" },
    
    { name: "v_refit" },
    { name: "v_sheriff" },
    { name: "v_sheriff2" },
];

ipls.forEach((ipl) => {
    mp.world.removeIpl(`${ipl.name}`);
});

let syncInt = setInterval(() => {
    const nowTime = system.getDate();
    if(nowTime.getSeconds() === 0){
        clearInterval(syncInt);
        system.debug.debug("🔧 Система точного времени настроена и работает")
        setInterval(() => {
            const date = system.getDate();
            CustomEvent.trigger("newMinute", date.getMinutes())
            if (date.getMinutes() == 0) {
                CustomEvent.trigger("newHour", date.getHours())
            }
            if (date.getHours() == 0 && date.getMinutes() == 0) {
                system.debug.info("🌅 Новый день")
                CustomEvent.trigger("newDay")
            }
        }, 60000)
    }
}, 100)




setInterval(weather.sync, 120000);
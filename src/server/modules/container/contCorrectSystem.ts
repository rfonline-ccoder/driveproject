import {system} from "../system";
import {CustomEvent} from "../custom.event";
import {AlertType} from "../../../shared/alert";
import {account, User} from "../user";
import {colshapes} from "../checkpoints";
import {menu} from "../menu";
import { gui } from '../gui'
import {Vehicle} from "../vehicles";
import {ScaleformTextMp} from "../scaleform.mp";
import {ContainerRateEntity} from "../typeorm/entities/container";
import {carsInLuxeCont, carsInPremCont, carsInNormalCont, carsInPoorCont} from "./conteinerEnums"
import { user } from "../../../client/modules/user";


let startedAuction = false;
let minimalStep: number = 100000;
let defaultPrice: number = 300000;
let ticksNormal: number = 0;
let lastRateMoney: number;
let containerOpen: number = 15000000;
let wekeend: boolean;
let allRates: Array <{names: string, rate: number, targetId: number}>;
let leftDoor1: any;
let leftDoor2: any;
let leftDoor3: any;
let leftDoor4: any;
let rightDoor1: any;
let rightDoor2: any;
let rightDoor3: any;
let rightDoor4: any;

spawndoor();

function spawndoor() {
    

    leftDoor1 = mp.objects.new(mp.joaat('prop_cntrdoor_ld_l'), new mp.Vector3(1033.43, -2925.91, 6.28), {
        rotation: new mp.Vector3(0,0,270),
        dimension: 0
    });
    leftDoor2 = mp.objects.new(mp.joaat('prop_cntrdoor_ld_l'), new mp.Vector3(1033.43, -2911.57, 6.28), {
        rotation: new mp.Vector3(0,0,270),
        dimension: 0
    });
    leftDoor3 = mp.objects.new(mp.joaat('prop_cntrdoor_ld_l'), new mp.Vector3(1005.27, -2925.91, 6.28), {
        rotation: new mp.Vector3(0,0,270),
        dimension: 0
    });
    leftDoor4 = mp.objects.new(mp.joaat('prop_cntrdoor_ld_l'), new mp.Vector3(1005.27, -2911.57, 6.28 ), {
        rotation: new mp.Vector3(0,0,270),
        dimension: 0
    })
    rightDoor1 = mp.objects.new(mp.joaat('prop_cntrdoor_ld_r'), new mp.Vector3(1033.43, -2928.51, 6.28), {
        rotation: new mp.Vector3(0,0,270),
        dimension: 0
    });
    rightDoor2 =    mp.objects.new(mp.joaat('prop_cntrdoor_ld_r'), new mp.Vector3(1033.43, -2914.175, 6.2), {
        rotation: new mp.Vector3(0,0,270),
        dimension: 0
    });
    rightDoor3 = mp.objects.new(mp.joaat('prop_cntrdoor_ld_r'), new mp.Vector3(1005.27, -2928.51, 6.28), {
        rotation: new mp.Vector3(0,0,270),
        dimension: 0
    });
    rightDoor4 = mp.objects.new(mp.joaat('prop_cntrdoor_ld_r'), new mp.Vector3(1005.27, -2914.175, 6.28), {
        rotation: new mp.Vector3(0,0,270),
        dimension: 0
    });

}

function destroyDoor() {

    leftDoor1.destroy();
    leftDoor2.destroy();
    leftDoor3.destroy();
    leftDoor4.destroy();
    rightDoor1.destroy();
    rightDoor2.destroy();
    rightDoor3.destroy();
    rightDoor4.destroy();

}
    
    const RACE_REGISTER_BOARD_1:[Vector3Mp, number][] = [
        [new mp.Vector3(1033.61, -2927.16, 8.70), 96]
    ];
    let scalforms1: ScaleformTextMp[] = [];
    RACE_REGISTER_BOARD_1.map(data => {
        scalforms1.push(new ScaleformTextMp(data[0], "", {
            type: 'front',
            rotation: new mp.Vector3(0, 0, data[1]),
            range: 30
        }))
    });
    scalforms1.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 1 закрыт`
    })

    const RACE_REGISTER_BOARD_2:[Vector3Mp, number][] = [
        [new mp.Vector3(1033.75, -2912.92, 8.70), 96]
    ];
    let scalforms2: ScaleformTextMp[] = [];
    RACE_REGISTER_BOARD_2.map(data => {
        scalforms2.push(new ScaleformTextMp(data[0], "", {
            type: 'front',
            rotation: new mp.Vector3(0, 0, data[1]),
            range: 30
        }))
    });
    scalforms2.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 2 закрыт`
    })
    
    const RACE_REGISTER_BOARD_3:[Vector3Mp, number][] = [
            [new mp.Vector3(1005.44, -2927.16, 8.70), 96]
    ];
    let scalforms3: ScaleformTextMp[] = [];
    RACE_REGISTER_BOARD_3.map(data => {
        scalforms3.push(new ScaleformTextMp(data[0], "", {
            type: 'front',
            rotation: new mp.Vector3(0, 0, data[1]),
            range: 30
        }))
    });
    scalforms3.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 3 закрыт`
    })

    const RACE_REGISTER_BOARD_4:[Vector3Mp, number][] = [
        [new mp.Vector3(1005.57, -2912.85, 8.70), 96]
    ]; 
    let scalforms4: ScaleformTextMp[] = [];
    RACE_REGISTER_BOARD_4.map(data => {
        scalforms4.push(new ScaleformTextMp(data[0], "", {
            type: 'front',
            rotation: new mp.Vector3(0, 0, data[1]),
            range: 30
        }))
    });
    scalforms4.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 4 закрыт`
    })

const interactionHandler = async (player: PlayerMp, type:number): Promise<void> => {
    if(startedAuction == false) return player.notify('Контейнер закрыт', 'error');
    const containerBD:ContainerRateEntity[] = await ContainerRateEntity.find({
        containerID: type
    });
    let containerBank: number = 0;
    allRates = []; // Инициализируем массив ставок
    
    // Обрабатываем все ставки последовательно
    for (const element of containerBD) {
        containerBank += element.rate;
        let nameReturn = await User.getData(element.playerID);
        allRates.push({names: nameReturn.rp_name, rate: element.rate, targetId: element.playerID});
    }
    let lenght = containerBD.length;
    if(lenght > 50){
        lenght = 50;
    }
    switch (type) {
        case 1:
            containerOpen = 8000000
            break;
        case 2:
            containerOpen = 6000000
            break;
        case 3:
            containerOpen = 4000000
            break;
        case 4:
            containerOpen = 2000000
            break;
    
        default:
            break;
    }
    let moneyToOpen = containerOpen - containerBank;
    if (moneyToOpen < 0){
        moneyToOpen = 0;
    }
    // let lastMoneyRate = (allRates[allRates.length - 1])
    // lastRateMoney = lastMoneyRate.rate; 
    let time: number = ticksNormal - 1;
    switch (type) {
        case 1:
            player.user.setGui('container');  
            CustomEvent.triggerCef(player, 'container:loaddata', allRates, carsInLuxeCont)
            CustomEvent.triggerCef(player, 'container:open', type, containerBank, moneyToOpen, time, lenght, lastRateMoney)
            console.log("Итерация 1")
            break;
    case 2:
            player.user.setGui('container');  
            CustomEvent.triggerCef(player, 'container:loaddata', allRates, carsInLuxeCont)
            CustomEvent.triggerCef(player, 'container:open', type, containerBank, moneyToOpen, time, lenght, lastRateMoney)
            console.log("Итерация 2")
            break;
    case 3:
            player.user.setGui('container');  
            CustomEvent.triggerCef(player, 'container:loaddata', allRates, carsInLuxeCont)
            CustomEvent.triggerCef(player, 'container:open', type, containerBank, moneyToOpen, time, lenght, lastRateMoney)
            console.log("Итерация 3")
            break;
    case 4:
            player.user.setGui('container');  
            CustomEvent.triggerCef(player, 'container:loaddata', allRates, carsInLuxeCont)
            CustomEvent.triggerCef(player, 'container:open', type, containerBank, moneyToOpen, time, lenght, lastRateMoney)
            console.log("Итерация 4")
            break;
        default:
            console.log("использован конт без айди.")
            break;
    }
}

function checkDay(){
    let new_date: Date = new Date();
    let day =  new_date.getDay()
    if (day == 6 || day == 7){
      return true;
    }
    else{
      return false;
    }
}


setInterval(() => {
    let day = checkDay();
    if ( new Date().getHours() == 18 && new Date().getMinutes() <= 5) {
    if(day == true)
        startAuction();
        else{
            startLottery();
        }
    }
    else{
      return;
    }
    // system.debug.success(`[Container] Перевірка на час пройшла успішно`);
}, 300000);

function startAuction(){
    notifyOnlinePlayers(`Контейнеры открылись`);
    startedAuction = true;
    ticksNormal = 61;
    wekeend = true;
    scalforms1.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 1 открыт`
    })
    scalforms2.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 2 открыт`
    })
    scalforms3.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 3 открыт`
    })
    scalforms4.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 4 открыт`
    })
}

function startLottery(){
    notifyOnlinePlayers(`Контейнеры открылись`);
    startedAuction = true;
    ticksNormal = 61;
    wekeend = false;
}

async function endAuction(){
    startedAuction = false;
    ticksNormal = 0;
    notifyOnlinePlayers("Контейнеры закрыты");

    const containerBD1:ContainerRateEntity[] = await ContainerRateEntity.find({
        containerID: 1
    });
    let sumContainerBD1:number =0;
    containerBD1.forEach(element => {
        sumContainerBD1 += element.rate
    });
    if(sumContainerBD1 < 8000000) notifyOnlinePlayers("В контейнере номер 1 не набралось ставок для открытия");
    else {
        const lastRateOne = containerBD1[containerBD1.length-1]
        if(!(lastRateOne == null || lastRateOne == undefined)){
            const target = User.get(lastRateOne.playerID);
            givePresent(target, 1);
        }
    }
    containerBD1.forEach(async rate => {
        await ContainerRateEntity.remove(rate)
    });
    console.log(sumContainerBD1)


    const containerBD2:ContainerRateEntity[] = await ContainerRateEntity.find({
        containerID: 2
    });
    let sumContainerBD2:number =0;
    containerBD2.forEach(element => {
        sumContainerBD2 += element.rate
    });
    if(sumContainerBD2 < 6000000) notifyOnlinePlayers("В контейнере номер 2 не набралось ставок для открытия");
    else{
        const lastRateTwo = containerBD2[containerBD2.length-1]
        if(!(lastRateTwo == null || lastRateTwo == undefined)){
            const target2 = User.get(lastRateTwo.playerID);
            givePresent(target2, 2);
        }
    }
    console.log(sumContainerBD2)
    containerBD2.forEach(async rate => {
        await ContainerRateEntity.remove(rate)
    });


    const containerBD3:ContainerRateEntity[] = await ContainerRateEntity.find({
        containerID: 3
    });
    let sumContainerBD3:number =0;
    containerBD3.forEach(element => {
        sumContainerBD3 += element.rate
    });
    if(sumContainerBD3 < 4000000) notifyOnlinePlayers("В контейнере номер 3 не набралось ставок для открытия");
    else{const lastRateThree = containerBD3[containerBD3.length-1]
        if(!(lastRateThree == null || lastRateThree == undefined)){
            const target3 = User.get(lastRateThree.playerID);
            givePresent(target3, 3);
        }
    }
    console.log(sumContainerBD3)
    containerBD3.forEach(async rate => {
        await ContainerRateEntity.remove(rate)
    });

    
    const containerBD4:ContainerRateEntity[] = await ContainerRateEntity.find({
        containerID: 4
    });
    let sumContainerBD4:number =0;
    containerBD4.forEach(element => {
        sumContainerBD4 += element.rate
    });
    if(sumContainerBD4 < 2000000) notifyOnlinePlayers("В контейнере номер 4 не набралось ставок для открытия");
    else{
        const lastRateFour = containerBD4[containerBD4.length-1]
        if(!(lastRateFour == null || lastRateFour == undefined)){
            const target4 = User.get(lastRateFour.playerID);
            givePresent(target4, 4);
        }
    }  
    console.log(sumContainerBD4)
    containerBD4.forEach(async rate => {
        await ContainerRateEntity.remove(rate)
    });
}

async function endLottery(){
    startedAuction = false;
    ticksNormal = 0;
    notifyOnlinePlayers("Контейнеры закрыты");
    const containerBD1:ContainerRateEntity[] = await ContainerRateEntity.find({
        containerID: 1
    });
    let sumContainerBD1:number =0;
    containerBD1.forEach(element => {
        sumContainerBD1 += element.rate
    });
    console.log(sumContainerBD1)
    if(sumContainerBD1 < 8000000) notifyOnlinePlayers("В контейнере номер 1 не набралось ставок для открытия");
    else{
        const randomIndexRateOne = Math.floor(Math.random() * (containerBD1.length - 1));
        const winerRateOne = containerBD1[randomIndexRateOne].playerID
        if(!(winerRateOne == null || winerRateOne == undefined)){
            const target = User.get(winerRateOne);
            givePresent(target, 1);
        }   
    }
    containerBD1.forEach(async rate => {
        await ContainerRateEntity.remove(rate)
    });

    
    const containerBD2:ContainerRateEntity[] = await ContainerRateEntity.find({
        containerID: 2
    });
    let sumContainerBD2:number =0;
    containerBD2.forEach(element => {
        sumContainerBD2 += element.rate
    });
    console.log(sumContainerBD2)
    if(sumContainerBD2 < 6000000) notifyOnlinePlayers("В контейнере номер 2 не набралось ставок для открытия");
    else{
        const randomIndexRateTwo = Math.floor(Math.random() * (containerBD2.length - 1));
        const winerRateTwo = containerBD2[randomIndexRateTwo].playerID
        if(!(winerRateTwo == null || winerRateTwo == undefined)){
            const target2 = User.get(winerRateTwo);
            givePresent(target2, 2);
        }
    }
    containerBD2.forEach(async rate => {
        await ContainerRateEntity.remove(rate)
    });


    const containerBD3:ContainerRateEntity[] = await ContainerRateEntity.find({
        containerID: 3
    });
    let sumContainerBD3:number =0;
    containerBD3.forEach(element => {
        sumContainerBD3 += element.rate
    });
    console.log(sumContainerBD3)
    if(sumContainerBD3 < 4000000) notifyOnlinePlayers("В контейнере номер 3 не набралось ставок для открытия");
    else{
        const randomIndexRateThree = Math.floor(Math.random() * (containerBD3.length - 1));
        const winerRateThree = containerBD3[randomIndexRateThree].playerID
        if(!(winerRateThree == null || winerRateThree == undefined)){
            const target3 = User.get(winerRateThree);
            givePresent(target3, 3);
        }
    }
    containerBD3.forEach(async rate => {
        await ContainerRateEntity.remove(rate)
    });


    const containerBD4:ContainerRateEntity[] = await ContainerRateEntity.find({
        containerID: 4
    });
    let sumContainerBD4:number =0;
    containerBD4.forEach(element => {
        sumContainerBD4 += element.rate
    });
    console.log(sumContainerBD4)
    if(sumContainerBD4 < 2000000) notifyOnlinePlayers("В контейнере номер 4 не набралось ставок для открытия");
    else{
        const randomIndexRateFour = Math.floor(Math.random() * (containerBD4.length - 1));
        const winerRateFour = containerBD4[randomIndexRateFour].playerID
        if(!(winerRateFour == null || winerRateFour == undefined)){
            const target4 = User.get(winerRateFour);
            givePresent(target4, 4);
        }
    }
    containerBD4.forEach(async rate => {
        await ContainerRateEntity.remove(rate)
    });
}

setInterval(() => {
    if(startedAuction == false) return;
    if(ticksNormal == 0) return;
    ticksNormal--;
    if(ticksNormal <= 1){
        if(wekeend == true){
            endAuction();
        }
        else{
            endLottery();
        }
    }
}, 60000)


const  givePresent=async (player: PlayerMp, type: number): Promise<void> =>{
    let randomIndex;
    let result;
    let resultRealName;
    let veh1: VehicleMp;
    let veh2: VehicleMp;
    let veh3: VehicleMp;
    let veh4: VehicleMp;
    switch (type) {
        case 1:
            randomIndex = Math.floor(Math.random() * (carsInPoorCont.length - 1));
            result = carsInPoorCont[randomIndex].modelName;
            resultRealName = carsInPoorCont[randomIndex].realNameCar;
            veh1 = Vehicle.spawn(result, new mp.Vector3(1039.44, -2927.17, 5.64), player.heading, player.dimension, true, true);
            break;
        case 2:
            randomIndex = Math.floor(Math.random() * (carsInNormalCont.length - 1));
            result = carsInNormalCont[randomIndex].modelName;
            resultRealName = carsInNormalCont[randomIndex].realNameCar;
            veh2 = Vehicle.spawn(result, new mp.Vector3(1039.77, -2912.87, 5.64), player.heading, player.dimension, true, true);
            break;
        case 3:
            randomIndex = Math.floor(Math.random() * (carsInPremCont.length - 1));
            result = carsInPremCont[randomIndex].modelName;
            resultRealName = carsInPremCont[randomIndex].realNameCar;
            veh3 = Vehicle.spawn(result, new mp.Vector3(1011.38, -2927.11, 5.64), player.heading, player.dimension, true, true);
            break;
        case 4:
            randomIndex = Math.floor(Math.random() * (carsInLuxeCont.length - 1));
            result = carsInLuxeCont[randomIndex].modelName;
            resultRealName = carsInLuxeCont[randomIndex].realNameCar;
            veh4 = Vehicle.spawn(result, new mp.Vector3(1010.98, -2912.88, 5.64), player.heading, player.dimension, true, true);
            break;
        default:
            break;
    }
    destroyDoor();

    scalforms1.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 1 закрыт`
    })
    scalforms2.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 2 закрыт`
    })
    scalforms3.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 3 закрыт`
    })
    scalforms4.map(item => {
        if (!ScaleformTextMp.exists(item)) return;
        item.text = `Контейнер 4 закрыт`
    })


    const vehConf = Vehicle.getVehicleConfig(result);
    if (!vehConf) {
        player.notify('Обратитесь к администрации, данную машину не возможно получить', 'error');
        return;
    }
    
    // Проверяем лимит автомобилей игрока
    if (player.user.myVehicles.length >= player.user.current_vehicle_limit) {
        player.notify(`У вас достигнут лимит автомобилей (${player.user.current_vehicle_limit})`, 'error');
        return;
    }
    
    // Создаем автомобиль в базе данных
    Vehicle.createNewDatabaseVehicle(
        player,
        vehConf.id,
        {r: 0, g: 0, b: 0},
        {r: 0, g: 0, b: 0},
        new mp.Vector3(0, 0, 0),
        0,
        Vehicle.fineDimension,
        vehConf.cost,
        1
    ).then((newVehicle) => {
        player.outputChatBox('Вы выиграли ' + resultRealName);
        player.notify('Вы выиграли ' + resultRealName, 'success'); 
        player.notify('Ваш автомобиль отправлен на штрафстоянку', 'info');
        notifyOnlinePlayers("В контейнере номер "+type+" выиграл "+player.user.name);
        
        // Уведомляем клиент об обновлении данных автомобилей
        CustomEvent.triggerCef(player, 'user:reloadVehicles');
    }).catch((error) => {
        console.error('Ошибка при создании автомобиля:', error);
        player.notify('Произошла ошибка при выдаче приза', 'error');
    });
    
    // Уничтожаем временные автомобили через 60 секунд
    setTimeout(() => {
        if (mp.vehicles.exists(veh1)) Vehicle.destroy(veh1);
        if (mp.vehicles.exists(veh2)) Vehicle.destroy(veh2);
        if (mp.vehicles.exists(veh3)) Vehicle.destroy(veh3);
        if (mp.vehicles.exists(veh4)) Vehicle.destroy(veh4);
        spawndoor();
    }, 60000);  
}


let LuxeColshape = new mp.Vector3(1032.76, -2927.19, 4.90)
colshapes.new(LuxeColshape, "Люкс контейнер", (player) => {
    let containerType = 1;
    interactionHandler(player, containerType)

}, { color: [255, 255, 255, 100] , radius: 2})
let PremiumColshape = new mp.Vector3(1032.78, -2912.80, 4.90)
colshapes.new(PremiumColshape, "Премиум контейнер", (player) => {
    let containerType = 2;
    interactionHandler(player, containerType)
    
}, { color: [255, 255, 255, 100] , radius: 2})

let StandartColshape = new mp.Vector3(1004.27, -2927.11, 4.90 )
colshapes.new(StandartColshape, "Стандарт контейнер", (player) => {
    let containerType = 3;
    interactionHandler(player, containerType)
    
}, { color: [255, 255, 255, 100] , radius: 2})

let PoorColshape = new mp.Vector3(1004.48, -2912.81, 4.90)
colshapes.new(PoorColshape, "Дешевый контейнер", (player) => {
    let containerType = 4;
    interactionHandler(player, containerType)
    
}, { color: [255, 255, 255, 100] , radius: 2})



class Container {
    constructor() {
        CustomEvent.registerCef('container:addRate', this.addRate);
        CustomEvent.registerCef('container:addRateCard', this.addRateCard);
    }

    private addRate = async (player:PlayerMp, money: number, type: number) => {
        if(startedAuction == false) return player.notify('Контейнер закритий', 'error');
        if (money < defaultPrice) return player.notify("Ваша ставка меньше начальной цены", 'error')
        const containerBD:ContainerRateEntity[] = await ContainerRateEntity.find({
            containerID: type
        });
        if (!(containerBD.length == 0)){
            const lastRate = containerBD[containerBD.length-1]
            if (!(lastRate.rate+minimalStep < money)) return player.notify('Ваша ставка меньше предидущей', 'error');
        }
        if(player.user.money < money) return player.notify('У вас недостаточно денег для ставки', 'error');
        player.user.removeMoney(money, true, "Участие в контейнерах")
        const newRate = new ContainerRateEntity()
        newRate.containerID = type
        newRate.playerID = player.user.id
        newRate.rate = money
        await ContainerRateEntity.save(newRate)
        console.log("Ставка сделана без ошибок")
        switch (type) {
            case 1:
                scalforms1.map(item => {
                    if (!ScaleformTextMp.exists(item)) return;
                    item.text = `Контейнер 1 открыт\nпоследняя ставка сделана игроко: ${player.user.name} \n в размере: ${money}`
                })
                break;
            case 2:
                scalforms2.map(item => {
                    if (!ScaleformTextMp.exists(item)) return;
                    item.text = `Контейнер 2 открыт\nпоследняя ставка сделана игроко: ${player.user.name} \n в размере: ${money}`
                })
                break;
            case 3:
                scalforms3.map(item => {
                    if (!ScaleformTextMp.exists(item)) return;
                    item.text = `Контейнер 3 открыт\nпоследняя ставка сделана игроко: ${player.user.name} \n в размере: ${money}`
                })
                break;
            case 4:
                scalforms4.map(item => {
                    if (!ScaleformTextMp.exists(item)) return;
                    item.text = `Контейнер 4 открыт\nпоследняя ставка сделана игроко: ${player.user.name} \n в размере: ${money}`
                })
                break;
            default:
                break;
        }
        return player.notify('Ставка принята', 'success');
    }
    private addRateCard = async (player:PlayerMp, money: number, type: number) => {
        if(startedAuction == false) return player.notify('Контейнер закритий', 'error');
        if (money < defaultPrice) return player.notify("Ваша ставка меньше начальной цены", 'error')
        const containerBD:ContainerRateEntity[] = await ContainerRateEntity.find({
            containerID: type
        });
        if (!(containerBD.length == 0)){
            const lastRate = containerBD[containerBD.length-1]
            if (!(lastRate.rate+minimalStep < money)) return player.notify('Ваша ставка меньше предидущей', 'error');
        }
        if(player.user.bank_money < money) return player.notify('У вас недостаточно денег для ставки', 'error');
        player.user.tryRemoveBankMoney(money, false, "Ставка на контейнер", "Индикатор")
        const newRate = new ContainerRateEntity()
        newRate.containerID = type
        newRate.playerID = player.user.id
        newRate.rate = money
        await ContainerRateEntity.save(newRate)
        console.log("Ставка сделана без ошибок")
        switch (type) {
            case 1:
                scalforms1.map(item => {
                    if (!ScaleformTextMp.exists(item)) return;
                    item.text = `Контейнер 1 открыт\nпоследняя ставка сделана игроко: ${player.user.name} \n в размере: ${money}`
                })
                break;
            case 2:
                scalforms2.map(item => {
                    if (!ScaleformTextMp.exists(item)) return;
                    item.text = `Контейнер 2 открыт\nпоследняя ставка сделана игроко: ${player.user.name} \n в размере: ${money}`
                })
                break;
            case 3:
                scalforms3.map(item => {
                    if (!ScaleformTextMp.exists(item)) return;
                    item.text = `Контейнер 3 открыт\nпоследняя ставка сделана игроко: ${player.user.name} \n в размере: ${money}`
                })
                break;
            case 4:
                scalforms4.map(item => {
                    if (!ScaleformTextMp.exists(item)) return;
                    item.text = `Контейнер 4 открыт\nпоследняя ставка сделана игроко: ${player.user.name} \n в размере: ${money}`
                })
                break;
            default:
                break;
        }
        return player.notify('Ставка принята', 'success');
    }

    public startContainter = async() => {
        startAuction();
    }

}
export const ContainerSystem = new Container();





function notifyOnlinePlayers(message: string) {
    let players = mp.players.toArray();
    players.forEach(player => notifyPlayer(player, message));
}

function notifyPlayer(player: PlayerMp, message: string){
    player.outputChatBox(message);
}

gui.chat.registerCommand("startauction", (player) => {
    if (!player.user.isAdminNow(6)) return;
    startAuction();
})
gui.chat.registerCommand("startlottery", (player) => {
    if (!player.user.isAdminNow(6)) return;
    startLottery();
})
gui.chat.registerCommand("endauction", (player) => {
    if (!player.user.isAdminNow(6)) return;
    endAuction();
})
gui.chat.registerCommand("timeskip", (player) => {
    if (!player.user.isAdminNow(6)) return;
    ticksNormal = 2;
})
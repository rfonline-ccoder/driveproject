import { colshapeHandle, colshapes } from "../checkpoints";
import { system } from "../system";
import { DynamicBlip } from "../dynamicBlip";
import { CustomEvent } from "../custom.event";
import { User } from "../user";
import {
  orderPed,
  deliveryOrderDelay,
  girlsPositions,
  deliveryPositions,
  girlsModels,
  deliverySalary,
} from "./config";
import { menu } from "../menu";

type deliveryGirlsType = {
  ped: PedMp;
  colshape: colshapeHandle;
};

type VehicleBlipType = {
  vehicle: VehicleMp;
  blip: DynamicBlip;
};
class FakeTaxiClass {
  private deliveryOrders: Map<number, number>;
  private deliveryGirls: Map<number, deliveryGirlsType>;
  private deliveryColshapes: Map<number, colshapeHandle>;
  private girlsBlips: Map<number, DynamicBlip>;
  private vehiclesBlips: Map<number, VehicleBlipType>;
  constructor() {
    this.deliveryOrders = new Map();
    this.deliveryGirls = new Map();
    this.deliveryColshapes = new Map();
    this.girlsBlips = new Map();
    this.vehiclesBlips = new Map();
    this.createTaskPed();
    this.updatePositions();
  }

  private updatePositions() {
    setInterval(() => {
      this.vehiclesBlips.forEach((data) => {
        const vehiclePosition = data.vehicle.position;
        data.blip.position = vehiclePosition;
      });
    }, 5000);
  }
  private createTaskPed() {
    mp.blips.new(
      orderPed.blipID,
      new mp.Vector3(orderPed.x, orderPed.y, orderPed.z),
      {
        color: orderPed.blipColor,
        shortRange: true,
        name: "Fake Taxi",
      }
    );

    colshapes.new(
      new mp.Vector3(orderPed.x, orderPed.y, orderPed.z),
      "Взять заказ",
      async (player) => {
        const currentTime = Date.now();

        if (!player.user.fractionData?.mafia) {
          return player.notify("Вы должны состоять в мафии", "error");
        }

        if (this.deliveryOrders.has(player.user.id)) {
          const lastDeliveryOrderTime = this.deliveryOrders.get(
            player.user.id
          )!;
          const timeSinceDeliveryOrder = currentTime - lastDeliveryOrderTime;

          if (timeSinceDeliveryOrder < deliveryOrderDelay * 60 * 1000) {
            const remainingTime = Math.ceil(
              (deliveryOrderDelay * 60 * 1000 - timeSinceDeliveryOrder) / 60000
            );
            return player.notify(
              `Это задание не доступно. Подождите ещё ${remainingTime} минут(ы).`,
              "error"
            );
          }
        }

        const orderMenu = menu.new(player, "FAKE TAXI", "Доставка девушек");

        orderMenu.newItem({
          name: "Взять заказ",
          onpress: () => {
            this.createOrder(player, () => orderMenu.close());
          },
        });

        orderMenu.open();
      },
      {
        type: -1,
        radius: 2,
      }
    );

    mp.peds.new(
      mp.joaat(orderPed.model),
      new mp.Vector3(orderPed.x, orderPed.y, orderPed.z),
      {
        dynamic: true,
        invincible: true,
        frozen: true,
        heading: orderPed.heading,
      }
    );
  }

  private createOrder(player: PlayerMp, closeMenu: () => void) {
    const currentTime = Date.now();
    this.deliveryOrders.set(player.user.id, currentTime);
    this.initDelivery(player);
    return closeMenu();
  }

  private initDelivery(player: PlayerMp) {
    const randomPosition =
      girlsPositions[Math.floor(Math.random() * girlsPositions.length)];
    const randomModel =
      girlsModels[Math.floor(Math.random() * girlsModels.length)];

    const deliveryGirl = mp.peds.new(
      mp.joaat(randomModel),
      new mp.Vector3(randomPosition.x, randomPosition.y, randomPosition.z),
      {
        dynamic: true,
        invincible: true,
        frozen: false,
        heading: randomPosition.heading,
      }
    );
   /* mp.players.toArray().forEach((target) => {
      target.notify("test message", "error");
    });*/
    const blip = system.createDynamicBlip(
      `girl_${player.user.id}`,
      279,
      1,
      new mp.Vector3(randomPosition.x, randomPosition.y, randomPosition.z),
      "Девушка",
      {
        shortRange: true,
      }
    );
    this.girlsBlips.set(player.user.id, blip);
    const deliveryGirlColshape = colshapes.new(
      new mp.Vector3(randomPosition.x, randomPosition.y, randomPosition.z),
      "Поговорить с девушкой",
      async (player) => {
        const assignedGirl = this.deliveryGirls.get(player.user.id);
        if (!assignedGirl || assignedGirl.ped !== deliveryGirl) {
          return player.notify("Я с тобой ни куда не поеду", "error");
        }
        const vehicle = User.getNearestVehicle(player, 5);

        if (!vehicle) {
          return player.notify(
            "Где твоя машина? Я должна добираться пешком?",
            "error"
          );
        }
        if (vehicle.getOccupant(1)) {
          return player.notify(
            "Я хочу сидеть на переднем сидении, а оно занято",
            "error"
          );
        }
        const orderMenu = menu.new(player, "FAKE TAXI", "Доставка девушек");

        orderMenu.newItem({
          name: "Садись в машину",
          onpress: () => {
            this.startDelivery(player, vehicle, () => orderMenu.close());
          },
        });

        orderMenu.open();
      },
      {
        type: -1,
        radius: 2,
      }
    );
    const deliveryGirlData = {
      ped: deliveryGirl,
      colshape: deliveryGirlColshape,
    };
    this.deliveryGirls.set(player.user.id, deliveryGirlData);
    player.notify("Заберите девушку по указанному адресу", "success");
    player.user.setWaypoint(randomPosition.x, randomPosition.y);
    CustomEvent.triggerClient(
      player,
      "fakeTaxi:createGirlBlip",
      player.user.dbid,
      randomPosition
    );
  }

  private startDelivery(
    player: PlayerMp,
    vehicle: VehicleMp,
    closeMenu: () => void
  ) {
    const vehicleBlip = system.createDynamicBlip(
      `vehicle_${player.user.id}`,
      279,
      1,
      vehicle.position,
      "Девушка",
      {
        shortRange: true,
      }
    );

    // Обновляем блип в Map
    const vehicleBlipMap = {
      vehicle: vehicle,
      blip: vehicleBlip,
    };
    this.vehiclesBlips.set(player.user.id, vehicleBlipMap);
    const deliveryGirlData = this.deliveryGirls.get(player.user.id);
    const girlDynamicBlip = this.girlsBlips.get(player.user.id);
    if (girlDynamicBlip) {
      girlDynamicBlip.destroy();
      this.girlsBlips.delete(player.user.id);
    }

    if (deliveryGirlData) {
      deliveryGirlData.colshape.destroy();
    }
    player.notify("Поехали, я покажу тебе место на карте", "success");
    CustomEvent.triggerClient(
      player,
      "fakeTaxi:deleteGirlBlip",
      player.user.dbid
    );
    CustomEvent.triggerClient(
      player,
      "fakeTaxi:taskEnterVehicle",
      deliveryGirlData.ped.id,
      vehicle.id
    );
    const randomPosition =
      deliveryPositions[Math.floor(Math.random() * deliveryPositions.length)];
    player.user.setWaypoint(randomPosition.x, randomPosition.y);
    CustomEvent.triggerClient(
      player,
      "fakeTaxi:createDeliveryBlip",
      player.user.dbid,
      randomPosition
    );
    CustomEvent.triggerClient(
      player,
      "fakeTaxi:createDeliveryMarker",
      player.user.dbid,
      randomPosition
    );

    const deliveryColshape = colshapes.new(
      new mp.Vector3(randomPosition.x, randomPosition.y, randomPosition.z),
      "Завершить доставку",
      (enteredPlayer) => {
        if (enteredPlayer === player) {
          this.completeDelivery(player);
        }
      },
      {
        type: -1,
        radius: 3,
      }
    );

    this.deliveryColshapes.set(player.user.id, deliveryColshape);

    return closeMenu();
  }

  private completeDelivery(player: PlayerMp) {
    const deliveryGirlData = this.deliveryGirls.get(player.user.id);

    if (player.user.isDriver && deliveryGirlData) {
      this.finishDelivery(player);
      player.user.addMoney(
        deliverySalary,
        true,
        "Ви завершили задание по доставке девушки"
      );
      player.notify("Доставка девушки завершена! Отличная работа.", "success");

      const deliveryColshape = this.deliveryColshapes.get(player.user.id);
      if (deliveryColshape) {
        deliveryColshape.destroy();
        this.deliveryColshapes.delete(player.user.id);
      }

      const vehicleBlipData = this.vehiclesBlips.get(player.user.id);
      if (vehicleBlipData) {
        vehicleBlipData.blip.destroy();
        this.vehiclesBlips.delete(player.user.id);
      }
    }
  }

  private finishDelivery(player: PlayerMp) {
    const deliveryGirlData = this.deliveryGirls.get(player.user.id);
    if (deliveryGirlData) {
      CustomEvent.triggerClient(
        player,
        "fakeTaxi:removeDeliveryBlip",
        player.user.dbid
      );
      CustomEvent.triggerClient(
        player,
        "fakeTaxi:removeDeliveryMarker",
        player.user.dbid
      );
      deliveryGirlData.ped.destroy();
      this.deliveryGirls.delete(player.user.id);
    }
  }
}

const fakeTaxiClass = new FakeTaxiClass();
export default fakeTaxiClass;

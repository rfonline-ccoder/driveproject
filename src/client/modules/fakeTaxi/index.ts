import { CustomEvent } from "../custom.event";

type PositionExR = {
  x: number;
  y: number;
  z: number;
  heading: number;
};

type PositionEx = {
  x: number;
  y: number;
  z: number;
};

class BlipManager {
  private blips = new Map<number, BlipMp>();
  private deliveryBlips = new Map<number, BlipMp>();
  private deliveryMarker = new Map<number, MarkerMp>();

  createBlip(id: number, position: PositionExR) {
    if (this.blips.has(id)) return;

    const blip = mp.blips.new(
      1,
      new mp.Vector3(position.x, position.y, position.z),
      {
        name: "Заберите девушку",
        scale: 0.9,
        color: 3,
        shortRange: false,
        dimension: 0,
      }
    );

    this.blips.set(id, blip);
  }

  createDeliveryBlip(id: number, position: PositionEx) {
    if (this.deliveryBlips.has(id)) return;

    const blip = mp.blips.new(
      1,
      new mp.Vector3(position.x, position.y, position.z),
      {
        name: "Довезите девушку",
        scale: 0.9,
        color: 3,
        shortRange: false,
        dimension: 0,
      }
    );

    this.deliveryBlips.set(id, blip);
  }

  removeBlip(id: number) {
    const blip = this.blips.get(id);
    if (blip) {
      blip.destroy();
      this.blips.delete(id);
    }
  }

  removeDeliveryBlip(id: number) {
    const blip = this.deliveryBlips.get(id);
    if (blip) {
      blip.destroy();
      this.deliveryBlips.delete(id);
    }
  }

  createDeliveryMarker(id: number, position: PositionEx) {
    if (this.deliveryMarker.has(id)) return;

    const marker = mp.markers.new(
      27,
      new mp.Vector3(position.x, position.y, position.z),
      4,
      {
        color: [217, 153, 63, 120],
        dimension: 0,
      }
    );
    this.deliveryMarker.set(id, marker);
  }

  removeDeliveryMarker(id: number) {
    const marker = this.deliveryMarker.get(id);
    if (marker) {
      marker.destroy();
      this.deliveryMarker.delete(id);
    }
  }
}

const blipManager = new BlipManager();

CustomEvent.registerServer(
  "fakeTaxi:taskEnterVehicle",
  (pedId: number, vehicleId: number) => {
    const vehicle = mp.vehicles.atRemoteId(vehicleId);
    const ped = mp.peds.atRemoteId(pedId);

    if (vehicle && ped) {
      ped.taskEnterVehicle(vehicle.handle, 10000, 0, 1, 1, 0);
    }
  }
);

CustomEvent.registerServer(
  "fakeTaxi:createGirlBlip",
  (id: number, position: PositionExR) => {
    blipManager.createBlip(id, position);
  }
);

CustomEvent.registerServer("fakeTaxi:deleteGirlBlip", (id: number) => {
  blipManager.removeBlip(id);
});

CustomEvent.registerServer(
  "fakeTaxi:createDeliveryBlip",
  (id: number, position: PositionEx) => {
    blipManager.createDeliveryBlip(id, position);
  }
);

CustomEvent.registerServer("fakeTaxi:removeDeliveryBlip", (id: number) => {
  blipManager.removeDeliveryBlip(id);
});

CustomEvent.registerServer(
  "fakeTaxi:createDeliveryMarker",
  (id: number, position: PositionEx) => {
    blipManager.createDeliveryMarker(id, position);
  }
);

CustomEvent.registerServer("fakeTaxi:removeDeliveryMarker", (id: number) => {
  blipManager.removeDeliveryMarker(id);
});

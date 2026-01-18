import { LangString, langStringDefault } from "./lang";
import {CustomEvent} from "./custom.event";
import {
    ENTITY_TYPES,
    entitysData,
    gameObjectClick,
    gInteractObject,
    InteractData,
    RAYCAST_DETECT_ENTITY_HOOK
} from "./interact";
import {doorEvent} from "./doors";
import {system} from "./system";
import {user} from "./user";
import {HUNTING_ANIMALS_MODELS} from "../../shared/hunting";
import {invokeHook} from "../../shared/hooks";

const player = mp.players.local;
CustomEvent.register("gpress", () => {
    if(player.isDead()) return player.notify(LangString("ginteract.f939e2b1f2e528e877bb6bc8fc8f2a48"), "error");
    if(user.cuffed) return player.notify(LangString("ginteract.582dcb1a4146abb7c2077368b6fa08f3"), "error");
    if(player.vehicle && player.vehicle.remoteId && !player.vehicle.autosalon) return CustomEvent.triggerServer("vehicle:interaction", player.vehicle.remoteId);
    
    // Check for door interaction first
    if(doorEvent()) return;
    
    // Check for elevator interaction points
    const elevatorInteraction = checkElevatorInteraction();
    if(elevatorInteraction) return;
    
    let closest: {text?: string, handle: number, x: number, y: number, z: number, pl?:boolean, ped?:boolean, vh?:boolean}[] = entitysData.filter(q => system.distanceToPos(player.position, q) < 2);

    let raycastEntity = gInteractObject.get() as EntityMp;

    if (raycastEntity) {
        const data = invokeHook<InteractData>(RAYCAST_DETECT_ENTITY_HOOK, raycastEntity)[0];
        if (data) {
            data.onInteract(raycastEntity);
            return;
        }

        if (raycastEntity.type === ENTITY_TYPES.PLAYER) {
            return CustomEvent.triggerServer("player:interaction", raycastEntity.remoteId);
        } else if (raycastEntity.type === ENTITY_TYPES.VEHICLE) {
            return CustomEvent.triggerServer("vehicle:interaction", raycastEntity.remoteId);
        }
    }

    if(closest.length > 0){
        closest = closest.sort((a,b) => {
            const adist = system.distanceToPos(player.position, a)
            const bdist = system.distanceToPos(player.position, b)
            return adist - bdist;
        })

        return gameObjectClick(closest[0].handle)
    }
})

// Function to check for elevator interaction points
function checkElevatorInteraction() {
    // Define elevator interaction points with their coordinates and callback events
    const elevatorPoints = [
        // Format: {x, y, z, maxDistance, callbackEvent, callbackData}
        // FBI Building elevators
        {x: 136.2, y: -761.7, z: 45.7, maxDistance: 1.5, callbackEvent: "openlift", callbackData: [0, "fbilift"]},
        {x: 136.2, y: -761.7, z: 242.2, maxDistance: 1.5, callbackEvent: "openlift", callbackData: [0, "fbilift"]},
        {x: 115.5, y: -741.6, z: 258.2, maxDistance: 1.5, callbackEvent: "openlift", callbackData: [0, "fbilift"]},
        
        // City Hall elevators
        {x: -1307.3, y: -557.8, z: 20.8, maxDistance: 1.5, callbackEvent: "openCityhallLiftMenu", callbackData: [10]},
        {x: -1307.3, y: -557.8, z: 30.6, maxDistance: 1.5, callbackEvent: "openCityhallLiftMenu", callbackData: [10]},
        
        // Merryweather elevators
        {x: 2151.2, y: 2921.0, z: -62.9, maxDistance: 1.5, callbackEvent: "openlift", callbackData: [1, "fraction.lift.merryweather"]},
        {x: -144.1, y: -576.9, z: 31.4, maxDistance: 1.5, callbackEvent: "openlift", callbackData: [1, "fraction.lift.merryweather"]},
        
        // Add more elevator points as needed
    ];
    
    // Check if player is near any elevator point
    for (const point of elevatorPoints) {
        const distance = system.distanceToPos(player.position, point);
        if (distance <= point.maxDistance) {
            // Trigger the appropriate callback for this elevator
            if (point.callbackEvent === "openlift") {
                mp.events.call("openlift", point.callbackData[0], point.callbackData[1]);
            } else if (point.callbackEvent === "openCityhallLiftMenu") {
                mp.events.call("openCityhallLiftMenu", point.callbackData[0]);
            }
            return true;
        }
    }
    
    return false;
}

// Hunting animal interaction is handled through the raycast entity check above
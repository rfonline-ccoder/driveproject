import {system} from "./system";
import {inBattleRoyale, teamWaypoints, teamWaypointsColor} from "./battleroyale";
import {BR_COMMANDS_COLOR} from "../../shared/battleroyale";

const player = mp.players.local;

const compass = {
    cardinal: {
        textSize: <Array2d>[0.25, 0.25],
        textOffset: 0.015,
        textColour: <RGBA>[255, 255, 255, 185],
        tickShow: true,
        tickSize: { w: 0.001, h: 0.012 },
        tickColour: {
            r: 255, g: 255, b: 255, a: 255,
        }
    },
    intercardinal: {
        show: true,
        textShow: true,
        textSize: <Array2d>[0.20, 0.20],
        textOffset: 0.015,
        textColour: <RGBA>[255, 255, 255, 185],
        tickShow: true,
        tickSize: { w: 0.001, h: 0.006 },
        tickColour: {r: 255, g: 255, b: 255, a: 255},
    },
    position: {x: 0.5, y: 0.02, centered: true},
    width: 0.25,
    fov: 180,
    followGameplayCam: true,
    ticksBetweenCardinals: 1.0,
    tickColour: {
        r: 255, g: 255, b: 255, a: 255,
    },
    tickSize: { w: 0.001, h: 0.003 }
};



let bg = {
    x: 0.125,
    width: 0.26,
    height: 0.025,
    color: {
        r: 0, g: 0, b: 0, a: 100,
    },
};


function degreesToIntercardinalDirection(dgr: number) {
    dgr %= 360.0;

    if ((dgr >= 0.0 && dgr < 22.5) || dgr >= 337.5) return 'N ';
    if (dgr >= 22.5 && dgr < 67.5) return 'NE ';
    if (dgr >= 67.5 && dgr < 112.5) return 'E ';
    if (dgr >= 157.5 && dgr < 202.5) return 'SE ';
    if (dgr >= 112.5 && dgr < 157.5) return 'S ';
    if ((dgr >= 202.5 && dgr < 247.5) || (dgr > -112.5 && dgr <= -65.7)) return 'SW ';
    if ((dgr >= 247.5 && dgr <= 292.5) || (dgr > -65.7 && dgr <= -22.5)) return 'W ';
    if ((dgr >= 292.5 && dgr < 337.5) || (dgr > -22.5 && dgr <= 0)) return 'NW ';
}
if (compass.position.centered) {
    compass.position.x = compass.position.x - compass.width / 2;
}

const getAllPoints = () => {
    let res: {dict: string, name: string, color: [number, number, number, number], heading: number}[] = []
    teamWaypoints.forEach((blip, id) => {
        const index = teamWaypointsColor.get(id)
        if(!index) return;
        const waypointPos = blip.getCoords()
        if(!waypointPos) return;
        const dict = id >= 1000 ? 'hunting' : 'golfputting'
        const name = id >= 1000 ? 'huntingwindarrow_32' : 'puttingmarker'
        res.push({heading: system.getHeadingBetweenCoords(waypointPos, player.position), dict, name, color: [BR_COMMANDS_COLOR[index][1], BR_COMMANDS_COLOR[index][2], BR_COMMANDS_COLOR[index][3], 255]})
    })
    const myBlip = system.getWaypointPosition()
    if(myBlip && myBlip.x !== 0 && myBlip.y !== 0) res.push({heading: system.getHeadingBetweenCoords(myBlip, player.position), dict: 'golfputting', name: 'puttingmarker', color: [174, 68, 230, 255]})
    return res;
}

mp.events.add('render', () => {
    if(!inBattleRoyale()) return;

    const pxDegree = compass.width / compass.fov;
    let playerHeadingDegrees = 0;
    if (compass.followGameplayCam) {
        const camRot = mp.cameras.new('gameplay').getRot(2);
        playerHeadingDegrees = 360.0 - ((camRot.z + 360.0) % 360.0);
    } else {
        playerHeadingDegrees = 360.0 - mp.players.local.getHeading();
    }
    let tickDegree = playerHeadingDegrees - compass.fov / 2;
    const tickDegreeRemainder = compass.ticksBetweenCardinals - (tickDegree % compass.ticksBetweenCardinals);
    let tickPosition = compass.position.x + tickDegreeRemainder * pxDegree;

    tickDegree += tickDegreeRemainder;
    mp.game.graphics.drawRect(compass.position.x + bg.x, compass.position.y, bg.width, bg.height, bg.color.r, bg.color.g, bg.color.b, bg.color.a);
    while (tickPosition < compass.position.x + compass.width) {

        let drawTextNumber = tickDegree;
        if(drawTextNumber >= 360) drawTextNumber-=360;
        if(drawTextNumber < 0) drawTextNumber+=360;

        if(tickDegree % 15 === 0){
            if ((tickDegree % 90.0) === 0) {
                // Draw cardinal
                if (compass.cardinal.tickShow) {
                    mp.game.graphics.drawRect(
                        tickPosition, compass.position.y,
                        compass.cardinal.tickSize.w, compass.cardinal.tickSize.h,
                        compass.cardinal.tickColour.r, compass.cardinal.tickColour.g, compass.cardinal.tickColour.b, compass.cardinal.tickColour.a,
                    );
                }
                mp.game.graphics.drawText(degreesToIntercardinalDirection(tickDegree), [tickPosition, compass.position.y + compass.cardinal.textOffset], {
                    font: 2,
                    color: compass.cardinal.textColour,
                    scale: compass.cardinal.textSize,
                    outline: true,
                });
            } else if ((tickDegree % 45.0) === 0 || compass.intercardinal.show) {
                // Draw intercardinal
                if (compass.intercardinal.tickShow) {
                    mp.game.graphics.drawRect(
                        tickPosition, compass.position.y,
                        compass.intercardinal.tickSize.w, compass.intercardinal.tickSize.h,
                        compass.intercardinal.tickColour.r, compass.intercardinal.tickColour.g, compass.intercardinal.tickColour.b, compass.intercardinal.tickColour.a,
                    );
                }

                if (compass.intercardinal.textShow) {

                    if(drawTextNumber % 15 === 0){
                        mp.game.graphics.drawText(drawTextNumber.toString(), [tickPosition, compass.position.y + compass.intercardinal.textOffset], {
                            font: 2,
                            color: compass.intercardinal.textColour,
                            scale: compass.intercardinal.textSize,
                            outline: true,
                        })
                    }

                }
            } else {
                mp.game.graphics.drawRect(tickPosition, compass.position.y, compass.tickSize.w, compass.tickSize.h, compass.tickColour.r, compass.tickColour.g, compass.tickColour.b, compass.tickColour.a);
            }
        }


        getAllPoints().map(item => {
            if(Math.floor(item.heading) === Math.floor(drawTextNumber)){
                if (!mp.game.graphics.hasStreamedTextureDictLoaded(item.dict)) {
                    mp.game.graphics.requestStreamedTextureDict(item.dict, true);
                }
                mp.game.graphics.drawSprite(item.dict, item.name, tickPosition, compass.position.y - compass.intercardinal.textOffset, 0.0075, 0.017, 0, item.color[0], item.color[1], item.color[2], item.color[3])
            }
        })




        // Advance to the next tick
        tickDegree += compass.ticksBetweenCardinals;
        tickPosition += pxDegree * compass.ticksBetweenCardinals;
    }

});


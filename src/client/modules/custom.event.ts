import { LangString, langStringDefault } from "./lang";
import {CustomEventBase} from "../../shared/custom.event";
import {user} from "./user";
import { system } from "./system";

type serverEventHandle = (...args: any[]) => void
mp.events.add("setKey", (key: number) => {
    CustomEvent.key = key
})
mp.events.add("alerts:load", () => {
    CustomEvent.triggerCef("setKey", CustomEvent.key)
})


export class CustomEvent extends CustomEventBase {
    static callServerResponse = 1
    static requestServerHandle = new Map<number,(value?:any)=>any>()
    static callServerResponseCEF = 1
    static requestServerHandleCEF = new Map<number,(value?:any)=>any>()
    static registerServerEvents: [string, serverEventHandle][] = []
    static registerSocketEvents: [string, serverEventHandle][] = []
    
    private static eventQueue: Array<{eventName: string, args: any[]}> = []
    private static isBrowserReady = false

    static key: number
    static encryptEventName(eventName: string): string {
        return eventName
            .split("")
            .map(s => (s.charCodeAt(0) ^ CustomEvent.key).toString(16))
            .join("g")
    }

    static triggerServer(eventName:string, ...args:any[]) {
        mp.events.callRemote("trigger:client", CustomEvent.encryptEventName(eventName), JSON.stringify(args))
    }
    static callServer(eventName:string, ...args:any[]):Promise<any> {
        const requestID = CustomEvent.callServerResponse++;
        return new Promise((resolve, reject) => {
            CustomEvent.requestServerHandle.set(requestID, resolve)
            mp.events.callRemote("call:client", requestID, CustomEvent.encryptEventName(eventName), JSON.stringify(args))
        })
    }
    static triggerCef(eventName: string, ...args: any[]){
        try {
            
            if (this.isBrowserReady) {
                this.triggerCefDirect(eventName, ...args);
            } else {
                
                this.eventQueue.push({eventName, args});
            }
        } catch (e) {
            mp.console.logError(`Error in triggerCef: ${e}`);
        }
    }
    static forceTriggerCef(eventName: string, ...args: any[]){
        try {
            const data = system.toBinary(JSON.stringify(args))
            let eventSent = false;
            mp.browsers.forEach(browser => {
                if (browser && mp.browsers.exists(browser)) {
                    try {
                        browser.execute(`customevent.triggerCef('${eventName}', '${data}');`)
                        eventSent = true;
                    } catch (e) {
                        // Игнорируем ошибки для отдельных браузеров
                    }
                }
            });
            
            if (!eventSent && mp.browsers.length > 0) {
                mp.console.logWarning(`Force trigger CEF event failed: ${eventName} - no valid browsers`);
            }
        } catch (e) {
            mp.console.logError(`Error in forceTriggerCef: ${e}`);
        }
    }
    static registerServer(eventName: string, handle: serverEventHandle){
        this.registerServerEvents.push([eventName, handle]);
    }
    static registerSocket(eventName: string, handle: serverEventHandle){
        this.registerSocketEvents.push([eventName, handle]);
    }
    
    static setBrowserReady(ready: boolean) {
        this.isBrowserReady = ready;
        if (ready) {
            this.flushEventQueue();
        }
    }
    
    private static flushEventQueue() {
        while (this.eventQueue.length > 0) {
            const event = this.eventQueue.shift();
            if (event) {
                this.triggerCefDirect(event.eventName, ...event.args);
            }
        }
    }
    
    private static triggerCefDirect(eventName: string, ...args: any[]) {
        try {
            const data = system.toBinary(JSON.stringify(args))
            mp.browsers.forEach(browser => {
                if (browser && mp.browsers.exists(browser)) {
                    // Отправляем события во все браузеры, включая браузер авторизации
                    try {
                        browser.execute(`customevent.triggerCef('${eventName}', '${data}');`)
                    } catch (e) {
                        // Игнорируем ошибки для отдельных браузеров
                    }
                }
            });
        } catch (e) {
            mp.console.logError(`Error in triggerCefDirect: ${e}`);
        }
    }
}
mp.events.add("socket:server", (event: string, ...data: any[]) => {
    CustomEvent.registerSocketEvents.filter(item => item[0] == event).map(item => {
        item[1](...data)
    })
})

// Добавляем обработчик для проверки готовности браузера
mp.events.add("browserCreated", (browser: BrowserMp) => {
    mp.console.logInfo(`Browser created: ${browser.url}`);
    
    // Проверяем, является ли это нашим основным браузером
    if (browser.url.includes("package/cef/index.html")) {
        mp.console.logInfo("Main browser created, waiting for gui:ready event");
        CustomEvent.setBrowserReady(false);
    }
});

mp.events.add("client:trigger:event", (eventname: string, argsstring: string) => triggerEvent(eventname, argsstring))

mp.events.add("toggleEventsLogging", () => {
    enableEventsLogging = !(!!enableEventsLogging);
});

let enableEventsLogging = mp.storage.data.enableEventsLoggin

const eventsCountMap = new Map<string, number>();
const triggerEvent = async (eventname: string, argsstring: string) => {

    if (!eventsCountMap.has(eventname)) {
        eventsCountMap.set(eventname, 0);
    }

    eventsCountMap.set(eventname, (eventsCountMap.get(eventname) + 1));

    const events = CustomEvent.registerServerEvents.filter(item => item[0] == eventname);


    if (enableEventsLogging) {
        mp.console.logInfo(LangString("custom.event.afbf9ee6e4ebbba10f10b0fa3e82cc99", eventname));
    }

    if (events.length == 0) return mp.console.logError(LangString("custom.event.a1b8cde1fbe87f4e7bcbe8e51cc8a5b4", eventname), true);
    events.map(q => {
        try {
            q[1](...(JSON.parse(argsstring)));
        } catch (error) {

            if (enableEventsLogging) {
                mp.console.logError(LangString("custom.event.608335956eb72dc40bfb6ab50f397025", eventname, error));
            }
        }
    });

    if (enableEventsLogging) {
        mp.console.logInfo(LangString("custom.event.a0e6331ef43a85e0edf053046aa60c11", eventname));
    }
}

let splitTrigger = new Map<string, string[]>();

mp.events.add("client:trigger:event:split", async (tid: number, index: number, last: boolean, eventname: string, argsstring: string) => {
    const events = CustomEvent.registerServerEvents.filter(item => item[0] == eventname);
    if (events.length == 0) return mp.console.logError(LangString("custom.event.ce22891e71595e47d2a0315687093552", eventname), true);
    if (!splitTrigger.has(`${tid}_${eventname}`)){
        splitTrigger.set(`${tid}_${eventname}`, []);
    }

    let d = splitTrigger.get(`${tid}_${eventname}`);
    d[index] = argsstring;
    if (last){
        triggerEvent(eventname, d.join(""));
    } else {
        splitTrigger.set(`${tid}_${eventname}`, d);
    }
})
mp.events.add("client:call:event", async (eventname: string, requestID: number, argsstring: string) => {
    try {
        let q = CustomEvent.registerServerEvents.find(item => item[0] == eventname);
        if (!q) mp.events.callRemote("client:call:event:result", requestID, null);
        let res = await q[1](...(JSON.parse(argsstring)));
        mp.events.callRemote("client:call:event:result", requestID, res)
    } catch (error) {
        mp.console.logError(error, true);
    }
})

mp.events.add("cef:trigger:event", (eventName: string, args:string) => {
    CustomEvent.triggerCef(eventName, ...JSON.parse(args))
})

mp.events.add("call:client:response", (requestID:number, res:any) => {
    let resolve = CustomEvent.requestServerHandle.get(requestID)
    if(!resolve) return;
    resolve(res);
});
mp.events.add("call:cef:response", (requestID:number, res:any) => {
    mp.browsers.forEach(browser => {
        if(browser.eventReady) browser.execute(`customevent.callServerResponseHandle(${requestID}, '${JSON.stringify(res)}');`)
    });
});

mp.events.add("call:server", (requestID:number, eventName: string, ...args:any[]) => mp.events.callRemote("call:cef", requestID, CustomEvent.encryptEventName(eventName), ...args))
mp.events.add("call:clientfromcef", async (requestID:number, eventName: string, ...args:any[]) => {
    const fnd = await CustomEvent.call(eventName, ...args)
    mp.browsers.forEach(browser => {
        if(browser.eventReady) browser.execute(`customevent.callClientResponseHandle(${requestID}, '${JSON.stringify(fnd)}');`)
    });
})

// Обработчик для вызова серверных событий из HTML меню авторизации
mp.events.add("ee8f3f8479b79", (eventName: string, secretCode: string, ...args: any[]) => {
    if (eventName === "callServer") {
        const requestID = args[0];
        const serverEventName = args[1];
        const eventArgs = JSON.parse(args[2] || "[]");
        
        // Вызываем серверное событие
        CustomEvent.callServer(serverEventName, ...eventArgs).then((response) => {
            // Отправляем ответ обратно в браузер
            mp.browsers.forEach(browser => {
                if (browser && mp.browsers.exists(browser)) {
                    try {
                        const responseData = JSON.stringify(response).replace(/'/g, "\\'");
                        browser.execute(`(function() { try { window.dispatchEvent(new CustomEvent('customevent:response:${requestID}', { detail: ${responseData} })); } catch(e) { console.error('Error dispatching response:', e); } })();`);
                    } catch (e) {
                        // Игнорируем ошибки
                    }
                }
            });
        }).catch((error) => {
            // Отправляем ошибку обратно в браузер
            mp.browsers.forEach(browser => {
                if (browser && mp.browsers.exists(browser)) {
                    try {
                        const errorMsg = (error.message || 'Unknown error').replace(/'/g, "\\'");
                        browser.execute(`(function() { try { window.dispatchEvent(new CustomEvent('customevent:response:${requestID}', { detail: { error: '${errorMsg}' } })); } catch(e) { console.error('Error dispatching error:', e); } })();`);
                    } catch (e) {
                        // Игнорируем ошибки
                    }
                }
            });
        });
        return;
    }
    
    // Обработка успешной авторизации
    if (eventName === "login:success") {
        const loginData = JSON.parse(args[0] || "{}");
        const { destroyLoginBrowser } = require("./login");
        destroyLoginBrowser();
        
        // Переходим к выбору персонажа через старое React меню
        // Сначала устанавливаем GUI, затем отправляем данные персонажей
        gui.setGui("reg");
        
        // Отправляем данные персонажей в React компонент Auth
        setTimeout(() => {
            CustomEvent.triggerCef("auth:login:success", loginData.personages || []);
        }, 100);
        return;
    }
    
    // Обработка закрытия меню авторизации
    if (eventName === "login:close" || eventName === "client.gameMenu.close") {
        const { destroyLoginBrowser } = require("./login");
        destroyLoginBrowser();
        return;
    }
    
});

mp.events.add("trigger:server", (name:string, args:string) => mp.events.callRemote("trigger:cef", CustomEvent.encryptEventName(name), args));

mp.events.add("testDebug", () => {
    let max = { event: "none", count: -1 };
    for (let key of [...eventsCountMap.keys()]) {
        if (eventsCountMap.get(key) > max.count) {
            max = { event: key, count: eventsCountMap.get(key) }
        }
    }

    user.notify(`event with max count: ${max.event}, (${max.count})`);

    user.notify("test")
})

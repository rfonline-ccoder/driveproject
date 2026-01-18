/* eslint-disable */
var client_secret_code = "";
const clientEvent = "ee8f3f8479b79"

const RAGE = {
    Server: (eventName, ...args) => {
        try {
            mp.trigger(clientEvent, 'customEvent.callServer', client_secret_code, eventName, ...args);
        }
        catch(e) { console.log(`callServer ${eventName} ${JSON.stringify(args)}`); }
    },
    Client: (eventName, ...args) => {
        try {
            mp.trigger(clientEvent, eventName, client_secret_code,  ...args);
        }
        catch(e) { console.log(`call ${eventName} ${JSON.stringify(args)}`); }
    },
    Command(command) {
        try {
            RAGE.Server("server.chat.command", command);
        }
        catch(e) { console.log(`command: ${command}`); }
    }
}

export default RAGE;

if (window.mp) {
    mp.events.add('CustomEvent:setCode', (code) => {
        if (client_secret_code != "") return;
        client_secret_code = code;
    }); 
}
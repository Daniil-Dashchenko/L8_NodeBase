const { error } = require('console');
const os = require('os');
const { platform } = require('process');


function getOsInfo() {
    return {
        platform: os.platform(),
        freeMemory: (os.freemem() / 1024 ** 3).toFixed(2),
        homeDir: os.homedir(),
        hostName: os.hostname(),
        network: os.networkInterfaces()
    };
}

function checkFreeMemory(){
    return os.freemem() / 1024 ** 3 > 4;
}

function secureOsInfo(){
    if(process.env.MODE !== 'admin'){
        throw new Error('Доступ запрещен');
    }

    return getOsInfo();
}

module.exports = {
    getOsInfo,
    checkFreeMemory,
    secureOsInfo
};
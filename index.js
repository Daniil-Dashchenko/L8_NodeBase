require('dotenv').config();


const {secureOsInfo, checkFreeMemory} = require('./OS');

console.log('=== ENV ===');
console.log(process.env.NAME);
console.log(process.env.SURNAME);
console.log(process.env.GROUP);
console.log(process.env.LIST_NUMBER);
console.log('MODE:', process.env.MODE);


try {
    if(checkFreeMemory()) {
        console.log('Свободной памяти > 4 GB');
    }
    else {
        console.log('Свободной памяти недостаточно');
    }

    console.log('OS INFO', secureOsInfo());
}
catch (e) {
    console.log("OS ACCES ERROR", e.message)
}
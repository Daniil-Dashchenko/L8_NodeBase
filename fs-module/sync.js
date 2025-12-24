const fs = require('fs');
const path = require('path');

const SERVICE = ['node_modules', '.git'];

function writeFileSync(p,data) {
    fs.writeFileSync(p,data);
}

function readFileSync(p) {
    return fs.readFileSync(p, 'utf-8');
}

function rewriteFileSync(p,data) {
    fs.writeFileSync(p,data);
}

function clearFileSync(p) {
    fs.writeFileSync(p, '');
}

function removeNoiseSync(p) {
    const data = readFileSync(p);
    rewriteFileSync(p, data.replace(/[0-9]/g, '').toLowerCase());
}

function copyFileSync(src, dest) {
    fs.copyFileSync(src,dest);
}

function createDirSync(p) {
    if(!fs.existsSync(p))
        fs.mkdirSync(p);
}

function removeDirSync(p) {
    fs.rmSync(p, {recursive: true, force: true});
}

function getAllPathsSync(dir, result = []) {
    for(const file of fs.readdirSync(dir)) {
        if(SERVICE.includes(file) || file.startsWith('.env')) continue;

        const full = path.join(dir, file);
        if(fs.statSync(full).isDirectory()) {
            getAllPathsSync(full, result);
        }
        else {
            result.push(full);
        }
    }

    return result;

}

function cleanProjectSync(dir) {
    for(const file of fs.readdirSync(dir)) {
        if(
            SERVICE.includes(file) ||
            file.startsWith('.env') ||
            ['package.json', 'package-lock.json'].includes(file)
        )
        continue;

        const full = path.join(dir,file);
        fs.rmSync(full, { recursive:true, force: true});
    }
}

module.exports = {
    writeFileSync,
    readFileSync,
    rewriteFileSync,
    clearFileSync,
    removeNoiseSync,
    copyFileSync,
    createDirSync,
    removeDirSync,
    getAllPathsSync,
    cleanProjectSync
};

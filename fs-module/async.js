const fs = require('fs/promises');
const path = require('path');

const SERVICE = ['node_modules', '.git'];

async function writeFileAsync(p,data) {
    await fs.writeFile(p,data);
}

async function readFileAsync(p) {
    return await fs.readFile(p, 'utf-8');
}

async function rewriteFileAsync(p, data) {
    await fs.writeFile(p,data);
}

async function clearFileAsync(p) {
    await fs.writeFile(p, '');
}

async function removeNoiseAsync(p) {
    const data = await readFileAsync(p);
    await rewriteFileAsync(p, data.replace(/[0-9]/g).toLowerCase());
}

async function copyFileAsync(src,dest) {
    await fs.copyFile(src,dest);
}

async function createDirAsync(p) {
    await fs.mkdir(p, { recursive:true});
}

async function removeDirAsync(p) {
    await fs.rm(p, {recursive:true, force: true});
}

async function getAllPathsAsync(dir, result = []) {
    const files = await fs.readdir(dir);
    for(const file of files) {
        if(SERVICE.includes(file) || file.startsWith('.env'))
            continue;
        
        const full = path.join(dir, file);
        const stat = await fs.stat(full);

        if(stat.isDirectory()) {
            await getAllPathsAsync(full, result);
        }
        else {
            result.push(full);
        }
    }

    return result;
}

async function cleanProjectAsync(dir) {
    const files = await fs.readdir(dir);
    for(const file of files) {
        if(
            SERVICE.includes(file) ||
            file.startsWith('.env') ||
            ['package.json', 'package-lock.json'].includes(file)
        )
        continue;

        await fs.rm(path.join(dir, file), {recursive: true, force: true});
    }
}

module.exports = {
    writeFileAsync,
    readFileAsync,
    rewriteFileAsync,
    clearFileAsync,
    removeNoiseAsync,
    copyFileAsync,
    createDirAsync,
    removeDirAsync,
    getAllPathsAsync,
    cleanProjectAsync
};
const loadUsers = require('./loaders/jsonPlaceholder');
const sort = require('./sorters/ignoreSpaces');
const fs = require('./fs-module');

(async () => {
    const res = await loadUsers();

    const names = sort(res.data.map(u => u.name));
    const emails = res.data.map(u => u.email);


    fs.createDirSync('users');
    fs.writeFileSync('users/names.txt', names.join('\n'));
    fs.writeFileSync('users/emails.txt', emails.join('\n'));
})();
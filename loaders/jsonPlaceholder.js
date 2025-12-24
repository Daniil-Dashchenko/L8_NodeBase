const https = require('https');

module.exports = function loadUsers() {
    return new Promise((resolve) => {
        const state = { data: [], isLoading:true, error: null};

        https.get('https://jsonplaceholder.typicode.com/users', res => {
            let body = '';
            res.on('data', c => body += c);
            res.on('end', () => {
                state.data = JSON.parse(body);
                state.isLoading = false;
                resolve(state);
            });
        }).on('error', err => {
            state.error = err;
            state.isLoading = false;
            resolve(state);
        });
    });
};
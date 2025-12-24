const bcrypt = require('bcrypt');

(async () => {
    const passwords = Array.from({ length: 13}, (_, i) => `pass_${i}`);


    await Promise.all(
        passwords.map(async p => {
            const start = Date.now();
            await bcrypt.hash(p,10);
            console.log(p, Date.now() - start, 'ms');
        })
    );
})();
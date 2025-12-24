module.exports = function (arr) {
    return [...arr].sort((a,b) => {
        a.replace(/\s+/g, '').localeCompare(b.replace(/\s+/g, ''))
    });
};
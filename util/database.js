const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('sql12842244', 'sql12842244', 'UfaJz7tv1W', {
    host: 'sql12.freesqldatabase.com',
    dialect: 'mysql'
});

(async () => {
    try {
        await sequelize.authenticate();
        console.log("Connection to the Database has been created");
    } catch (err) {
        console.log(err);
    }
})();


module.exports = sequelize;
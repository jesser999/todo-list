const { Sequelize, DataTypes } = require('sequelize');


const sequelize = new Sequelize("todo", "root", "root", {
    host: 'localhost',
    dialect: 'mysql',
  });
  sequelize.authenticate().then(() => {
   console.log('Connection has been established successfully.');
}).catch((error) => {
   console.error('Unable to connect to the database: ', error);
});
// sequelize.sync({force:true})

const db = {};


db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.Todo = require("./model/todo.model")(sequelize,DataTypes)
db.User = require("./model/user.model")(sequelize,DataTypes)


module.exports = db;
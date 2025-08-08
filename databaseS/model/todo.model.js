module.exports = (sequelize, DataTypes) => {
  const Todo = sequelize.define(
    "Todo",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      author: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      imageUrl: {
        type: DataTypes.STRING,
      },
      completed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false, 
        references: {
          model: 'users',  
          key: 'id',      
        },
      },
    },
    {
      tableName: "todos",  
      timestamps: true,
    }
  );

  Todo.associate = (models) => {
    Todo.belongsTo(models.User, { foreignKey: 'userId' });
  };

  return Todo;
};

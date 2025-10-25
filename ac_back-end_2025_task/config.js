const {Sequelize, DataTypes} = require("sequelize");

const db = new Sequelize("ac_back-end_2025", "root", "", {
    dialect: "sqlite",
    storage: "./db.sqlite"
})

const teacherModel = db.define("teacher", {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
    },
    firstName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    carBrand: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    netValue: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    observations: {
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
    freezeTableName: true,
});

const subjectModel = db.define("subject", {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    minAttendance: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    creditNumber: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    cheatingLevel: {
        type: DataTypes.ENUM(["Lejereala", "Si da si nu", "Lasa-te vere"]),
        allowNull: false,
    },
    examDate: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    isOptional: {
        type:  DataTypes.BOOLEAN,
        allowNull: false,
    }
}, {
    freezeTableName: true,
});

teacherModel.hasMany(subjectModel, {
    foreignKey: "teacherId",
});
subjectModel.belongsTo(teacherModel);

module.exports = {
    db,
    teacherModel,
    subjectModel,
}
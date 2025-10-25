const express = require("express");
const { resetDatabase, getElementById, createElement, deleteElement, updateElement, getAllElements } = require("@sorin9125/utils-ac");
const { db, teacherModel, subjectModel } = require("./config");
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send("Ar trebuie sa vedeti asta in browser ❤️🙌");
})

app.get("/ac", async (req, res) => {
    let profesor1 = {
        firstName: "Lataaaaaa",
        lastName: "Stanescu",
        phoneNumber: "0771723212",
        carBrand: "N-Audi",
        netValue: 1500,
        observations: "Prefer Lata nu Stanescu",
    }

    let materie1 = {
        name: "Microeeeeeconomie",
        minAttendance: 3,
        creditNumber: 6,
        cheatingLevel: "Lejereala",
        examDate: "2025-10-18",
        isOptional: false,
        // teacherId trebuie sa introduceti un profesor inainte in baza de date pentru a fi un id valid
    }
    // Aici veti rezolva cerintele
    // Functiile la care aveti acces sunt: 
    // resetDatabase()
    // getElementById() 
    // createElement() 
    // deleteElement() 
    // updateElement() 
    // getAllElements()

    await resetDatabase(db);
    await createElement(teacherModel, profesor2);
    materie1.teacherId = 2;
    
    await updateElement(subjectModel, materie1, 1);``

    
    let profesor2 = {
        firstName: "Marian",
        lastName: "Marinescu",
        phoneNumber: "0777777777",
        carBrand: "Golan",
        netValue: 1900,
        observations: "e op ig",
    }

    let materie2 = {
        name: "Bco",
        minAttendance: 0,
        creditNumber: 9,
        cheatingLevel: "lejereala",
        examDate: "2025-07-07",
        isOptional: false,

    }

    await createElement(teacherModel, profesor2);
    materie2.teacherId = 2;
    await createElement(subjectModel, materie2);

    let materie3 = {
        name: "eco",
        minAttendance: 1,
        creditNumber: 8,
        cheatingLevel: "Lasa-te vere",
        examDate: "2025-11-11",
        isOptional: false,
    }

    materie3.teacherId = 2;
    await createElement(subjectModel, materie3);

    let materie4 = {
        name: "nu mai stiu",
        minAttendance: 4,
        creditNumber: 5,
        cheatingLevel: "Si da si nu",
        examDate: "2026-01-01",
        isOptional: true,
    }

    materie4.teacherId = 1;
    await createElement(subjectModel, materie4);

    let materie5 = {
        name: "bti",
        minAttendance: 5,
        creditNumber: 4,
        cheatingLevel: "Si da si nu",
        examDate: "2026-02-09",
        isOptional: false,
    }

    materie5.teacherId = 2;
    await createElement(subjectModel, materie5);

    


    res.status(200).send("Ghe ghe");
})

//gitlab.com/sorinmariusioan1/ac_back-end_2025_task


app.listen(1234, () => {
    console.log('Aplicatia ruleaza pe: http://localhost:1234');
})

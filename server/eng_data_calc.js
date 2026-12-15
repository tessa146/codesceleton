'use strict';
import {readFileSync} from "fs";
import fs from "fs";

function loadJSON (fileName) {
    const ans = JSON.parse(readFileSync(new URL(`./data/${fileName}`, import.meta.url), "utf8"));
    console.log("file successfully loaded!");
    return ans;
}

//resultatet av funktionen kan formateras om mha AI och 
//bör då dubbelkollas med sameFile()
//var lite försiktig med vilken fil som ska skrivas i, all annan text i 
//filen försvinner och byts ut med den nya!
function writeJSON (file, data){

    let jsonObject = JSON.stringify(data);

    fs.writeFile(file, jsonObject, 'utf8', (err) => {
        if (err) {
            console.error('Error writing file:', err);
            return;
            }
    console.log('File written successfully!');
});
}

function sameFile(file_a, file_b){
    const a = JSON.parse(file_a);
    const b = JSON.parse(file_b);

    console.log(JSON.stringify(a) === JSON.stringify(b));
}

//alla kurser som ges inom civilingenjörsprogram
//varje element är ett objekt med attribut id och values
//där values innehåller all information som ges i all_courses
let allEngCourses = [];

//alla olika ämnesklassifikationer för kurser som ges inom 
//civilingenjörprogram, endast strängar
let allEngSubjects = [];


const allCourses = loadJSON("all_courses.json");

//programkoder för alla civilingenjörsprogram
const engProgramIds = ["TKT2Y", "TES2Y", "TIT2Y", "TEL2Y", 
    "TMB2Y", "TST2Y", "TTF2Y", "TMV2Y", "TIE2Y", "TTM2Y", "TMA2Y"];


//objekt med attribut för varje program
//varje program har attribut courses med alla kurser
let engPrograms = {TKT2Y: {}, TES2Y: {}, TIT2Y: {}, 
    TEL2Y: {}, TMB2Y: {}, TST2Y: {}, TTF2Y: {}, 
    TMV2Y: {}, TIE2Y: {}, TTM2Y: {}, TMA2Y: {}};


//fyller på allEngCourses
//loopa alla kurser 
for (let [courseId, value] of Object.entries(allCourses)){
    let in_eng = false;

    //loopa över alla program kursen är med i
    for (let in_program of value.in_programs){

        //loopa över alla civilingenjörsprogram
        for (let eng_program of engProgramIds){

            if (eng_program == in_program.program){

                let obj = {
                    id: courseId,
                    values: value
                };

                allEngCourses.push(obj);
                in_eng = true;
                break;
            }
        }

        if (in_eng == true){
            break;
        }
        
    }
}


//fyller på allEngSubjects
//loopa över alla ingenjörskurser
for (let course of allEngCourses){

    //loopa över alla ämnen
    for (let subject of course.values.classifications){
        if (! allEngSubjects.includes(subject)){

            allEngSubjects.push(subject);

        }
    }
}



//skapa array av alla kurser för varje program och 
// lägg till som attribut för respektive program
//loopa över alla ingenjörsprogram
for (let [programId, programData] of Object.entries(engPrograms)){
    
    //skapa nytt attribut
    programData.courses = [];

    //loopa över alla ingengörskurser
    for (let courseData of Object.values(allEngCourses)){

        //loopa över alla program kursen ges i
        for (let in_program of courseData.values.in_programs){

            if (in_program.program == programId){
                
                let obj = {
                    id: courseData.id,
                    values: courseData.values
                };

                programData.courses.push(obj);
                break;
            }
        }
    }
}

//writeJSON("engPrograms.json", engPrograms);



// för varje program
// id, beskrivning, länk till kurshemsida och studieplan, ämnesfördelning





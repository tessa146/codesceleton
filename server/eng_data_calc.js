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

    let jsonObject = JSON.stringify(data, null, 2);

    fs.writeFileSync(file, jsonObject, 'utf8', (err) => {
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
const subjects = loadJSON("eng_data/course_classification.json");
const sub_conversions = loadJSON("eng_data/subject_conversion.json");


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



//skapa array av alla obligatoriska kurser för varje program och 
// lägg till som attribut för respektive program
//loopa över alla ingenjörsprogram
for (let [programId, programData] of Object.entries(engPrograms)){
    
    //skapa nytt attribut
    programData.courses = [];

    //loopa över alla ingengörskurser
    for (let courseData of Object.values(allEngCourses)){

        //loopa över alla program kursen ges i
        for (let in_program of courseData.values.in_programs){

            if (in_program.program == programId && in_program.mandatory == true){
                
                let obj = {
                    id: courseData.id,
                    credits: courseData.values.credits,
                    classifications: courseData.values.classifications,
                    semester_period: in_program["semester-period"]
                };

                programData.courses.push(obj);
                break;
            }
        }
    }
}

//lägger till procentsats för varje ämnesområde i programmet
//finns i attribut classifications, namnet är nyckel och mängden är värdet
//loopa över alla ingenjörsprogram
for (let program of Object.values(engPrograms)){
    
    let mandatory_credits = 0;

    //skapar nytt attribut för alla ämnen
    program.classifications = {};

    //beräkna antal obligatoriska hp för programmet 
    for (let course of program.courses){
        mandatory_credits += course.credits;
    }

    for (let course of program.courses){
        let no_class = course.classifications.length; //antal klassifikationer
        let credits = course.credits;

        //loopa över alla klassifikationer
        for (let classification of course.classifications){
            let subject = subjects[classification]; //ändrar namnet

            //relativ storlek av kursen, avrundar till 2 decimaler
            let rel_credits = Math.round(100*(credits/no_class)/mandatory_credits)/100;

                if(subject in program.classifications){
                    program.classifications[subject] += rel_credits;
                }

                else{
                    program.classifications[subject] = rel_credits;
                }
            //ngt av ett problem att vissa ämnen totalt är < 1%, 
            // kanske kan anpassas i grafiken
        }
    }
}


for (let program of Object.values(engPrograms)){

    program.quiz_classifications = {};

    //loopa över alla ämnen och relativ storlek
    for (let [subject, amount] of Object.entries(program.classifications)){

        //översätter till gymnasieämne
        let newName = sub_conversions[subject];
        
        //om attributen redan finns, öka mängden
        if(newName in program.quiz_classifications){
            program.quiz_classifications[newName] += amount;
        }

        else{
            program.quiz_classifications[newName] = amount;
        }
    }
}


//writeJSON("engPrograms.json", engPrograms);







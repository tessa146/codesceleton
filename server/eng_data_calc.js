'use strict';
import {readFileSync} from "fs";
import fs from "fs";


function loadJSON (fileName) {
    const ans = JSON.parse(readFileSync(new URL(`./data/${fileName}`, import.meta.url), "utf8"));
    console.log("file successfully loaded!");
    return ans;
}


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

let programData = loadJSON("eng_data/eng_program_data.json");
const subjectConversion = loadJSON("eng_data/course_classification.json");
let quizSubjectConversion = loadJSON("eng_data/subject_conversion.json")
let courseLabels_en = loadJSON("course_names_en.json");
let courseLabels_sv = loadJSON("course_names_sv.json");

//här kan vi ändra i eng_program_data, 
// en ny fil kan skapas med writeJSON och kan sedan byta ut eng_program_data

let newCourses = [];

for (let program of Object.values(programData)){

    let newCourses = []

    for (let course of Object.values(program.courses)){
        
        for (let termin of course.semester_period){
            if(termin.semester < 7){
                newCourses.push(course);
                break;
            }
        }

    }

    program.courses = newCourses;

    console.log(program.nickname);
    console.log(program.courses.length);
    console.log(newCourses.length);
    
}

//lägger till procentsats för varje ämnesområde i programmet
//finns i attribut classifications, namnet är nyckel och mängden är värdet
//loopa över alla ingenjörsprogram
for (let program of Object.values(programData)){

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
            let subject = subjectConversion[classification]; //ändrar namnet

            //relativ storlek av kursen
            let rel_credits = (credits/no_class)/mandatory_credits;

                if(subject in program.classifications){
                    program.classifications[subject] += rel_credits;
                }

                else{
                    program.classifications[subject] = rel_credits;
                }
        }
    }

    for (let [subject, amount] of Object.entries(program.classifications)){
        amount = Math.round(amount*100)/100;
        program.classifications[subject] = amount;
    }
}


for (let program of Object.values(programData)){

    program.quiz_classifications = {};

    //loopa över alla ämnen och relativ storlek
    for (let [subject, amount] of Object.entries(program.classifications)){

        //översätter till gymnasieämne
        let newName = quizSubjectConversion[subject];
        
        //om attributen redan finns, öka mängden
        if(newName in program.quiz_classifications){
            program.quiz_classifications[newName] += amount;
        }

        else{
            program.quiz_classifications[newName] = amount;
        }
    }
}

//subject_courses: {
// ämne1: [alla kurser som objekt]
//  ämne2: [alla kurser som objekt]
//.....}

for (let [programId, data] of Object.entries(programData)){
    //skapar ny attribut
    data.subject_courses= {};

    for (let subject of Object.keys(data.classifications)){
        data.subject_courses[subject] = [];
    }

    for (let course of Object.values(data.courses)){
        
        for (let classification of course.classifications){
            let subject = subjectConversion[classification];
            let obj = {id: course.id, credits: course.credits}

            //vissa ämnen är 0% => visas inte i graf, så de räknas inte med
            if(data.subject_courses[subject]){
                data.subject_courses[subject].push(obj);
            }
            
        }
    }

}

writeJSON("engPrograms.json", programData);







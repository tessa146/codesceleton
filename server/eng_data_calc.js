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
const coursesEn = loadJSON("course_names_en.json");
const coursesSv = loadJSON("course_names_sv.json");
const engCourses = loadJSON("all_eng_courses.json")

//här kan vi ändra i eng_program_data, 
// en ny fil kan skapas med writeJSON och kan sedan byta ut eng_program_data

let engCourseIds = []

for (let course of Object.values(engCourses)){
    engCourseIds.push(course.id);
}


let engCoursesEn = {};
let engCoursesSv = {};

for (let [courseId, name] of Object.entries(coursesEn)){
   
    if (engCourseIds.includes(courseId)){
        engCoursesEn[courseId] = name[0];
        engCoursesSv[courseId] = coursesSv[courseId][0];
    }

}

writeJSON("eng_course_names_sv.json", engCoursesSv);
writeJSON("eng_course_names_en.json", engCoursesEn);






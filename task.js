// task.js


import {

collection,

addDoc,

getDocs

}

from

"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";



import {

auth,

db

}

from "./firebase.js";





// Add Task

async function addTask(){


let user = auth.currentUser;



await addDoc(

collection(

db,

"users",

user.uid,

"tasks"

),


{

title:"Learn Firebase",

completed:false

}


);


}





// Load Tasks

async function loadTasks(){


let user = auth.currentUser;



let result = await getDocs(


collection(

db,

"users",

user.uid,

"tasks"

)


);



result.forEach(doc=>{


console.log(doc.data());


});


}
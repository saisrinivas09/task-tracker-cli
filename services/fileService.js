const fs = require('fs');
const path = require('path');

const taskFile = path.join(__dirname, "../data/tasks.json");

function initialize(){
    if(!fs.existsSync(taskFile)){
        fs.writeFileSync(taskFile,JSON.stringify([]));
    }
}

function loadTasks(){
    initialize();
    const data = fs.readFileSync(taskFile);
    return JSON.parse(data);
}

function saveTask(task){
    fs.writeFileSync(taskFile,JSON.stringify(task));
    
}
module.exports ={
    loadTasks, saveTask
};

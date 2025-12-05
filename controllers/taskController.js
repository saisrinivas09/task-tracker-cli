const { loadTasks, saveTask} = require ('../services/fileService');

function listTasks(){
    const tasks = loadTasks();
    if(tasks.length===0){
        console.log("No tasks found.");
        return;
    } 
    tasks.forEach(task =>{
        console.log(`ID: ${task.id}`);
        console.log(`Description: ${task.description}`);
        console.log(`Status: ${task.status}`);
        console.log(`Created At: ${task.createdAt}`);
        console.log(`Updated At: ${task.updatedAt}`);
        console.log("-----------------------------");
    });
}
function addTask(des){
    if (!des) {
        console.log("❌ Description is required.");
        return;
    }
    const tasks = loadTasks();
    const newtask ={
        id: tasks.length+1,
        description:des,
        status : 'todo',
        createdAt: Date.now().toString(),
        updatedAt: Date.now().toString()
    };
    tasks.push(newtask);
    saveTask(tasks);
    console.log("✅ Task added successfully.");

}
function deleteTask(id){
    const tasks = loadTasks();
    const newTasks = tasks.filter(task =>task.id !== id);
    if(tasks.length === newTasks){
        console.log("❌ Task not found.");
        return;
    }
    saveTask(newTasks);
    console.log("✅ Task deleted successfully.");


}
function updateTask(id, des, status){
    if(!des || !status ||!id){
        console.log("❌ ID, Description and Status are required.");
        return;
    }
    const tasks = loadTasks();
    const index = tasks.findIndex(task => task.id == id);
    if( index === -1){
        console.log("❌ Task not found.");
        return ;
    }
    tasks[index].description = des;
    tasks[index].status = status;
    tasks[index].updatedAt = Date.now().toString();
    saveTask(tasks);
    console.log("✅ Task updated successfully.");
}
function filterTask(status){
    const tasks = loadTasks();
    const filteredTasks = tasks.filter(task => task.status === status);
    filteredTasks.forEach(task =>{
        console.log(`ID: ${task.id}`);
        console.log(`Description: ${task.description}`);
        console.log(`Status: ${task.status}`);
        console.log(`Created At: ${task.createdAt}`);
        console.log(`Updated At: ${task.updatedAt}`);
        console.log("-----------------------------");
    })
}

module.exports ={
    listTasks, addTask, updateTask, deleteTask , filterTask
};

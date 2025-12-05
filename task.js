const { addTask, listTasks, updateTask, deleteTask, filterTask} = require ('./controllers/taskController');
const args = process.argv.slice(2);
const command = args[0];
const des = args[1];

switch(command){
    case'list':
        listTasks();
        break;
    case 'add':
        addTask(des);
        break;
    case 'update':
        const upd_id = args[1];
        const des = args[2];
        const status= args[3];
        updateTask(upd_id, des, status);
        break;
    case 'delete':
        const D_id = args[1];
        deleteTask(D_id);
        break;
    case 'filter':
        const filter = args[1];
        filterTask(filter);
        break;
    default:
        console.log("❌ Unknown command. Use 'list' or 'add <description>'.");
}
interface Task {
    readonly id: number;
    title: string;
    status: 'pending' | 'in-progress' | 'completed';
    description?: string;
}
function completeTask(objeto: Task) {
    let newObject = {...objeto, status: 'completed'}
    return newObject;
}

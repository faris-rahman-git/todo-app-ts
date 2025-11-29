import React, { useState } from "react";
import Addtask from "./Addtask";
import Listtask from "./Listtask";

const Todoapp = () => {
  const [tasks, setTasks] = useState([
    { title: "HTML" },
    { title: "CSS" },
    { title: "JS" },
    { title: "NODE" },
  ]);

  const addTask = (task) => {
    let flag = false;
    for (let item in tasks) {
      if (tasks[item].title.toLowerCase() == task.toLowerCase()) {
        flag = true;
        break;
      }
    }
    if (!flag) {
      const varable = [...tasks, { title: task }];
      setTasks(varable);
    }
  };

  const removeTask = (index) =>{
    const newTasks = [...tasks]
    newTasks.splice(index , 1)
    setTasks(newTasks)
  }

  return (
    <div>
      <h1 className="text-dark pb-2">TODO APP</h1>
      <Addtask addTask={addTask} />
      <Listtask tasks={tasks} removeTask = {removeTask}/>
    </div>
  );
};

export default Todoapp;

import React, { useState } from "react";
import styles from "../Card/Card.module.scss";
import Input from "../Input";
import Button from "../Button";
import BoxItem from "../BoxItem";

const Card = () => {
  const [taskList, setTaskList] = useState([]);
  // console.log(taskList);
  const [value, setValue] = useState("");

  const addTask = () => {
    if (!value.trim()) {
      alert("please enter your task...");
      return;
    }

    const isExist = taskList.some(
      (item) => item.task.toLowerCase() === value.trim().toLowerCase(),
    );

    if (isExist) {
      alert("This task already exists!");
      return;
    }

    const newItem = {
      id: taskList.length > 0 ? taskList[taskList.length - 1].id + 1 : 0,
      task: value.trim(),
      status: "notDone",
    };

    setTaskList([...taskList, newItem]);
    setValue("");
  };

  const donetask = (id) => {
    setTaskList(
      taskList.map((item) => {
        {
          return item.id === id ? { ...item, status: "done!" } : item;
        }
      }),
    );
  };

  const removeTask = (id) => {
    setTaskList(taskList.filter((item) => item.id !== id));
  };

  return (
    <div className={styles.Card}>
      <h1>To Do List</h1>
      <div className={styles.inputContain}>
        <Input value={value} setValue={setValue} addTask={addTask} />
        <Button textBtn={"Add"} className={styles.addBtn} onClick={()=>addTask()} />
      </div>

      <BoxItem
        taskList={taskList}
        doneTask={donetask}
        removeTask={removeTask}
      />
      <p className={styles.version}>version 1.0.0</p>
    </div>
  );
};

export default Card;

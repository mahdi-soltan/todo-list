import React from "react";
import styles from "../BoxItem/BoxItem.module.scss";
import TaskItem from "../TaskItem";

const BoxItem = ({ taskList, doneTask, removeTask }) => {
  return (
    <div className={styles.Box}>
      {taskList.map((item) => {
        return (
          <TaskItem
            key={item.id}
            item={item}
            doneTask={doneTask}
            removeTask={removeTask}
          />
        );
      })}
    </div>
  );
};

export default BoxItem;

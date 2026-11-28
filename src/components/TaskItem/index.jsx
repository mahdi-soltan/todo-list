
import Button from "../Button";
import styles from "../TaskItem/TaskItem.module.scss";

const TaskItem = ({ item, doneTask, removeTask }) => {
  const isDone = item.status === "done!";

  return (
    <div
      className={`${styles.container} ${isDone ? styles.completed : ""}`}
    >
      <p className={styles.task}>{item.task}</p>

      <div className={styles.btnBox}>
        <Button
          textBtn={"Done!"}
          className={isDone ? styles.donebtn : styles.befordoneBtn}
          onClick={() => doneTask(item.id)}
        />

        <Button
          textBtn={"Remove"}
          className={styles.removeBtn}
          onClick={() => removeTask(item.id)}
        />
      </div>
    </div>
  );
};

export default TaskItem;

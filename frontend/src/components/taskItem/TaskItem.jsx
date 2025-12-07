import styles from "./taskItem.module.css";
import "../../styles/ui.css";

export default function TaskItem({ task, onToggle }) {
  return (
    <div
      className={`${styles.container} ${
        task.done ? styles.container_done : ""
      } glass-card`}
    >
      <div className={styles.task_item_left}>
        <input
          type="checkbox"
          className={styles.check_box}
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <div
          className={`${styles.descriptions_task} ${
            task.done ? styles.done : ""
          }`}
        >
          {task.descriptions}
        </div>
      </div>
    </div>
  );
}

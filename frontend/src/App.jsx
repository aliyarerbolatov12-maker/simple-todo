// App.jsx
import { useState } from "react";
import styles from "./app.module.css";
import "./styles/ui.css";
import TaskItem from "./components/taskItem/TaskItem";

function App() {
  const [tasks, setTasks] = useState([]);

  const [inputTask, setInputTask] = useState("");

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const addTask = () => {
    if (!inputTask.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        descriptions: inputTask.trim(),
        done: false,
      },
    ]);

    setInputTask("");
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div className={`${styles.container} ${styles.app}`}>
      <div className={styles.create_task}>
        <input
          type="text"
          id="new-task"
          name="new-task"
          value={inputTask}
          className={`${styles.create_task_input} glass-card`}
          placeholder="Task description"
          onChange={(e) => setInputTask(e.target.value)}
        />
        <button className={styles.create_task_btn} onClick={addTask}>
          +
        </button>
      </div>

      <div className={styles.task_list}>
        {tasks.map((element) => (
          <div className={styles.task_container} key={element.id}>
            <TaskItem task={element} onToggle={toggleTask} />
            <button
              className={styles.task_delete_btn}
              onClick={() => deleteTask(element.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createTask = async () => {
    try {
      await api.post("/tasks/create", {
        title,
        description,
        project: "6a33cd3453a3716c2bcd9e4c"
      });

      setTitle("");
      setDescription("");

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/tasks/status/${id}`, {
        status
      });

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const todoTasks = tasks.filter(
    (task) => task.status === "Todo"
  );

  const progressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  );

  const doneTasks = tasks.filter(
    (task) => task.status === "Done"
  );

  const totalTasks = tasks.length;

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1 style={{ textAlign: "center" }}>
          Project Management Dashboard
        </h1>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            margin: "20px 0"
          }}
        >
          <h3>Total: {totalTasks}</h3>
          <h3>Todo: {todoTasks.length}</h3>
          <h3>In Progress: {progressTasks.length}</h3>
          <h3>Done: {doneTasks.length}</h3>
        </div>

        <hr />

        <h2>Create Task</h2>

        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br />
        <br />

        <button onClick={createTask}>
          Create Task
        </button>

        <hr />

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px"
          }}
        >
          {/* Todo */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#fef3c7",
              padding: "15px",
              borderRadius: "10px"
            }}
          >
            <h2>Todo</h2>

            {todoTasks.map((task) => (
              <div
                key={task._id}
                style={{
                  backgroundColor: "white",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "10px"
                }}
              >
                <h3>{task.title}</h3>
                <p>{task.description}</p>

                <button
                  onClick={() =>
                    updateStatus(task._id, "In Progress")
                  }
                >
                  Move to In Progress
                </button>

                <br />
                <br />

                <button
                  onClick={() =>
                    deleteTask(task._id)
                  }
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          {/* In Progress */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#dbeafe",
              padding: "15px",
              borderRadius: "10px"
            }}
          >
            <h2>In Progress</h2>

            {progressTasks.map((task) => (
              <div
                key={task._id}
                style={{
                  backgroundColor: "white",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "10px"
                }}
              >
                <h3>{task.title}</h3>
                <p>{task.description}</p>

                <button
                  onClick={() =>
                    updateStatus(task._id, "Done")
                  }
                >
                  Move to Done
                </button>

                <br />
                <br />

                <button
                  onClick={() =>
                    updateStatus(task._id, "Todo")
                  }
                >
                  Move Back
                </button>
              </div>
            ))}
          </div>

          {/* Done */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#dcfce7",
              padding: "15px",
              borderRadius: "10px"
            }}
          >
            <h2>Done</h2>

            {doneTasks.map((task) => (
              <div
                key={task._id}
                style={{
                  backgroundColor: "white",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "10px"
                }}
              >
                <h3>{task.title}</h3>
                <p>{task.description}</p>

                <button
                  onClick={() =>
                    updateStatus(
                      task._id,
                      "In Progress"
                    )
                  }
                >
                  Move Back
                </button>

                <br />
                <br />

                <button
                  onClick={() =>
                    deleteTask(task._id)
                  }
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
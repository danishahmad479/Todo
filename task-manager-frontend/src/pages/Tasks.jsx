import React, { useEffect, useState } from "react";
import Sidebar from "./../components/sidebar";
import axiosInstance from "../api/axios";
import "./../../src/style.css";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(""); // add | update | delete
  const [selectedTask, setSelectedTask] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axiosInstance.get("/task/");
        setTasks(response.data);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };
    fetchTasks();
  }, []);

  // Open modal
  const openModal = (type, task = null) => {
    setModalType(type);
    setSelectedTask(task);
    if (type === "update") setNewTitle(task.title);
    if (type === "add") setNewTitle("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedTask(null);
    setNewTitle("");
  };

  // ADD TASK
  const handleAdd = async () => {
    try {
      const response = await axiosInstance.post("/task/", {
        title: newTitle,
      });

      setTasks((prev) => [...prev, response.data]);
      closeModal();
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  // UPDATE TASK
  const handleUpdate = async () => {
    try {
      await axiosInstance.put("/task/", {
        id: selectedTask.id,
        title: newTitle,
      });

      setTasks((prev) =>
        prev.map((task) =>
          task.id === selectedTask.id ? { ...task, title: newTitle } : task
        )
      );
      closeModal();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  // DELETE TASK
  const handleDelete = async () => {
    try {
      await axiosInstance.delete("/task/", {
        data: { id: selectedTask.id },
      });

      setTasks((prev) => prev.filter((task) => task.id !== selectedTask.id));
      closeModal();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  // TOGGLE COMPLETED
  const handleToggle = async (taskId, newStatus) => {
    try {
      await axiosInstance.put("/task/", { id: taskId, completed: newStatus });

      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId ? { ...task, completed: newStatus } : task
        )
      );
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  return (
    <div className="app-container">
      <Sidebar />

      <div className="main-content">

        {/* HEADER */}
        <div className="tasks-header">
          <h1>Tasks</h1>

          <button
            className="btn btn-primary"
            onClick={() => openModal("add")}
          >
            + Add Task
          </button>
        </div>

        {/* TABLE */}
        <table className="tasks-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.length > 0 ? (
              tasks.map((task,index) => (
                <tr key={task.id}>
                  <td>{index +1 }</td>
                  <td>{task.title}</td>

                  <td>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggle(task.id, !task.completed)}
                    />
                  </td>

                  <td>
                    <button onClick={() => openModal("update", task)}>
                      Update
                    </button>

                    <button
                      style={{ marginLeft: "10px", color: "red" }}
                      onClick={() => openModal("delete", task)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No tasks found.</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* MODAL */}
        {modalOpen && (
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog">
              <div className="modal-content">

                <div className="modal-header">
                  <h5 className="modal-title">
                    {modalType === "add" && "Add Task"}
                    {modalType === "update" && "Update Task"}
                    {modalType === "delete" && "Confirm Delete"}
                  </h5>

                  <button className="close" onClick={closeModal}>
                    <span>&times;</span>
                  </button>
                </div>

                <div className="modal-body">
                  {(modalType === "add" || modalType === "update") && (
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="form-control"
                      placeholder="Enter task title"
                    />
                  )}

                  {modalType === "delete" && (
                    <p>
                      Are you sure you want to delete{" "}
                      <strong>{selectedTask?.title}</strong>?
                    </p>
                  )}
                </div>

                <div className="modal-footer">

                  {modalType === "add" && (
                    <button className="btn btn-primary" onClick={handleAdd}>
                      Add Task
                    </button>
                  )}

                  {modalType === "update" && (
                    <button className="btn btn-primary" onClick={handleUpdate}>
                      Save Changes
                    </button>
                  )}

                  {modalType === "delete" && (
                    <button className="btn btn-danger" onClick={handleDelete}>
                      Delete
                    </button>
                  )}

                  <button className="btn btn-secondary" onClick={closeModal}>
                    Close
                  </button>

                </div>
              </div>
            </div>
          </div>
        )}

        {/* OVERLAY */}
        {modalOpen && (
          <div className="modal-backdrop fade show" onClick={closeModal}></div>
        )}

      </div>
    </div>
  );
};

export default Tasks;

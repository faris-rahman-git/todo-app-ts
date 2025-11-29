import React from "react";

const Listtask = ({ tasks, removeTask }) => {
  return (
    <div className="border p-2">
      {tasks.map((task, index) => {
        return (
          <div className="mb-2 d-flex" key={task.title}>
            <input
              type="text"
              className="form-control"
              value={task.title}
              disabled
            />
            <button
              type="button"
              onClick={() => removeTask(index)}
              className="btn btn-danger ms-2"
            >
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Listtask;

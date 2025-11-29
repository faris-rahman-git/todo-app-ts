import React, { useState } from "react";

const Addtask = ({ addTask }) => {
  const [value, setValue] = useState("");

  const addValue = () => {
    addTask(value);
    setValue("")
  };

  return (
    <div>
      <form>
        <div className="mb-3 d-flex border p-2 ">
          <input
            type="text"
            className="form-control"
            placeholder="Add New Task"
            onChange={(e) => setValue(e.target.value)}
            value={value}
          />
          <button
            type="button"
            onClick={value ? addValue : null}
            className="btn btn-primary ms-2"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default Addtask;

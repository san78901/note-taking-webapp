import React from "react";
import { InputTodo } from "../App";

interface TodoProp {
  todos: InputTodo[];
  setTodos: React.Dispatch<React.SetStateAction<InputTodo[]>>;
  value: React.Dispatch<React.SetStateAction<string>>;
  update: React.Dispatch<React.SetStateAction<{ update: boolean; id: string }>>;
}

function Todos({ todos, setTodos, value, update }: TodoProp) {
  const handleCompeleted = (id: string) => {
    const newTodo = todos.map((item) => {
      if (item.id == id) {
        return { ...item, isCompeleted: !item.isCompeleted };
      } else {
        return item;
      }
    });

    setTodos(newTodo);
  };

  const handleUpdate = (id: string) => {
    todos.map((item) => {
      if (item.id === id) {
        value(item.text);
        update({
          id: item.id,
          update: true,
        });
      }
    });
  };

  const handleDelete = (id: string) => {
    const newTodo = todos.filter((item) => item.id !== id);
    setTodos(newTodo);
  };

  return (
    <ul>
      {todos.map((item) => (
        <li
          className=" p-3 bg-white m-4 rounded-md flex items-center justify-between"
          key={item.id}
        >
          <p className="text-blue-500">{item.text}</p>
          <div>
            <button
              onClick={() => handleCompeleted(item.id)}
              className={`text-white px-4 py-2 rounded-md ml-6 ${item.isCompeleted ? "bg-green-500" : "bg-red-500"} hover:opacity-70`}
            >
              {item.isCompeleted ? "Compeleted" : "Not Compeleted"}
            </button>
            <button
              className="text-white px-4 py-2 bg-red-600 ml-4 rounded-md hover:opacity-70"
              onClick={() => handleUpdate(item.id)}
            >
              Update
            </button>
            <button
              className="text-white px-4 py-2 bg-red-600 ml-4 rounded-md hover:opacity-70"
              onClick={() => handleDelete(item.id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default Todos;

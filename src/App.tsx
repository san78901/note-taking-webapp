import React, { useState } from "react";
import Todos from "./Components/Todos";

export interface InputTodo {
  id: string;
  text: string;
  isCompeleted: boolean;
}

function App() {
  const [todos, setTodos] = useState<InputTodo[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [Update, setUpdate] = useState({ update: false, id: "" });

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const value = e.target as HTMLButtonElement;
    if (value.innerText === "Update") {
      todos.map((item) => {
        if (item.id == Update.id) {
          item.text = inputValue;
          setUpdate({
            update: false,
            id: "",
          });
          setInputValue("");
        }
      });
    } else {
      const min = new Date().getMinutes();
      const sec = new Date().getMilliseconds();
      const combine = `${min}/${sec}`;
      const newTodo = [
        ...todos,
        {
          id: `${combine}/${todos.length++}`,
          text: inputValue,
          isCompeleted: false,
        },
      ];

      setTodos(newTodo);
      setInputValue("");
    }
  };

  return (
    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-screen">
      <h3 className="text-center text-2xl font-semibold text-white pt-10">
        Todo App
      </h3>

      <div className="flex justify-center mt-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="tex-xl text-blue-500 p-2 outline-none border-none rounded-md font-medium mr-2"
        />
        <button
          className="ml-4 outline-none transition delay-300 duration-300 ease-in bg-white text-cyan-500 px-4 py-2 font-medium rounded-md hover:border-2  hover:text-white hover:border-white hover:bg-transparent"
          onClick={handleClick}
        >
          {Update.update ? "Update" : "Add"}
        </button>
      </div>
      <div className="flex items-center justify-center p-4 flex-col">
        <Todos
          todos={todos}
          setTodos={setTodos}
          value={setInputValue}
          update={setUpdate}
        />
      </div>
    </div>
  );
}

export default App;

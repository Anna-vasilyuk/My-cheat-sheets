import { useRef, useState } from "react";
import Form from "./components/Form";
import List from "./components/List";
import Header from "./components/Header";

function App() {
  const [todos, setTodos] = useState(() => {
    const jsonTodo = localStorage.getItem("todos");
    return jsonTodo ? JSON.parse(jsonTodo) : [];
  });

  const formEl = useRef(null);

  const addItem = (event) => {
    event.preventDefault();

    const { value } = event.target.todo;
    const newTodos = [...todos, value];

    setTodos(newTodos);
    localStorage.setItem("todos", JSON.stringify(newTodos));
    formEl.current.reset();
  };

  return (
    <>
      <Header title='Todo' />
      <main className='container'>
        <Form addItem={addItem} formEl={formEl} />
        <List todos={todos} />
      </main>
    </>
  );
}

export default App;

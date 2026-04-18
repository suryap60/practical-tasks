import './App.css';

import { useEffect, useState } from 'react';

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [isSelected,setIsSelected] = useState('all');
  const [editId, setEditId] = useState(null);

  useEffect(()=>{
    const stored = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(stored)
  },[todos])

  // const addTodo = () => {
  //   if (task.trim() === "") return;

  //   const newTodo = {
  //     id: Date.now(),
  //     text: task,
  //     completed: false
  //   };
  //   const updatedTodo = [...todos, newTodo]
  //   setTodos(updatedTodo);
  //   localStorage.setItem("todos", JSON.stringify(updatedTodo));
  //   setTask("");
  // };

  const handleSubmit = () => {
  if (task.trim() === "") return;

  if (editId !== null) {
    // UPDATE
    const updatedTodos = todos.map((todo) =>
      todo.id === editId
        ? { ...todo, text: task }
        : todo
    );

    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setEditId(null);
  } else {
    // ADD
    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false
    };

    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  setTask("");
};

  const deleteTodo = (id) => {
    const updatedTodo = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodo);
    localStorage.setItem("todos", JSON.stringify(updatedTodo));
  };

 const handleEdit = (todo) => {
  setTask(todo.text);   // fill input
  setEditId(todo.id);   // store id
};

  const toggleComplete = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    );
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  
  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.text.toLowerCase().includes(search.toLowerCase())  
    const matchesStatus = 
        isSelected === 'all' ? true 
                    : isSelected === 'completed' ? todo.completed
                    : !todo.completed

    return matchesSearch  && matchesStatus 
});


  return (
    <>
      <h1>Todos</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder={editId !== null  ? "Edit Task" : "Add Task"}
      />
      <button onClick={handleSubmit}>
        {editId !== null ? "Update" : "Add"}
      </button>

      <br />

      <div className= 'flex'>
    <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search"
      />
    <select value ={isSelected} onChange={(e) => setIsSelected(e.target.value)}>
        <option value='all'>All</option>
        <option value='completed'>Completed	</option>
        <option value='pending'>Pending</option>
    </select>

    </div>

      <ul>
        {filteredTodos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
            />

            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none"
              }}
            >
              {todo.text}
            </span>
        <button onClick={() => handleEdit(todo)}>Edit</button>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}



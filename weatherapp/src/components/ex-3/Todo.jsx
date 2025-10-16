import React, { use, Suspense } from "react";
let fetchPromise;

const fetchTodo = async () => {
  if (!fetchPromise) {
     fetchPromise = await fetch(
      "https://jsonplaceholder.typicode.com/todos"
    ).then((res) => 
     res.json()
    )
  }
  return fetchPromise;
};

const SuspenseTodo = () => {
  const todos = use(fetchTodo());

  return( 
    todos.map((todo)=>(
      <div key={todo.id}>
       <h1> {todo.title}</h1>
        </div>
    ))
  )
};

const Todo = () => {
  return <div>
    <Suspense fallback={<h1>Loading...</h1>}>
    <SuspenseTodo />

    </Suspense>
  </div>;
};

export default Todo;

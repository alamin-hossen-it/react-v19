import React, { useEffect, useState } from "react";

const useFetchTodo = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const fetchData = await fetch(
        "https://jsonplaceholder.typicode.com/todos"
      );
      const resData = await fetchData.json();
      setTodos(resData);
    };
    fetchData();
  }, []);

  return todos;
};

export default useFetchTodo;

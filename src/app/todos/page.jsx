import React from 'react';

const TodosPage = async() => {

  const res = await fetch('https://jsonplaceholder.typicode.com/todos', {cache: 'no-store'});
  const todos = await res.json();
  console.log(todos);

  return (
    <div>
      <h1>Todos Page count: {todos.length}</h1>
    </div>
  );
};

export default TodosPage;
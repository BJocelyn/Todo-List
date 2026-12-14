import { useMemo } from 'react';
import TodoListItem from './TodoListItem';

function TodoList({
  todoList,
  onCompleteTodo,
  onUpdateTodo,
  dataVersion,
  statusFilter,
}) {
  const filteredTodoList = useMemo(() => {
    let filteredTodos;

    switch (statusFilter) {
      case 'completed':
        filteredTodos = todoList.filter((todo) => todo.isCompleted);
        break;

      case 'active':
        filteredTodos = todoList.filter((todo) => !todo.isCompleted);
        break;

      case 'all':
      default:
        filteredTodos = todoList;
        break;
    }

    return {
      version: dataVersion,
      todos: filteredTodos,
    };
  }, [todoList, dataVersion, statusFilter]);

  return (
    <ul>
      {filteredTodoList.todos.length === 0 ? (
        <li>
          {statusFilter === 'completed'
            ? 'No completed todos yet.'
            : statusFilter === 'active'
              ? 'No active todos. Great job!'
              : 'No todos yet. Add your first todo!'}
        </li>
      ) : (
        filteredTodoList.todos.map((todo) => (
          <TodoListItem
            key={todo.id}
            todo={todo}
            onCompleteTodo={onCompleteTodo}
            onUpdateTodo={onUpdateTodo}
          />
        ))
      )}
    </ul>
  );
}

export default TodoList;
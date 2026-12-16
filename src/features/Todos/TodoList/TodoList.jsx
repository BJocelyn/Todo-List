import { useMemo } from 'react';
import TodoListItem from './TodoListItem';
import styles from './TodoList.module.css';

function TodoList({
  todoList,
  onCompleteTodo,
  onUpdateTodo,
  onDeleteTodo,
  dataVersion,
  statusFilter,
  filterTerm,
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

      default:
        filteredTodos = todoList;
    }

    return {
      version: dataVersion,
      todos: filteredTodos,
    };
  }, [todoList, dataVersion, statusFilter]);

  return (
    <ul className={styles.todoList}>
      {filteredTodoList.todos.length === 0 ? (
        <li className={styles.emptyMessage}>
          {filterTerm.trim()
            ? 'No todos match your search. Try another keyword.'
            : statusFilter === 'completed'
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
            onDeleteTodo={onDeleteTodo}
          />
        ))
      )}
    </ul>
  );
}

export default TodoList;
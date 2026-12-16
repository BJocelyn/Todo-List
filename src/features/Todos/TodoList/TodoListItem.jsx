import { useState } from 'react';
import TextInputWithLabel from '../../../shared/TextInputWithLabel';
import { isValidTodoTitle } from '../../../utils/TodoValidation';
import styles from './TodoListItem.module.css';

function TodoListItem({
  todo,
  onCompleteTodo,
  onUpdateTodo,
  onDeleteTodo,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [workingTodoTitle, setWorkingTodoTitle] = useState(todo.title);
  const [isDeleting, setIsDeleting] = useState(false);

  function handleEdit() {
    setWorkingTodoTitle(todo.title);
    setIsEditing(true);
  }

  function handleCancel() {
    setWorkingTodoTitle(todo.title);
    setIsEditing(false);
  }

  function handleUpdate(event) {
    event.preventDefault();

    if (!isValidTodoTitle(workingTodoTitle)) {
      return;
    }

    onUpdateTodo({
      ...todo,
      title: workingTodoTitle.trim(),
    });

    setIsEditing(false);
  }

  async function handleDelete() {
    const shouldDelete = window.confirm(
      `Are you sure you want to delete "${todo.title}"?`
    );

    if (!shouldDelete) {
      return;
    }

    setIsDeleting(true);

    try {
      await onDeleteTodo(todo.id);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <li className={`${styles.todoItem} ${todo.isCompleted ? styles.completed : ''}`}>
      {isEditing ? (
        <form className={styles.editForm} onSubmit={handleUpdate}>
          <TextInputWithLabel
            elementId={`editTodo-${todo.id}`}
            labelText="Edit Todo:"
            value={workingTodoTitle}
            onChange={(event) =>
              setWorkingTodoTitle(event.target.value)
            }
            required
            maxLength={100}
          />

          <div className={styles.editActions}>
            <button
              className={styles.saveButton}
              type="submit"
              disabled={!isValidTodoTitle(workingTodoTitle)}
            >
              Save
            </button>

            <button
              className={styles.cancelButton}
              type="button"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className={styles.todoContent}>
          <input
            className={styles.checkbox}
            type="checkbox"
            checked={todo.isCompleted}
            onChange={(event) =>
              onCompleteTodo(todo.id, event.target.checked)
            }
            aria-label={`Mark "${todo.title}" as ${
              todo.isCompleted ? 'active' : 'completed'
            }`}
          />

          <span className={styles.todoTitle}>
            {todo.title}
          </span>

          <button
            className={styles.editButton}
            type="button"
            onClick={handleEdit}
            aria-label={`Edit "${todo.title}"`}
          >
            ✎ Edit
          </button>

          <button
            className={styles.editButton}
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            aria-label={`Delete "${todo.title}"`}
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      )}
    </li>
  );
}

export default TodoListItem;
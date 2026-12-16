import { useState, useRef } from 'react';
import TextInputWithLabel from '../../shared/TextInputWithLabel';
import { isValidTodoTitle } from '../../utils/TodoValidation';
import styles from './TodoForm.module.css';

const MAX_TODO_TITLE_LENGTH = 100;

function TodoForm({ onAddTodo }) {
  const [workingTodoTitle, setWorkingTodoTitle] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const inputRef = useRef(null);

  function handleAddTodo(event) {
    event.preventDefault();

    if (!isValidTodoTitle(workingTodoTitle)) {
      setErrorMessage(
        workingTodoTitle.trim().length === 0
          ? 'Please enter a todo title.'
          : `Todo titles cannot exceed ${MAX_TODO_TITLE_LENGTH} characters.`
      );
      inputRef.current?.focus();
      return;
    }

    onAddTodo(workingTodoTitle.trim());

    setWorkingTodoTitle('');
    setErrorMessage('');
    inputRef.current?.focus();
  }

  function handleTitleChange(event) {
    setWorkingTodoTitle(event.target.value);
    setErrorMessage('');
  }

  return (
    <form className={styles.todoForm} onSubmit={handleAddTodo}>
      <TextInputWithLabel
        elementId="todoTitle"
        labelText="New todo"
        value={workingTodoTitle}
        onChange={handleTitleChange}
        ref={inputRef}
        required
        maxLength={MAX_TODO_TITLE_LENGTH}
      />

      {errorMessage && (
        <p role="alert">{errorMessage}</p>
      )}

      <button
        className={styles.addButton}
        type="submit"
        disabled={!isValidTodoTitle(workingTodoTitle)}
      >
        + Add new todo
      </button>
    </form>
  );
}

export default TodoForm;
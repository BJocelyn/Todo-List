import { useEffect, useReducer } from 'react';
import { useSearchParams } from 'react-router';

import TodoForm from '../features/Todos/TodoForm';
import TodoList from '../features/Todos/TodoList/TodoList';
import SortBy from '../shared/SortBy';
import FilterInput from '../shared/FilterInput';
import StatusFilter from '../shared/StatusFilter';
import useDebounce from '../utils/useDebounce';

import {
  todoReducer,
  initialTodoState,
  TODO_ACTIONS,
} from '../reducers/todoReducer';

import { useAuth } from '../contexts/useAuth';
import styles from './TodosPage.module.css';

function TodosPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [state, dispatch] = useReducer(
    todoReducer,
    initialTodoState
  );

  const {
    todoList,
    pagination,
    error,
    filterError,
    isTodoListLoading,
    sortBy,
    sortDirection,
    filterTerm,
    dataVersion,
  } = state;

  const { token } = useAuth();

  const statusFilter = searchParams.get('status') || 'all';

  const pageParam = parseInt(searchParams.get('page') ?? '0', 10);
  const limitParam = parseInt(searchParams.get('limit') ?? '99', 10);

  const page = Number.isFinite(pageParam) && pageParam >= 0
    ? pageParam
    : 0;

  const limit = Number.isFinite(limitParam) && limitParam > 0
    ? limitParam
    : 99;

  const debouncedFilterTerm = useDebounce(filterTerm, 300);

  // Fetch todos from the API
  useEffect(() => {
    const fetchTodos = async () => {
      dispatch({ type: TODO_ACTIONS.FETCH_START });

      try {
        const paramsObject = {
          sortBy,
          sortDirection,
          page: String(page + 1),
          limit: String(limit),
        };

        if (debouncedFilterTerm) {
          paramsObject.find = debouncedFilterTerm;
        }

        const params = new URLSearchParams(paramsObject);

        const response = await fetch(`/api/tasks?${params}`, {
          headers: {
            'X-CSRF-TOKEN': token,
          },
          credentials: 'include',
        });

        if (response.status === 401) {
          throw new Error('Unauthorized. Please log in again.');
        }

        // Handle searches with no matching todos
        if (response.status === 404 && debouncedFilterTerm.trim()) {
          dispatch({
            type: TODO_ACTIONS.FETCH_SUCCESS,
            payload: {
              todos: [],
              pagination: {
                page: page + 1,
                limit,
                total: 0,
                pages: 0,
                hasNext: false,
                hasPrev: false,
              },
            },
          });

          return;
        }

        if (!response.ok) {
          throw new Error('Failed to fetch todos.');
        }

        const data = await response.json();

        dispatch({
          type: TODO_ACTIONS.FETCH_SUCCESS,
          payload: {
            todos: data.tasks,
            pagination: data.pagination,
          },
        });
      } catch (error) {
        dispatch({
          type: TODO_ACTIONS.FETCH_ERROR,
          payload: {
            message: `Error ${
              debouncedFilterTerm ||
              sortBy !== 'createdAt' ||
              sortDirection !== 'desc'
                ? 'filtering/sorting todos'
                : 'fetching todos'
            }: ${error.message}`,
            isFilterError:
              Boolean(debouncedFilterTerm) ||
              sortBy !== 'createdAt' ||
              sortDirection !== 'desc',
          },
        });
      }
    };

    if (token) {
      fetchTodos();
    }
  }, [
    token,
    sortBy,
    sortDirection,
    debouncedFilterTerm,
    dataVersion,
    page,
    limit,
  ]);

  // Handle pagination
  const handlePageChange = (nextPage) => {
    const safePage = Math.max(0, nextPage);
    const nextParams = new URLSearchParams(searchParams);

    nextParams.set('page', String(safePage));
    nextParams.set('limit', String(limit));

    setSearchParams(nextParams);
  };

  // Add todo
  async function addTodo(todoTitle) {
    const newTodo = {
      id: Date.now(),
      title: todoTitle,
      isCompleted: false,
    };

    dispatch({
      type: TODO_ACTIONS.ADD_TODO_START,
      payload: { todo: newTodo },
    });

    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': token,
        },
        credentials: 'include',
        body: JSON.stringify({
          title: newTodo.title,
          isCompleted: newTodo.isCompleted,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to add todo.');
      }

      const data = await response.json();
      const savedTodo = data.task ?? data.todo ?? data;

      if (savedTodo.id === undefined) {
        throw new Error('The server did not return a valid todo.');
      }

      dispatch({
        type: TODO_ACTIONS.ADD_TODO_SUCCESS,
        payload: {
          tempId: newTodo.id,
          savedTodo,
        },
      });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.ADD_TODO_ERROR,
        payload: {
          tempId: newTodo.id,
          message: error.message,
        },
      });
    }
  }

  // Complete or uncomplete todo
  async function completeTodo(id, nextIsCompleted) {
    const originalTodo = todoList.find((todo) => todo.id === id);

    if (!originalTodo) return;

    dispatch({
      type: TODO_ACTIONS.COMPLETE_TODO_START,
      payload: {
        id,
        isCompleted: nextIsCompleted,
      },
    });

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': token,
        },
        credentials: 'include',
        body: JSON.stringify({
          isCompleted: nextIsCompleted,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update todo status.');
      }

      dispatch({
        type: TODO_ACTIONS.COMPLETE_TODO_SUCCESS,
      });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.COMPLETE_TODO_ERROR,
        payload: {
          originalTodo,
          message: error.message,
        },
      });
    }
  }

  // Update todo
  async function updateTodo(editedTodo) {
    const originalTodo = todoList.find(
      (todo) => todo.id === editedTodo.id
    );

    if (!originalTodo) return;

    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_START,
      payload: { todo: editedTodo },
    });

    try {
      const response = await fetch(`/api/tasks/${editedTodo.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': token,
        },
        credentials: 'include',
        body: JSON.stringify({
          title: editedTodo.title,
          isCompleted: editedTodo.isCompleted,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update todo.');
      }

      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_SUCCESS,
      });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_ERROR,
        payload: {
          originalTodo,
          message: error.message,
        },
      });
    }
  }

  // Delete todo
  async function deleteTodo(id) {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          'X-CSRF-TOKEN': token,
        },
        credentials: 'include',
      });

      if (response.status === 401) {
        throw new Error('Your session has expired. Please log in again.');
      }

      if (response.status === 404) {
        throw new Error(
          'This todo could not be found. It may already have been deleted.'
        );
      }

      if (!response.ok) {
        throw new Error('Failed to delete todo. Please try again.');
      }

      dispatch({
        type: TODO_ACTIONS.DELETE_TODO_SUCCESS,
        payload: { id },
      });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.DELETE_TODO_ERROR,
        payload: {
          message: error.message,
        },
      });
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.managementCard}>
        <h2 className={styles.sectionTitle}>Manage your todos</h2>

        <div className={styles.searchSection}>
          <FilterInput
            filterTerm={filterTerm}
            onFilterChange={(newTerm) =>
              dispatch({
                type: TODO_ACTIONS.SET_FILTER,
                payload: { filterTerm: newTerm },
              })
            }
          />
        </div>

        <div className={styles.organizeSection}>
          <h3 className={styles.subsectionTitle}>
            Organize your todos
          </h3>

          <div className={styles.controls}>
            <SortBy
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSortByChange={(newSortBy) =>
                dispatch({
                  type: TODO_ACTIONS.SET_SORT,
                  payload: { sortBy: newSortBy, sortDirection },
                })
              }
              onSortDirectionChange={(newSortDirection) =>
                dispatch({
                  type: TODO_ACTIONS.SET_SORT,
                  payload: {
                    sortBy,
                    sortDirection: newSortDirection,
                  },
                })
              }
            />

            <StatusFilter />

            <TodoForm onAddTodo={addTodo} />
          </div>
        </div>
      </section>

      {error && (
        <div className={styles.errorMessage} role="alert">
          <p>{error}</p>
          <button
            type="button"
            onClick={() =>
              dispatch({ type: TODO_ACTIONS.CLEAR_ERROR })
            }
          >
            Clear Error
          </button>
        </div>
      )}

      {filterError && (
        <div className={styles.errorMessage} role="alert">
          <p>{filterError}</p>

          <button
            type="button"
            onClick={() =>
              dispatch({ type: TODO_ACTIONS.CLEAR_FILTER_ERROR })
            }
          >
            Clear Filter Error
          </button>

          <button
            type="button"
            onClick={() =>
              dispatch({ type: TODO_ACTIONS.RESET_FILTERS })
            }
          >
            Reset Filters
          </button>
        </div>
      )}

      {isTodoListLoading && (
        <p className={styles.loadingMessage}>Loading todos...</p>
      )}

      <section className={styles.todoSection}>
        <h2 className={styles.sectionTitle}>My tasks</h2>

        <TodoList
          todoList={todoList}
          onCompleteTodo={completeTodo}
          onUpdateTodo={updateTodo}
          onDeleteTodo={deleteTodo}
          dataVersion={dataVersion}
          statusFilter={statusFilter}
          filterTerm={debouncedFilterTerm}
        />
      </section>

      <nav className={styles.pagination} aria-label="Todo pages">
        <button
          className={styles.pageButton}
          type="button"
          onClick={() => handlePageChange(page - 1)}
          disabled={!pagination?.hasPrev}
        >
          Previous
        </button>

        <span className={styles.pageNumber} aria-current="page">
          Page {page + 1}
        </span>

        <button
          className={styles.pageButton}
          type="button"
          onClick={() => handlePageChange(page + 1)}
          disabled={!pagination?.hasNext}
        >
          Next
        </button>
      </nav>
    </main>
  );
}

export default TodosPage;
import { useReducer, useEffect } from "react"
import { Box, Heading, VStack, Text } from "@chakra-ui/react"
import ToDoItem from "./ToDoItem"
import ToDoForm from "./ToDoForm"
import ToDoCounter from "./ToDoCounter"


const STATES = {
    EMPTY:   "EMPTY",
    INPUT:   "INPUT",
    ADDING:  "ADDING",
    FILLED:  "FILLED",
    DONE:    "DONE",
    ERROR:   "ERROR",
}

const ACTIONS = {
    INPUT_TEXT:     "INPUT_TEXT",
    ADD_TASK:       "ADD_TASK",
    CONFIRM_ADDING: "CONFIRM_ADDING",
    DELETE_TASK:    "DELETE_TASK",
    TOGGLE_TASK:    "TOGGLE_TASK",
    CLEAR_INPUT:    "CLEAR_INPUT",
    EMPTY_ERROR:    "EMPTY_ERROR",
}

const initialState = {
  appState:     STATES.EMPTY,
  todos:        [],
  inputValue:   "",
  error:        null,
}


function toDoReducer(state, action) {
  switch (action.type) {
    // Ввод текста
    case ACTIONS.INPUT_TEXT: {
        const value = action.payload
        if (value.trim() === "") {
            return {
                ...state,
                inputValue: value,
                error: null,
                appState: state.todos.length === 0 ? STATES.EMPTY : STATES.FILLED
            };
        }

        return {
            ...state,
            inputValue: value,
            error: null,
            appState: STATES.INPUT
        }
    }

    // Добавление задачи
    case ACTIONS.ADD_TASK: {
        if (!state.inputValue.trim()) {
            return {
                ...state,
                error: "Задача не может быть пустой",
                appState: STATES.ERROR
            };
        }
    
        // состояние "добавляется"
        const newTodo = {
            id: Math.random().toString(36).slice(2),
            task: state.inputValue.trim(),
            complete: false
        };

        const updatedTodos = [...state.todos, newTodo];

        return {
            ...state,
            todos: updatedTodos,
            inputValue: "",
            error: null,
            appState: STATES.ADDING
        };
    }

    case ACTIONS.CONFIRM_ADDING: {
        return {
            ...state,
            appState: STATES.FILLED,
        }
    }

    // После добавления -> список заполнен
    case ACTIONS.CLEAR_INPUT: {
        return {
            ...state,
            error: null,
            appState: state.todos.length === 0 ? STATES.EMPTY : STATES.FILLED
        }
    }

    // Удаление
    case ACTIONS.DELETE_TASK: {
      const updatedTodos = state.todos.filter(
        (todo) => todo.id !== action.payload
      );

      return {
        ...state,
        todos: updatedTodos,
        appState: updatedTodos.length === 0 ? STATES.EMPTY : STATES.FILLED
      };
    }

    // Выполнение
    case ACTIONS.TOGGLE_TASK: {
      const updatedTodos = state.todos.map((todo) =>
        todo.id === action.payload
          ? { ...todo, complete: !todo.complete }
          : todo
      )

      return {
        ...state,
        todos: updatedTodos,
        appState: STATES.DONE
      }
    }

    default:
      return state;
  }
}


function ToDoList(){
    const [state, dispatch] = useReducer(toDoReducer, initialState)

    useEffect(() => {
      if (state.appState === STATES.ADDING) {
          const timer = setTimeout(() => {
              dispatch({ type: ACTIONS.CONFIRM_ADDING })
          }, 100)
          return () => clearTimeout(timer)
      }
    }, [state.appState])

    return (
    <Box maxW="md" mx="auto" mt={10} px={4}>
      <Heading as="h1" size="3xl" mb={2} textAlign="center" color="purple.800">
        To-Do List
      </Heading>

      <ToDoCounter todos={state.todos} />

      <Box mt={12}>
        <ToDoForm
          inputValue={state.inputValue}
          appState={state.appState}
          error={state.error}
          dispatch={dispatch}
          STATES={STATES}
          ACTIONS={ACTIONS}
        />
      </Box>

      {/*Ошибка*/}
      {/* {state.appState === STATES.ERROR && (
        <Text color="red.500" textAlign="center">
          {state.error}
        </Text>
      )} */}

      {/*Состояние "добавляется" */}
      {state.appState === STATES.ADDING && (
        <Text textAlign="center" color="blue.500">
          Задача добавляется...
        </Text>
      )}

      {/*Состояние "выполнено" */}
      {state.appState === STATES.DONE && (
        <Text textAlign="center" color="green.500">
          Задача выполнена 
        </Text>
      )}

      <VStack spacing={2} mt={10} align="stretch">
        {state.appState === STATES.EMPTY && (
          <Text textAlign="center" color="gray.500" fontSize="lg">
            Нет задач
          </Text>
        )}

        {state.todos.map((todo) => (
        <ToDoItem
          key={todo.id}
          todo={todo}
          dispatch={dispatch}
          ACTIONS={ACTIONS}
        />
        ))}
      </VStack>
    </Box>
  )
}

export default ToDoList

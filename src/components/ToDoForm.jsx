import { useRef, useEffect } from "react"
import { Input, Button, HStack, FormControl, FormErrorMessage } from "@chakra-ui/react"

// Пропсы:
//   inputValue  — текущее значение поля (из state)
//   appState    — текущее состояние приложения
//   error       — текст ошибки или null
//   dispatch    — функция отправки событий
//   STATES      — объект с именами состояний
//   ACTIONS     — объект с именами событий
function ToDoForm({ inputValue, appState, error, dispatch, STATES, ACTIONS }) {
    const inputRef = useRef(null)
    const isError  = appState === STATES.ERROR
    const isAdding = appState === STATES.ADDING

    // При переходе в ERROR — возвращаем фокус в поле
    useEffect(() => {
        if (isError && inputRef.current) {
            inputRef.current.focus()
        }
    }, [isError])

    // СОБЫТИЕ: INPUT_TEXT
    const handleChange = (e) => {
        dispatch({ type: ACTIONS.INPUT_TEXT, payload: e.target.value })
    }

    // СОБЫТИЕ: ADD_TASK
    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch({ type: ACTIONS.ADD_TASK })
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter")  handleSubmit(e)
        // СОБЫТИЕ: CLEAR_INPUT (нажатие Escape)
        if (e.key === "Escape") dispatch({ type: ACTIONS.CLEAR_INPUT })
    }

    return (
        <form onSubmit={handleSubmit}>
            <FormControl isInvalid={isError}>
                <HStack spacing={3}>
                    <Input
                        ref={inputRef}
                        flex="1"
                        value={inputValue}
                        type="text"
                        size="lg"
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        placeholder="Введите новую задачу..."
                        isDisabled={isAdding}
                    />
                    <Button
                        colorScheme="purple"
                        size="lg"
                        px={8}
                        type="submit"
                        isLoading={isAdding}
                        loadingText="..."
                    >
                        Добавить
                    </Button>
                </HStack>

                {/* Показываем ошибку только в состоянии ERROR */}
                {isError && (
                    <FormErrorMessage mt={3} fontSize="md">{error}</FormErrorMessage>
                )} 
            </FormControl>
        </form>
    )
}

export default ToDoForm
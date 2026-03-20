import { HStack, Checkbox, Text, IconButton } from "@chakra-ui/react"
import { AiOutlineClose } from "react-icons/ai"

// Пропсы:
//   todo     — объект задачи { id, task, complete }
//   dispatch — функция отправки событий
//   ACTIONS  — объект с именами событий
function ToDoItem({ todo, dispatch, ACTIONS }) {
    return (
        <HStack
            spacing={3}
            justifyContent="space-between"
            px={3}
            py={4}
            _hover={{ bg: "gray.100", cursor: "pointer" }}
            borderRadius="md"
        >
            <Checkbox
                isChecked={todo.complete}
                // СОБЫТИЕ: TOGGLE_TASK
                onChange={() => dispatch({ type: ACTIONS.TOGGLE_TASK, payload: todo.id })}
                colorScheme="purple"
                size="lg"
            >
                <Text
                    ml={3}
                    textDecoration={todo.complete ? "line-through" : "none"}
                    fontSize="xl"
                >
                    {todo.task}
                </Text>
            </Checkbox>

            <IconButton
                aria-label="Удалить"
                icon={<AiOutlineClose />}
                size="md"
                colorScheme="red"
                // СОБЫТИЕ: DELETE_TASK
                onClick={() => dispatch({ type: ACTIONS.DELETE_TASK, payload: todo.id })}
            />
        </HStack>
    )
}

export default ToDoItem
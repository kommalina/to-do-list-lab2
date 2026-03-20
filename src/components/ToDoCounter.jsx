import { Text } from "@chakra-ui/react"

// Пропсы:
//   todos — массив задач 
function ToDoCounter({ todos }) {
    const total = todos.length
    const done  = todos.filter((t) => t.complete).length

    if (total === 0) return null

    return (
        <Text textAlign="center" color="gray.600" mt={6} mb={2} fontSize="lg">
            {done > 0 ? `${done} из ${total} выполнено` : `Всего задач: ${total}`}
        </Text>
    )
}

export default ToDoCounter
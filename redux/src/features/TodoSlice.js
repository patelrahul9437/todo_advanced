import { createSlice,nanoid } from "@reduxjs/toolkit";

const loadTodo = () => {
    const todo = localStorage.getItem("todo");
    if (todo) {
        return JSON.parse(todo);
    }
    return [];
}

const initialState = {
    todo: loadTodo()
}

export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload,
                completed: false
            }
            state.todo.push(todo)
            localStorage.setItem("todo", JSON.stringify(state.todo))
        },
        removeTodo: (state, action) => {
            state.todo = state.todo.filter((todo) => todo.id !== action.payload)
            localStorage.setItem("todo", JSON.stringify(state.todo))
        },
        updateTodo: (state, action) => {
            const {id,text} = action.payload
            const todo = state.todo.find((todo) => todo.id === id)
            if(todo){
                todo.text = text
            }
            localStorage.setItem("todo", JSON.stringify(state.todo))
        },
        toggleTodo: (state, action) => {
            state.todo = state.todo.map((todo) => todo.id === action.payload.id ? { ...todo, completed: !todo.completed } : todo)
            localStorage.setItem("todo", JSON.stringify(state.todo))
        }
    }
})

export const { addTodo, removeTodo, updateTodo, toggleTodo } = todoSlice.actions
export default todoSlice.reducer
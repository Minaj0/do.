'use client'
import { useTodos } from "@/hooks/useTodos"
import { createContext, useContext } from "react"

const TodosContext = createContext(null);

export const TodosProvider = ({children}) => {
    const todosHook = useTodos()
    return (
        <TodosContext.Provider value={todosHook}>
            {children}
        </TodosContext.Provider>
    )
}

export const useTodoContext = () => useContext(TodosContext)
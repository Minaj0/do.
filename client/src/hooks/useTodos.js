'use client'

import axios from "axios";
import { useCallback, useEffect, useState } from "react"

export const useTodos = () => {
    const [todos, setTodos] = useState([]);

    const fetchTask = useCallback(async () => {
        try {
            const result = await axios.get('http://localhost:3003/get');
            setTodos(result.data);
        } catch (error) {
            console.error(error);
        }
    }, []);

    const addTask = async (task) => {
        try {
            await axios.post('http://localhost:3003/add', {task});
            await fetchTask();
        } catch (error) {
            console.error(error);
        }
    }

    const completedTask = async (id) => {
        try {
            await axios.patch(`http://localhost:3003/completed/${id}`);
            await fetchTask();
        } catch (error) {
            console.error(error);
        }
    }

    const allCheck = async () => {
        try {
            await axios.patch('http://localhost:3003/allCheck');
            setTodos(prev => prev.map(todo => ({...todo, completed: true})))
        } catch (error) {
            console.error(error);
        }
    }

    const deleteTask = async (id) => {
        try {
            await axios.delete(`http://localhost:3003/delete/${id}`);
            await fetchTask();
        } catch (error) {
            console.error(error);
        }
    }

    const deleteAll = async () => {
        try {
            await axios.delete('http://localhost:3003/deleteAll');
            setTodos([]);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchTask();
    }, [fetchTask]);

    return { fetchTask, addTask, deleteTask, completedTask, allCheck, deleteAll, todos };
};


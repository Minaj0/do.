'use client'
import { Moon, Plus, Sun } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from './ui/dialog'
import { toast } from 'sonner'
import { useTodoContext } from '@/lib/TodosContext'
import { useTheme } from 'next-themes'


const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [task, setTask] = useState('');
    const { addTask } = useTodoContext();
    const { theme, systemTheme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    const currentTheme = theme === 'system' ? systemTheme : theme;

    useEffect(() => {
        setMounted(true);
    }, [])

    if (!mounted) {
        return null;
    }

    const handleTask = async () => {
        if (!task.trim()) {
            toast.error('Task cannot be empty');
            return
        }

        try {
            await addTask(task);
            setTask(''),
                setIsOpen(false)
            toast.success('Task added successfully!');
        } catch (error) {
            toast.error('Failed to add task.');
        }
    }

    return (
        <div className='flex justify-between container mx-auto py-3 items-center'>
            {/* brand */}
            {currentTheme === 'dark' ? (
                <img src='/do1.svg' className='h-20 w-20' />
            )
                :
                (
                    <img src="/do.svg" className='h-20 w-20' alt="" />
                )
            }


            {/* darkmode */}
            <div className='ms-auto mr-3'>
                {currentTheme === 'dark' ? (
                    <Sun className='text-gray-500' onClick={() => setTheme('light')} />
                )
                    : (
                        <Moon className='text-gray-500' onClick={() => setTheme('dark')} />
                    )
                }
            </div>

            {/* cta */}
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <button
                    className='flex items-center justify-center border h-10 w-auto p-2 shadow-2xl shadow-black/30 rounded-sm'
                    onClick={() => setIsOpen(true)}
                >
                    create task
                    <Plus className='' size={16} />
                </button>
                <DialogContent>
                    <DialogTitle>What is your new task?</DialogTitle>
                    <input
                        className='border p-2 rounded-sm outline-0'
                        type="text"
                        placeholder='enter your task'
                        onChange={(e) => setTask(e.target.value)}
                        required
                    />
                    <button
                        className='border rounded-sm w-fit p-1 flex justify-center items-center mx-auto'
                        onClick={handleTask}
                        type='submit'
                    >
                        Submit
                    </button>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default Navbar
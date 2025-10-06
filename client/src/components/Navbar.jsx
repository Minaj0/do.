'use client'
import { Plus } from 'lucide-react'
import React, { useState } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from './ui/dialog'

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [task, setTask] = useState('');

    console.log(task);
    
    return (
        <div className='flex justify-between container mx-auto py-3 items-center'>
            {/* brand */}
            <img src="/do.svg" className='h-20 w-20' alt="" />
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
                    />
                <button className='border rounded-sm w-fit p-1 flex justify-center items-center mx-auto'>
                    Submit
                </button>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default Navbar
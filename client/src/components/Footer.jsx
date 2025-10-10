'use client'
import { useTodoContext } from '@/lib/TodosContext';
import { CircleCheckBig, Delete, Trash } from 'lucide-react'
import React from 'react'
import { toast } from 'sonner';

const Footer = () => {
    const { allCheck, deleteAll } = useTodoContext();
    const handleCompleteAll = async () => {
        await allCheck();
        toast.success('All tasks are marked as complete');
    }

    const handleDeleteAll = async () => {
        await deleteAll();
        toast.success('All tasks are deleted');
    }

    return (
        <footer className='py-4 text-md text-gray-500 dark:text-gray-400 flex'>
            {/* allright reserved */}
            <div className='text-center flex-1'>
                © {new Date().getFullYear()} <span className="font-bold text-xl">do.</span> All rights reserved.
            </div>
            {/* buttons */}
            <div className='flex gap-3 ml-auto px-5'>
                <CircleCheckBig onClick={handleCompleteAll} />
                <Trash onClick={handleDeleteAll} />
            </div>
        </footer>
    )
}

export default Footer;
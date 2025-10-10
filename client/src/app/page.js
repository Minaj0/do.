'use client'
import { useTodos } from '@/hooks/useTodos';
import { Check, Circle, CircleCheckBig, Delete } from 'lucide-react';
import { toast } from 'sonner';
import { useTodoContext } from '@/lib/TodosContext';

const Page = () => {

  const { todos, deleteTask, completedTask } = useTodoContext();

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      toast.success('task deleted succesfully');
    } catch (error) {
      console.error(error);
      toast.error('failed to remove task')
    }
  }

  return (
    <div className='flex flex-col items-center py-4'>
      {todos.length === 0 ? (
        <h1 className='text-4xl py-4'>No record found</h1>
      ) : (
        todos?.map((todo) => (
          <div className='flex items-center space-x-4 py-2 w-[500px]  justify-between' key={todo._id}>
            {todo.completed ? (
              <CircleCheckBig className='cursor-pointer text-gray-500' size={20} onClick={() => !completedTask(todo._id)}/>
            )
              :
              (
                <Circle className='cursor-pointer text-gray-500' size={20} onClick={() => completedTask(todo._id)} />
              ) 
            }
            <h1 className={`text-2xl ${todo.completed ? 'line-through text-gray-400' : ''}`}>{todo.task}</h1>
            <Delete className='cursor-pointer text-gray-500' size={20} onClick={() => handleDelete(todo._id)} />
          </div>
        ))
      )}
    </div>
  )
}

export default Page;

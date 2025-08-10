import { useState, useRef, useEffect, type FC, type ChangeEvent } from "react";
import Task from "./Task";
import { v4 } from "uuid";

export interface ITask {
    info: string;
    title: string;
    status: boolean;
    createdAt: string
}

interface ITaskJSON {
    "userId": number,
    "id": number,
    "title": string,
    "completed": boolean
}

const TaskList: FC = () => {
    const [tasks, setTasks] = useState<ITask[]>([]);
    const [searchInputValue, setSearchInputValue] = useState('');

    useEffect(() => {
        const fetchTodos = async () => {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/todos');
                const data = await res.json() as ITaskJSON[];
                // 1. Массив с первыми 10 задачами
                // 2. Изменить структуру элементов под наш проект (смотри строки 6-8) 
                setTasks(
                    data
                        .filter((_, i) => i < 5)
                        .map((e: ITaskJSON) => {
                            return {
                                info: `Task ${e.id}`,
                                title: e.title,
                                status: e.completed,
                                createdAt: new Date().toLocaleTimeString()
                            }
                        }));
            } catch (error) {
                console.log(error);
            }
        }

        fetchTodos();
    }, []);

    const newTaskRef = useRef<HTMLInputElement>(null)

    const handleClickAdd = () => {
        if (!newTaskRef.current) return
        // 1. Создаём копию локального состояния
        const tasksCopy = [...tasks];
        // 2. Изменяем копию
        tasksCopy.push({
            info: `Task ${tasks.length + 1}`,
            title: newTaskRef.current.value, // NullPointerException
            status: false,
            createdAt: new Date().toLocaleTimeString()
        });
        // 3. Назначили исправленную копию новым значением локального состояния
        setTasks(tasksCopy);
        // 4. Удаляем содержимое input
        newTaskRef.current.value = '';
    };

    // 1. Первый способ реализации кнопки delete
    const handleClickDelete = (index: number): void => {
        let tasksCopy = [...tasks];
        // Удаляет секцию массива из оригинала и возвращает новый массив с вырезанными элементами
        tasksCopy.splice(index, 1); // первый параметр - индекс старта, второй параметр - кол-во удаляемых элементов
        // Не меняя оригинал возвращает копию секции массива
        tasksCopy = tasksCopy.map((e, i) => {
            if (i >= index) {
                return { ...e, info: `Task ${i + 1}` }
            }
            return e;
        })
        // const section = tasksCopy.slice(1, 5); // первый параметр - индекс старта (входит в диапазон), второй параметр - индекс финиша (не входит в диапазон)
        setTasks(tasksCopy);
    }

    const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => setSearchInputValue(e.target.value)
    
    return (
        <div className="container mt-4">
            <h1 className="mb-4 text-center">Task Manager App</h1>
            <div className="input-group mb-3">
                <input className="form-control" ref={newTaskRef} />
                <button className="btn btn-primary" onClick={handleClickAdd}>Add Task</button>
            </div>
            <div>
                {/* Контролируемый input */}
                <input 
                className="form-control mb-3" 
                type="text" 
                value={searchInputValue}
                onChange={handleChangeInput}
                placeholder="Enter name of search task"
                />
            </div>
            <div>
                {tasks.filter(({title}) => title.toLowerCase().includes(searchInputValue.toLowerCase())).map((e, i) => (
                    // 1. функция (без информации о параметре)
                    // handleClickDelete
                    // 2. Результат вызова функции
                    // handleClickDelete(i)
                    // 3. Функция, которая при запуске запустит
                    // () => handleClickDelete(i)
                    <Task
                        key={v4()}
                        task={e}
                        index={i}
                        tasks={tasks}
                        setTasks={setTasks}
                        deleteTask={() => handleClickDelete(i)}
                    />
                ))}
            </div>
        </div>
    );
};

export default TaskList;
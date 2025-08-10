import { useRef, useState, type FC } from "react";
import type { ITask } from "./TaskList";

interface ITaskProps {
    task: ITask;
    index: number;
    tasks: ITask[];
    setTasks: React.Dispatch<React.SetStateAction<ITask[]>>;
    deleteTask: () => void;
}

const Task: FC<ITaskProps> = ({ task, index, tasks, setTasks, deleteTask }) => {
    // const isEdit = true;
    // массив с известным количеством элементов и их значением называется кортеж (tuple)
    // первый элемент кортежа - локальное состояние
    // второй элемент кортежа - setter для изменения локального состояния

    // !! Локальное состояние меняется ТОЛЬКО с помощью setter
    const [isEdit, setIsEdit] = useState(false); // хук (инструмент React, всегда начинается с use...)
    // 1. Хук useRef() создаёт абстрактную ссылку (аналог document.getElemeentById(...), но без уточнения
    //  о каком элементе речь) 
    const textRef = useRef<HTMLTextAreaElement>(null);
    // const [updatedTask, setUpdatedTask] = React.useState("Task");

    const handleClickSave = () => {
        if (!textRef.current) return
        // textRef.current.value - это значение, написанное внутри textarea (c input то же самое)
        // setUpdatedTask(textRef.current.value);
        const copyTasks = [...tasks];
        copyTasks[index].title = textRef.current.value;
        // copyTasks[index] = {title: textRef.current.value, status: copyTasks[index].status}
        setTasks(copyTasks);
        setIsEdit(false);
    }

    const handleClickChangeStatus = () => {
        const copyTasks = [...tasks];
        copyTasks[index].status = !copyTasks[index].status;
        setTasks(copyTasks);
    }

    // 2. Второй способ реализации кнопки delete
    // const handleClickDelete2 = () => {
    //     const tasksCopy = [...tasks];
    //     // Удаляет секцию массива из оригинала и возвращает новый массив с вырезанными элементами
    //     tasksCopy.splice(index, 1); // первый параметр - индекс старта, второй параметр - кол-во удаляемых элементов
    //     // Не меняя оригинал возвращает копию секции массива
    //     // const section = tasksCopy.slice(1, 5); // первый параметр - индекс старта (входит в диапазон), второй параметр - индекс финиша (не входит в диапазон)
    //     setTasks(tasksCopy);
    // }

    return (
        <div className={task.status ? "card mb-3 shadow bg-success-subtle" : "card mb-3 shadow bg-secondary-subtle"}>
            <div className="card-body ">
                {/*2. Соединяем абстрактную ссылку с элементом textarea */}
                {isEdit ? (
                    <>
                        <textarea
                            className="form-control mb-2"
                            ref={textRef}
                            defaultValue={task.title}
                        ></textarea>
                        <button
                            className="btn btn-success btn-sm me-2"
                            onClick={handleClickSave}>
                            Save
                        </button>
                    </>
                ) : (
                    <>
                        <div 
                        className="d-flex justify-content-between">
                            <h2>{task.info}</h2>
                            <input type="checkbox" className="form-check-input" checked={task.status} onChange={handleClickChangeStatus} />
                        </div>

                        <p className="text-muted mb-1">
                            <small>Создано: {task.createdAt}</small>
                        </p>

                        <p className={task.status ? "text-decoration-line-through" : ''}>{task.title}</p>


                        <button className="btn btn-warning btn-sm me-2" onClick={() => setIsEdit(true)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={deleteTask}>Delete</button>
                    </>
                )}
            </div>
        </div>
    );
};

export default Task;
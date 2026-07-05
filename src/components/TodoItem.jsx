import { useState, useRef, useEffect } from 'react';

export default function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(todo.text);
    const inputRef = useRef(null);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditing]);

    const handleSubmit = (e) => {
        if (e) e.preventDefault();

        const trimmedValue = editValue.trim();
        if (trimmedValue === '') {
            // Restore original value if empty
            setEditValue(todo.text);
            setIsEditing(false);
            return;
        }

        if (trimmedValue !== todo.text) {
            editTodo(todo.id, trimmedValue);
        }

        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            setEditValue(todo.text);
            setIsEditing(false);
        } else if (e.key === 'Enter') {
            handleSubmit();
        }
    };

    return (
        <div className={`flex items-center justify-between p-4 mb-3 rounded-2xl border transition-all duration-300 group
      ${todo.completed
                ? 'bg-gray-50 border-gray-100 shadow-sm opacity-70'
                : 'bg-white border-blue-50 shadow-md hover:shadow-lg'}
      ${isEditing ? 'ring-2 ring-blue-300 border-blue-300' : ''}`}
        >
            {isEditing ? (
                <div className="flex-1 flex items-center pr-2">
                    <input
                        ref={inputRef}
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onBlur={handleSubmit}
                        onKeyDown={handleKeyDown}
                        className="w-full px-3 py-2 text-lg bg-white border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            ) : (
                <label className="flex items-center gap-4 cursor-pointer flex-1">
                    <div className="relative flex items-center justify-center">
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                            className="peer appearance-none w-6 h-6 border-2 border-gray-300 rounded-lg checked:border-blue-600 checked:bg-blue-600 transition-colors cursor-pointer"
                        />
                        <svg
                            className="absolute w-4 h-4 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity duration-200"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <span
                        className={`text-lg transition-all duration-300 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800 font-medium'}`}
                        onDoubleClick={() => !todo.completed && setIsEditing(true)}
                    >
                        {todo.text}
                    </span>
                </label>
            )}

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity ml-2">
                {!todo.completed && !isEditing && (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="text-gray-400 hover:text-blue-500 p-2 rounded-xl hover:bg-blue-50 transition-all focus:outline-none focus:ring-2 focus:ring-blue-200"
                        title="Modifier la tâche"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                    </button>
                )}
                <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-gray-400 hover:text-red-500 p-2 rounded-xl hover:bg-red-50 transition-all focus:outline-none focus:ring-2 focus:ring-red-200"
                    title="Supprimer la tâche"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>
        </div>
    );
}

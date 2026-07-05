import { useState, useEffect } from 'react';
import TodoForm from './TodoForm';
import TodoList from './TodoList';

export default function TodoApp() {

    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem('todos');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error("Failed to parse todos", e);
            }
        }
        return [
            { id: 1, text: 'Apprendre React et ses Hooks', completed: true },
            { id: 2, text: 'Maitriser Tailwind CSS v4', completed: false },
            { id: 3, text: 'Créer une magnifique To-Do List', completed: false },
        ];
    });


    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = (text) => {
        const newTodo = {
            id: Date.now(),
            text,
            completed: false
        };
        setTodos([newTodo, ...todos]);
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const editTodo = (id, newText) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, text: newText } : todo
        ));
    };

    const completedCount = todos.filter(t => t.completed).length;
    const progressPercentage = todos.length === 0 ? 0 : Math.round((completedCount / todos.length) * 100);

    return (
        <div className="max-w-3xl mx-auto w-full p-8 bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100">

            {/* Header section */}
            <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-2">
                        Ma Todo List
                    </h1>
                    <p className="text-gray-500 font-medium text-lg">
                        Organisez votre journée de manière simple.
                    </p>
                </div>

                {/* Progress Stats */}
                {todos.length > 0 && (
                    <div className="bg-blue-50 px-6 py-4 rounded-2xl flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                            {progressPercentage}%
                        </div>
                        <div>
                            <p className="text-sm text-blue-600 font-bold uppercase tracking-wider">Progression</p>
                            <p className="text-blue-900 font-medium">
                                {completedCount} sur {todos.length} complétées
                            </p>
                        </div>
                    </div>
                )}
            </div>

            <TodoForm addTodo={addTodo} />

            {todos.length > 0 && (
                <div className="flex items-center justify-between mb-4 mt-8 px-2">
                    <h2 className="text-xl font-bold text-gray-800">Vos tâches</h2>
                    {completedCount > 0 && (
                        <button
                            onClick={() => setTodos(todos.filter(t => !t.completed))}
                            className="text-sm font-medium text-red-500 hover:text-red-700 transition-colors"
                        >
                            Effacer terminées
                        </button>
                    )}
                </div>
            )}

            <TodoList
                todos={todos}
                toggleTodo={toggleTodo}
                deleteTodo={deleteTodo}
                editTodo={editTodo}
            />

        </div>
    );
}

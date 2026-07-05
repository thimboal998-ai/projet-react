import TodoApp from './components/TodoApp';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 selection:bg-blue-100 selection:text-blue-900 font-sans">
      <TodoApp />

      <footer className="mt-12 text-center text-sm text-gray-500 font-medium pb-8">
        <p>Fait par <a href="">Thimbo Alpha</a></p>
      </footer>
    </div>
  );
}

export default App;

import { useTodos } from './hooks/useTodos';
import { useApiKey } from './hooks/useApiKey';
import Clipboard from './components/Clipboard';
import Notebook from './components/Notebook';
import Header from './components/Header';
import ApiKeySettings from './components/ApiKeySettings';
import Stats from './components/Stats';
import TagFilter from './components/TagFilter';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const {
    filteredTodos,
    filter,
    setFilter,
    stats,
    addTodo,
    addTodos,
    toggleTodo,
    deleteTodo,
    clearDone,
  } = useTodos();

  const apiKey = useApiKey();

  return (
    <Clipboard>
      <Notebook>
        <Header>
          <button
            className="api-key-toggle"
            onClick={apiKey.openSettings}
            title="API Key 设置"
          >
            🔑
          </button>
        </Header>
        <ApiKeySettings
          show={apiKey.showSettings}
          savedKey={apiKey.effectiveKey}
          source={apiKey.source}
          onSave={apiKey.saveKey}
          onClear={apiKey.clearKey}
          onClose={apiKey.closeSettings}
        />
        <Stats stats={stats} />
        <TagFilter activeTag={filter} onSelect={setFilter} />
        <TodoInput
          activeTag={filter}
          apiKey={apiKey.effectiveKey}
          onOpenSettings={apiKey.openSettings}
          onAdd={addTodo}
          onAddTodos={addTodos}
        />
        <TodoList
          items={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
        <Footer onClearDone={clearDone} hasDoneItems={stats.done > 0} />
      </Notebook>
    </Clipboard>
  );
}

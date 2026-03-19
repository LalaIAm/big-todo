import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const emptyStateGraphic =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='124' height='116' viewBox='0 0 124 116' fill='none'%3E%3Ccircle cx='62' cy='58' r='48' fill='%233E405A'/%3E%3Ccircle cx='62' cy='58' r='24' fill='%23525278'/%3E%3Crect x='20' y='99' width='84' height='8' rx='4' fill='%233A3C54'/%3E%3C/svg%3E"

  return (
    <main className="todo-page">
      <section className="todo-hero" aria-hidden="true">
        <img src={heroImg} alt="" />
      </section>

      <section className="todo-main">
        <div className="todo-shell">
          <header className="todo-header">
            <h1>TODO</h1>
            <button
              className="theme-button"
              type="button"
              aria-label="Dark theme active"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M12 4.5a1 1 0 0 1 1 1v1.75a1 1 0 1 1-2 0V5.5a1 1 0 0 1 1-1Zm0 12.75a1 1 0 0 1 1 1V20a1 1 0 1 1-2 0v-1.75a1 1 0 0 1 1-1ZM6.34 6.34a1 1 0 0 1 1.42 0l1.24 1.24A1 1 0 1 1 7.58 9L6.34 7.76a1 1 0 0 1 0-1.42Zm9.9 9.9a1 1 0 0 1 1.42 0l1.24 1.24a1 1 0 1 1-1.42 1.42L16.24 17.66a1 1 0 0 1 0-1.42ZM4.5 12a1 1 0 0 1 1-1h1.75a1 1 0 1 1 0 2H5.5a1 1 0 0 1-1-1Zm12.75 0a1 1 0 0 1 1-1H20a1 1 0 1 1 0 2h-1.75a1 1 0 0 1-1-1ZM7.58 15a1 1 0 0 1 1.42 0A1 1 0 0 1 9 16.42l-1.24 1.24a1 1 0 1 1-1.42-1.42L7.58 15Zm9.9-9.9a1 1 0 0 1 1.42 1.42L17.66 7.76A1 1 0 0 1 16.24 6.34l1.24-1.24ZM12 8.5A3.5 3.5 0 1 1 12 15.5 3.5 3.5 0 0 1 12 8.5Z" />
              </svg>
            </button>
          </header>

          <section className="todo-card" aria-label="Todo list">
            <div className="todo-input-row">
              <span className="todo-input-circle" aria-hidden="true" />
              <input type="text" placeholder="Create a new todo..." />
            </div>

            <div className="todo-empty-state">
              <img src={emptyStateGraphic} alt="Empty todo list illustration" />
              <p className="empty-title">Your todo&apos;s are empty</p>
              <p className="empty-subtitle">Please add first one</p>
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}

export default App

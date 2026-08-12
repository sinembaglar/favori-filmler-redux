import { Switch, Route, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Filmler from './pages/Filmler.jsx';
import FilmDetay from './pages/FilmDetay.jsx';
import Listem from './pages/Listem.jsx';

const linkClass = 'py-2 px-4 rounded transition-colors hover:text-blue-700';
const activeLinkClass = 'bg-white shadow-sm text-blue-700';

function App() {
  const favMovies = useSelector((store) => store.favMovies);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <NavLink to="/" className="text-lg sm:text-xl">
            🎬 Favori Filmler
          </NavLink>

          <nav aria-label="Ana menü" className="flex gap-1 text-sm sm:text-base">
            <NavLink
              to="/"
              exact
              className={linkClass}
              activeClassName={activeLinkClass}
            >
              Filmler
            </NavLink>
            <NavLink
              to="/listem"
              className={linkClass}
              activeClassName={activeLinkClass}
            >
              Listem
              {favMovies.length > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 text-xs rounded-full bg-blue-700 text-white">
                  {favMovies.length}
                </span>
              )}
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 sm:py-8">
        <Switch>
          <Route exact path="/">
            <Filmler />
          </Route>
          <Route path="/film/:id">
            <FilmDetay />
          </Route>
          <Route path="/listem">
            <Listem />
          </Route>
        </Switch>
      </main>
    </div>
  );
}

export default App;

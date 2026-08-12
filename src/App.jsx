import { Switch, Route, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Filmler from './pages/Filmler.jsx';
import FilmDetay from './pages/FilmDetay.jsx';
import Listem from './pages/Listem.jsx';

const linkClass =
  'py-2 px-3 sm:px-4 rounded transition-colors hover:text-blue-700';
const activeLinkClass = 'bg-white shadow-sm text-blue-700';

function App() {
  const favMovies = useSelector((store) => store.favMovies);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:shadow"
      >
        İçeriğe geç
      </a>

      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <NavLink to="/" className="text-base sm:text-xl whitespace-nowrap">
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
                <>
                  <span
                    aria-hidden="true"
                    className="ml-1.5 px-1.5 py-0.5 text-xs rounded-full bg-blue-700 text-white"
                  >
                    {favMovies.length}
                  </span>
                  <span className="sr-only">, {favMovies.length} film</span>
                </>
              )}
            </NavLink>
          </nav>
        </div>
      </header>

      <main
        id="icerik"
        tabIndex={-1}
        className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 sm:py-8"
      >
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

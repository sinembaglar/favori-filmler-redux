import { useDispatch, useSelector } from 'react-redux';
import { aramaDegisti, turDegisti } from '../store/actions/index.js';
import { turler } from '../utils/filtrele.js';

const alanClass =
  'w-full h-10 px-3 rounded border border-zinc-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600';

export default function Filtreler() {
  const dispatch = useDispatch();
  const arama = useSelector((store) => store.arama);
  const tur = useSelector((store) => store.tur);

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <div className="flex-1">
        <label htmlFor="film-ara" className="sr-only">
          Film adına göre ara
        </label>
        <input
          id="film-ara"
          type="search"
          value={arama}
          onChange={(event) => dispatch(aramaDegisti(event.target.value))}
          placeholder="Film adı ara..."
          className={alanClass}
        />
      </div>

      <div className="sm:w-56">
        <label htmlFor="tur-filtre" className="sr-only">
          Türe göre filtrele
        </label>
        <select
          id="tur-filtre"
          value={tur}
          onChange={(event) => dispatch(turDegisti(event.target.value))}
          className={alanClass}
        >
          {turler.map((secenek) => (
            <option key={secenek} value={secenek}>
              {secenek}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

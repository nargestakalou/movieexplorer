import './App.css'
import {HashRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/home/Home'
import FilmPage from './pages/filmPage/FilmPage'
import FavoriteFilms from './pages/favoriteFilms/FavoriteFilms'
import WatchList from './pages/watchList/WatchList'
function App() {

  return (
    <>
    <HashRouter>
      <Routes>
        < Route path='/' element={<Home/>}/>
        <Route path='/film' element={<FilmPage/>}  />
        <Route path='/favoriteFilms' element={<FavoriteFilms/>}  />
        <Route path='/watchList' element={<WatchList/>}  />
      </Routes>
    </HashRouter>
    </>
  )
}

export default App

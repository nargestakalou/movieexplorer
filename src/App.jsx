import './App.css'
import {HashRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/home/Home'
import FilmPage from './pages/filmPage/FilmPage'
import WatchList from './pages/watchList/WatchList'
import MyList from './pages/myList/MyList'
function App() {

  return (
    <>
    <HashRouter>
      <Routes>
        < Route path='/' element={<Home/>}/>
        <Route path='/film' element={<FilmPage/>}  />
        <Route path='/mylist' element={<MyList/>}  />
        <Route path='/watchList' element={<WatchList/>}  />
      </Routes>
    </HashRouter>
    </>
  )
}

export default App

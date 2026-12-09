import './App.css'
import {HashRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/home/Home'
import FilmPage from './pages/filmPage/FilmPage'
import MyList from './pages/myList/MyList'
import SearchPage from './pages/searchPage/SearchPage'
function App() {

  return (
    <>
    <HashRouter>
      <Routes>
        < Route path='/' element={<Home/>}/>
        <Route path='/film' element={<FilmPage/>}  />
        <Route path='/mylist' element={<MyList/>}  />
        <Route path='/searchPage' element={<SearchPage/>}   />
      </Routes>
    </HashRouter>
    </>
  )
}

export default App

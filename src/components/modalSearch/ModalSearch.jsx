import { useEffect, useState } from "react";
import ReacentSearches from "../recentSearches/RecentSearches";
import SearchBox from "../searchBox/SearchBox";
import "./ModalSearch.css";
import Modal from "react-bootstrap/esm/Modal";
import {Container,Row,Col} from "react-bootstrap/esm";
import SearchResults from "../searchResults/SearchResults";
import api from '../../api/api'
import { useNavigate } from "react-router-dom";
function ModalSearch(props) {
  const [searchValue, setSearchValue] = useState("");
  const [closeRecent, setCloseRecent] = useState(false);
  const[historySearch,setHistorySearch]=useState(localStorage.getItem('history')?JSON.parse(localStorage.getItem('history')):[])
  const [searchResultFilms,setSearchResultFilms]=useState([])
  const navigation=useNavigate()
  const searchHandler = (e) => {
    if (e.target.value.trim() === "") {
      setCloseRecent(false);
      setSearchValue('')
      setSearchResultFilms([])
      
      
    } else {
      setCloseRecent(true)
      const searchValueType=e.target.value.trim()
      setSearchValue(searchValueType)

    };
  };



useEffect(()=>{
 if(searchValue!==''){
   const timer=setTimeout(()=>searchReq(searchValue),500)
  return ()=>clearTimeout(timer)
 }
},[searchValue])

const searchReq=async(searchValue)=>{
 try {
   const response =await api.get(`/search/movie?query=${encodeURIComponent(searchValue)}`)
const resultSearchFilms=response.data.results  
setSearchResultFilms(resultSearchFilms)
  
 } catch (error) {
  console.error('Something went wrong');
 }

}


  const historyHandler=(e)=>{
    const searchInput=e.target.value.trim()
    if(searchInput!==''){
     if(!historySearch.slice(-5).some(value=>value.title===searchInput)){
       const historieSearch=[
      ...historySearch,
      {id:crypto.randomUUID(),
        title:e.target.value.trim()

      }

    ]
     localStorage.setItem('history',JSON.stringify(historieSearch))
    setHistorySearch(historieSearch)
     }
    }
   
  }
const closeModalHandler=()=>{
  props.colseModal()
  setSearchResultFilms([])
  setSearchValue('')
  setCloseRecent(false)
}
const onSearchHandler=(resentSearch)=>{
  
  setSearchValue(resentSearch)
  setCloseRecent(true)
}

//show film

  const showFilmHandler = (film) => {
    const findSelectedfilm = film;    
    navigation("/film", { state: findSelectedfilm.id });
  };


  return (
    <Modal show={props.showModal} className="search-modal">
      <Container fluid className="p-25">
        <div className="search-nav">
          <SearchBox searchValue={searchValue} searchHandler={searchHandler} historyHandler={historyHandler} />
          <button onClick={closeModalHandler} >لغو</button>
        </div>
        {closeRecent === false ?<ReacentSearches result={historySearch.slice(-5)} onSearch={onSearchHandler} />: undefined}
      <Row className="row-cols-lg-2 row-cols-xl-3">
       
        {
          searchResultFilms.length>=1?searchResultFilms.map(film=>(
            <Col key={film.id}>
            <SearchResults filmInfo={{...film}} 
            selectHandler={showFilmHandler}
            />
            </Col>
          )):<p className="title-search-result" >نتیجه ای یافت نشد.</p>
        }



      </Row>
      </Container>
    </Modal>
  );
}

export default ModalSearch;

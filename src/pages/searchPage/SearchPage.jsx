import { Container,Row,Col } from "react-bootstrap";
import SearchBox from "../../components/searchBox/SearchBox";
import "./SearchPage.css";
import ReacentSearches from "../../components/recentSearches/RecentSearches";
import { useNavigate } from "react-router-dom";
import { useState ,useEffect} from "react";
import SearchResults from "../../components/searchResults/SearchResults";
import api from '../../api/api'

function SearchPage() {
  const navigation = useNavigate();
   const [searchValue, setSearchValue] = useState("");
  const [closeRecent, setCloseRecent] = useState(false);
  const[historySearch,setHistorySearch]=useState(localStorage.getItem('history')?JSON.parse(localStorage.getItem('history')):[])
  const [searchResultFilms,setSearchResultFilms]=useState([])
  const [isClosing, setIsClosing] = useState(false);
  const closeHandler = () => {
    setIsClosing(true);
    setSearchValue('')
    setSearchResultFilms([])
    
    setTimeout(() => {
      navigation("/");
    }, 400);
  };


  //search handler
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
//search result
const searchReq=async(searchValue)=>{
 try {
   const response =await api.get(`/search/movie?query=${encodeURIComponent(searchValue)}`)
const resultSearchFilms=response.data.results  
setSearchResultFilms(resultSearchFilms)
  
 } catch (error) {
  console.error('Something went wrong');
 }

}
useEffect(()=>{
 if(searchValue!==''){
   const timer=setTimeout(()=>searchReq(searchValue),500)
  return ()=>clearTimeout(timer)
 }
},[searchValue])



  //history handler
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
  //onsearch 
  const onSearchHandler=(resentSearch)=>{
  
  setSearchValue(resentSearch)
  setCloseRecent(true)
}

//select film 

    const showFilmHandler = (film) => {
    const findSelectedfilm = film;    
    navigation("/film", { state: findSelectedfilm.id });
  };



  return (
    <>
      <Container
        fluid
        className={`p-25 py-4 search-page ${isClosing ? "slide-up" : ""} `}
      >
        <div className="search-nav">
          <SearchBox searchHandler={searchHandler} searchValue={searchValue} historyHandler={historyHandler} />
          <button onClick={closeHandler}>لغو</button>
        </div>
        {closeRecent === false ? (
          <ReacentSearches
            result={historySearch.slice(-5)}
            onSearch={onSearchHandler}
          />
        ) : undefined}
        <Row className="row-cols-md-2 row-cols-sm-1">
          {searchResultFilms.length >= 1 ? (
            searchResultFilms.map((film) => (
              <Col key={film.id}>
                <SearchResults
                  filmInfo={{ ...film }}
                  selectHandler={showFilmHandler}
                />
              </Col>
            ))
          ) : (
            <p className="title-search-result">نتیجه ای یافت نشد.</p>
          )}
        </Row>
      </Container>
    </>
  );
}

export default SearchPage;

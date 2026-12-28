import { Container, Row, Col } from "react-bootstrap";
import SearchBox from "../../components/searchBox/SearchBox";
import "./SearchPage.css";
import ReacentSearches from "../../components/recentSearches/RecentSearches";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import SearchResults from "../../components/searchResults/SearchResults";
import useSearch from "../../hook/useSearch";
import useHistory from "../../hook/useHistory";
import useFilmDetails from "../../hook/useFilmDetails";
import { Swirling } from "../../components/loading/Loading";
function SearchPage() {
  const navigation = useNavigate();
  const [isClosing, setIsClosing] = useState(false);
const showFilmHandler=useFilmDetails()
  const {
    searchHandler,
    closeRecent,
    searchValue,
    searchResultFilms,
    onSearchHandler,
    resetSearch,
    isLoading
  } = useSearch();

  const { historyHandler, historySearch } = useHistory();

  const closeHandler = () => {
    setIsClosing(true);
    resetSearch();
    setTimeout(() => {
      navigation("/");
    }, 400);
  };



  return (
    <>
      <Container
        fluid
        className={`p-25 py-4 search-page ${isClosing ? "slide-up" : ""} `}
      >
        <div className="search-nav">
          <SearchBox
            searchHandler={searchHandler}
            searchValue={searchValue}
            historyHandler={historyHandler}
          />
          <button onClick={closeHandler}>لغو</button>
        </div>
        {closeRecent === false ? (
          <ReacentSearches
            result={historySearch.slice(-5)}
            onSearch={onSearchHandler}
          />
        ) : undefined}
        <Row className="row-cols-md-2 row-cols-sm-1">
         {searchValue === "" ? (
            <p className="title-search-result">در انتظار جستجو</p>
          ) :
          isLoading?
          (
            <Swirling width={60} height={60} />

          )
          : searchResultFilms.length >= 1 ? (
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

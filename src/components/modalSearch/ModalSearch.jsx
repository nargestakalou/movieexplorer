import { useEffect, useState } from "react";
import ReacentSearches from "../recentSearches/RecentSearches";
import SearchBox from "../searchBox/SearchBox";
import "./ModalSearch.css";
import Modal from "react-bootstrap/esm/Modal";
import { Container, Row, Col } from "react-bootstrap/esm";
import SearchResults from "../searchResults/SearchResults";
import api from "../../api/api";
import { useNavigate } from "react-router-dom";
import useSearch from "../../hook/useSearch";
import useHistory from "../../hook/useHistory";

function ModalSearch(props) {
  const navigation = useNavigate();

  const {
    searchHandler,
    closeRecent,
    searchValue,
    searchResultFilms,
    onSearchHandler,
    resetSearch,
  } = useSearch();

  const { historyHandler, historySearch } = useHistory();

  const closeModalHandler = () => {
    resetSearch();
    props.colseModal();
  };

  //show film

  const showFilmHandler = (film) => {
    const findSelectedfilm = film;
    navigation("/film", { state: findSelectedfilm.id });
  };

  return (
    <Modal show={props.showModal} className="search-modal">
      <Container fluid className="p-25">
        <div className="search-nav">
          <SearchBox
            searchValue={searchValue}
            searchHandler={searchHandler}
            historyHandler={historyHandler}
          />
          <button onClick={closeModalHandler}>لغو</button>
        </div>
        {closeRecent === false ? (
          <ReacentSearches
            result={historySearch.slice(-5)}
            onSearch={onSearchHandler}
          />
        ) : undefined}
        <Row className="row-cols-lg-2 row-cols-xl-3">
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
    </Modal>
  );
}

export default ModalSearch;

import { useState } from "react";
import ReacentSearches from "../recentSearches/RecentSearches";
import SearchBox from "../searchBox/SearchBox";
import "./ModalSearch.css";
import Modal from "react-bootstrap/esm/Modal";
import Container from "react-bootstrap/esm/Container";
import SearchResults from "../searchResults/SearchResults";

function ModalSearch(props) {
  const [searchValue, setSearchValue] = useState("");
  const [closeRecent, setCloseRecent] = useState(false);
  const searchHandler = (e) => {
    setSearchValue(e.target.value);

    if (e.target.value === "") {
      setCloseRecent(false);
    } else setCloseRecent(true);
  };
  return (
    <Modal show={props.showModal} className="search-modal">
      <Container>
        <div className="search-nav">
          <SearchBox searchValue={searchValue} closeHandler={searchHandler} />
          <button onClick={props.closeModal} >لغو</button>
        </div>
        {closeRecent === false ? <ReacentSearches /> : undefined}
        <SearchResults/>
      </Container>
    </Modal>
  );
}

export default ModalSearch;

import { useState } from "react";
import ReacentSearches from "../recentSearches/RecentSearches";
import SearchBox from "../searchBox/SearchBox";
import "./ModalSearch.css";
import Modal from "react-bootstrap/esm/Modal";
import {Container,Row,Col} from "react-bootstrap/esm";
import SearchResults from "../searchResults/SearchResults";

function ModalSearch(props) {
  const [searchValue, setSearchValue] = useState("");
  const [closeRecent, setCloseRecent] = useState(false);
  const[historySearch,setHistorySearch]=useState(localStorage.getItem('history')?JSON.parse(localStorage.getItem('history')):[])
  const searchHandler = (e) => {
    setSearchValue(e.target.value);
    if (e.target.value === "") {
      setCloseRecent(false);
    } else setCloseRecent(true);
  };

  const historyHandler=(e)=>{
    const historieSearch=[
      ...historySearch,
      {id:crypto.randomUUID(),
        title:e.target.value

      }

    ]
    localStorage.setItem('history',JSON.stringify(historieSearch))
    setHistorySearch(historieSearch)
  }
  return (
    <Modal show={props.showModal} className="search-modal">
      <Container fluid className="p-25">
        <div className="search-nav">
          <SearchBox searchValue={searchValue} searchHandler={searchHandler} historyHandler={historyHandler} />
          <button onClick={props.colseModal} >لغو</button>
        </div>
        {closeRecent === false ?<ReacentSearches result={historySearch} />: undefined}
      <Row className="row-cols-lg-2 row-cols-xl-3">
        <Col>
        <SearchResults/>
        </Col>
        <Col>
        <SearchResults/>
        </Col><Col>
        <SearchResults/>
        </Col>
      </Row>
      </Container>
    </Modal>
  );
}

export default ModalSearch;

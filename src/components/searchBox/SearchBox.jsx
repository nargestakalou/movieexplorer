import "./SearchBox.css";
import { IoIosSearch } from "react-icons/io";

function SearchBox(props) {
  return (
    <>
     <div className={props.isHomePage?'container-search dp-none':'container-search'}  onClick={props.openPage} >
         <span className="icon-search-box">
        {" "}
        <IoIosSearch size={"30"} />
      </span>
      <input
        className="searchBox "
        type="search"
        placeholder="جستجوی فیلم یا سریال"
        value={props.searchValue}
        onChange={props.searchHandler}
        onBlur={props.historyHandler}
      />
     </div> 
     
    </>
  );
}

export default SearchBox;

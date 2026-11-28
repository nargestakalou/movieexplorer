import "./SearchBox.css";
import { IoIosSearch } from "react-icons/io";

function SearchBox() {
  return (
    <>
     <div className="container-search">
         <span className="icon-search-box">
        {" "}
        <IoIosSearch size={"30"} />
      </span>
      <input
        className="searchBox "
        type="search"
        placeholder="جستجوی فیلم یا سریال"
      />
     </div> 
     
    </>
  );
}

export default SearchBox;

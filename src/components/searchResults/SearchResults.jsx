import imageLink from "../../constants/image";
import "./SearchResults.css";
import { GrNext } from "react-icons/gr";

function SearchResults(props) {
  return (
    <div className="container-search-results">
      <div className="right-film-info">
        <img src={`${imageLink}w500/${props.poster_path}`} alt="" />
        <div className="content-film">
          <span className="name-film-font"> {props.title}</span>
          <div className="details-film py-1">
            <span className="px-2" >{props.release_date.split('-',1)}</span>
            <span>{props.poster_path?props.vote_average.toFixed(1):'در حال بارگذاری... '}</span>
          </div>
        </div>
      </div>
      <div className="left-film-info">
        <span className="icon-color">
            <GrNext size={'20'}/>
        </span>
      </div>
    </div>
  );
}

export default SearchResults;

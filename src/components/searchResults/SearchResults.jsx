import "./SearchResults.css";
import { GrNext } from "react-icons/gr";

function SearchResults() {
  return (
    <div className="container-search-results">
      <div className="right-film-info">
        <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Siebenpunkt-Marienk%C3%A4fer_%28Coccinella_septempunctata%29_auf_Bl%C3%BCte_im_FFH-Gebiet_%22Viernheimer_Waldheide_und_angrenzende_Fl%C3%A4chen%22.jpg/1920px-Siebenpunkt-Marienk%C3%A4fer_%28Coccinella_septempunctata%29_auf_Bl%C3%BCte_im_FFH-Gebiet_%22Viernheimer_Waldheide_und_angrenzende_Fl%C3%A4chen%22.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20220514113924" alt="" />
        <div className="content-film">
          <span className="name-film-font">نام فیلم</span>
          <div className="details-film">
            <span >2020</span>
            <span>8/1</span>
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

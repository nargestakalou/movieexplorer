import "./FilmListItem.css";
import { RiDeleteBin6Line } from "react-icons/ri";

function FilmListItem() {
  return (
    <>
      <div className="container-film-list-item">
        <div className="right-details">
          <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Siebenpunkt-Marienk%C3%A4fer_%28Coccinella_septempunctata%29_auf_Bl%C3%BCte_im_FFH-Gebiet_%22Viernheimer_Waldheide_und_angrenzende_Fl%C3%A4chen%22.jpg/1920px-Siebenpunkt-Marienk%C3%A4fer_%28Coccinella_septempunctata%29_auf_Bl%C3%BCte_im_FFH-Gebiet_%22Viernheimer_Waldheide_und_angrenzende_Fl%C3%A4chen%22.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20220514113924" alt="" />
          <div className="info-film">
            <span className="color-name">نام فیلم</span>
            <p className="color-date">
              <span>2024.</span>
              <span>8.1</span>
            </p>
          </div>
        </div>
        <div className="left-details">
          <span className="color-icon">
            <RiDeleteBin6Line size={"30"} />
          </span>
        </div>
      </div>
    </>
  );
}

export default FilmListItem;

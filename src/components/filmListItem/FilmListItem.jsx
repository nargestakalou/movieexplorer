import imageLink from "../../constants/image";
import "./FilmListItem.css";
import { RiDeleteBin6Line } from "react-icons/ri";

function FilmListItem(props) {
  
  return (
    <>
      <div className="container-film-list-item" >
        <div className="right-details" onClick={()=>props.selectHandler(props.filmInfo)}>
          <img src={`${imageLink}w500/${props.filmInfo.poster_path}`} alt="" />
          <div className="info-film">
            <span className="color-name"> {props.filmInfo.title}</span>
            <p className="color-date">
              <span>{props.filmInfo.release_date.split("-",1)}</span>
              <span>{props.filmInfo.poster_path?props.filmInfo.vote_average.toFixed(1):'در حال برگذاری...'}</span>
            </p>
          </div>
        </div>
        <div className="left-details" onClick={()=>props.removeHandler(props.filmInfo.id)}>
          <span className="color-icon">
            <RiDeleteBin6Line size={"35"} />
          </span>
        </div>
      </div>
    </>
  );
}

export default FilmListItem;

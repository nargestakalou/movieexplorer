import ActionButtons from "../actionButtons/ActionButtons";
import GenreItems from "../GenreItems/GenreItems";
import "./FilmDetails.css";
import { IoMdTime } from "react-icons/io";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import imageLink from "../../constants/image";
import { useState } from "react";
import api from "../../api/api";
import genres from "../../constants/genres";
function FilmDetails(props) {
  const [runTime, setRunTime] = useState("");
  const allGenres = genres;
  const selectedGenres = allGenres.filter((genre) =>
    props.selectedFilm.genre_ids.includes(genre.id),
  );

  const actions = [
    {
      id: 2,
      title: "علاقه مندی ها",
      icon: <MdOutlineFavoriteBorder size={"20"} />,
    },
    {
      id: 1,
      title: "بعدا",
      icon: <IoMdTime size={"20"} />,
    },
  ];

  const reqTimeFilmHandler = async () => {
    const response = await api.get(`/movie/${props.selectedFilm.id}`);
    setRunTime(response.data.runtime);
  };
  reqTimeFilmHandler();

  return (
    <div className="container-film-details m-40">
      <div className="film-img-top">
        <img
          src={`${imageLink}w1280/${props.selectedFilm.backdrop_path}`}
          alt=""
        />
      </div>
      <div className="film-details">
        <img
          src={`${imageLink}w500/${props.selectedFilm.poster_path}`}
          alt=""
          className="details-right"
        />
        <div className="details-left">
          <h5 style={{ fontSize: "26px" }}> {props.selectedFilm.title}</h5>
          <p className="details-info">
            <span>{props.selectedFilm.release_date.split("-", 1)}</span>
            <span>دقیقه {runTime}</span>
          </p>
        </div>
        <div className="details-button">
          {selectedGenres.map((item) => (
            <GenreItems key={item.id} {...item} isFilmPage />
          ))}
          <button>{props.selectedFilm.vote_average}</button>
        </div>
        <div className="details-text">
          <p>{props.selectedFilm.overview}</p>
        </div>
        <div className="action-buttons m-40">
          {actions.map((item) => (
            <ActionButtons key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default FilmDetails;

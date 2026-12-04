import ActionButtons from "../actionButtons/ActionButtons";
import GenreItems from "../GenreItems/GenreItems";
import "./FilmDetails.css";
import { IoMdTime } from "react-icons/io";
import { MdOutlineFavoriteBorder } from "react-icons/md";

function FilmDetails() {
  const details = [
    { title: "اکشن" },
    { title: "درام" },
    { title: "امتیاز 5/1" },
  ];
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
  return (
    <div className="container-film-details">
      <div className="film-img-top">
        <img src="" alt="" />
      </div>
      <div className="film-details">
        <img src="" alt="" className="details-right" />
        <div className="details-left">
          <h5 style={{ fontSize: "26px" }}>نام فیلم</h5>
          <p className="details-info">
            <span>2024</span>
            <span>دقیقه 120</span>
          </p>
        </div>
        <div className="details-button">
          {details.map((item) => (
            <GenreItems key={item.title} {...item} isFilmPage />
          ))}
        </div>
        <div className="details-text">
          <p>
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است
          </p>
        </div>
        <div className="action-buttons">
          {actions.map((item) => (
            <ActionButtons key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default FilmDetails;

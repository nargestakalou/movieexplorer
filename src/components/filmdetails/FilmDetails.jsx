import ActionButtons from "../actionButtons/ActionButtons";
import GenreItems from "../GenreItems/GenreItems";
import "./FilmDetails.css";
import { IoMdTime } from "react-icons/io";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import imageLink from "../../constants/image";
import { useState } from "react";
import api from "../../api/api";
import genres from "../../constants/genres";
import Toast from "../toast/Toast";
import { all } from "axios";
function FilmDetails(props) {
  const [runTime, setRunTime] = useState("");
  const [laterList,setLaterList]=useState(localStorage.getItem('laterList')?JSON.parse(localStorage.getItem('laterList')):[])
  const[favList,setFavList]=useState(localStorage.getItem("favList")?JSON.parse(localStorage.getItem('favList')):[])
  const [showToast,setShowToast]=useState(false)
  const[contentToast,setContentToast]=useState('')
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
  const actionsHandler=(activName)=>{
    if (activName==='بعدا') {
      const selectFilmId=props.selectedFilm.id
      const checkId=laterList.find(film=>film.id===selectFilmId)

     if(checkId===undefined){
       const laterFilm={...props.selectedFilm,watchLater:true}
       const allLaterList=[...laterList,laterFilm]
      setLaterList(allLaterList)
      
      localStorage.setItem('laterList',JSON.stringify(allLaterList))
      setShowToast(true)
      setContentToast('به لیست تماشای شما اضافه شد.')
      setTimeout(()=>setShowToast(false),5000)
     }
     else{
      setShowToast(true)
      setContentToast('قبلا به لیست اضافه شده است')
      setTimeout(()=>setShowToast(false),5000)
     }
    }
if (activName==='علاقه مندی ها') {
        const selectFilmId=props.selectedFilm.id
        const checkId=favList.find(film=>film.id===selectFilmId)
        if(checkId===undefined){
          const favFilm={...props.selectedFilm,favoriteFilm:true}
          const allFavList=[...favList,favFilm]
          setFavList(allFavList)
          localStorage.setItem('favList',JSON.stringify(allFavList))
          setShowToast(true)
          setContentToast('به لیست علاقه مندیها اضافه شد')
          setTimeout(()=>setShowToast(false),5000)
        }
        else{
          setShowToast(true)
      setContentToast('قبلا به لیست اضافه شده است')
      setTimeout(()=>setShowToast(false),5000)
        }

}
  }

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
            <ActionButtons key={item.id} {...item} actionsHandler={actionsHandler} />
          ))}
                                  {showToast && <Toast content={contentToast} />}

        </div>
      </div>
      
    </div>
  );
}

export default FilmDetails;

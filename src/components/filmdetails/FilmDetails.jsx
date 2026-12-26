import ActionButtons from "../actionButtons/ActionButtons";
import GenreItems from "../GenreItems/GenreItems";
import "./FilmDetails.css";
import { IoMdTime } from "react-icons/io";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import imageLink from "../../constants/image";
import { useEffect, useState } from "react";
import api from "../../api/api";
import genres from "../../constants/genres";
import Toast from "../toast/Toast";
function FilmDetails(props) {
  const [laterList,setLaterList]=useState(localStorage.getItem('laterList')?JSON.parse(localStorage.getItem('laterList')):[])
  const[favList,setFavList]=useState(localStorage.getItem("favList")?JSON.parse(localStorage.getItem('favList')):[])
  const [showToast,setShowToast]=useState(false)
  const[contentToast,setContentToast]=useState('')
  const[selectedShowFilm,setSelectedShowFilm]=useState(null)
  const[isError,setIsError]=useState(false)
  const allGenres = genres;
  const selectedGenres = allGenres.filter((genre) =>
    selectedShowFilm?.genres?.some(item=>item.id===genre.id),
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
  const toastHandler=(content)=>{
    setShowToast(true)
    setContentToast(content)
    setTimeout(()=>setShowToast(false),5000)
  }
  const actionsHandler=(activName)=>{
    if (activName==='بعدا') {
      const selectFilmId=selectedShowFilm.id
      const checkId=laterList.find(film=>film.id===selectFilmId)

     if(checkId===undefined){
       const laterFilm={...selectedShowFilm,watchLater:true}
       const allLaterList=[...laterList,laterFilm]
      setLaterList(allLaterList)
      
      localStorage.setItem('laterList',JSON.stringify(allLaterList))
      toastHandler('به لیست تماشای شما اضافه شد.')
     }
     else{
      toastHandler('قبلا به لیست اضافه شده است')
     }
    }
if (activName==='علاقه مندی ها') {
        const selectFilmId=selectedShowFilm.id
        const checkId=favList.find(film=>film.id===selectFilmId)
        if(checkId===undefined){
          const favFilm={...selectedShowFilm,favoriteFilm:true}
          const allFavList=[...favList,favFilm]
          setFavList(allFavList)
          localStorage.setItem('favList',JSON.stringify(allFavList))
          toastHandler('به لیست علاقه مندیها اضافه شد')
        }
        else{
      toastHandler('قبلا به لیست اضافه شده است')
        }

}
  }

 
  useEffect(()=>{
    setIsError(false)
     const reqTimeFilmHandler = async () => {
    try {
      const response = await api.get(`/movie/${props.selectedFilm}`);
      let slectedFilmData =response.data
    if (!response.data.overview) {
      const response2=await api.get(`/movie/${props.selectedFilm}`,{params:{language:'en-US'}})
           slectedFilmData={...response.data,overview:response2.data.overview}

    }
    setSelectedShowFilm(slectedFilmData)

    } catch (error) {
      console.error('Something went wrong');
      setIsError(true)
    }
  };
    reqTimeFilmHandler()
  },[props.selectedFilm])

  return (
    <div className="container-film-details m-40">
      
{selectedShowFilm?
<>

      <div className="film-img-top">
        <img
          src={`${imageLink}w1280/${selectedShowFilm.backdrop_path}`}
          alt=""
        />
        
      </div>

      <div className="film-details">
        
        <img
          src={`${imageLink}w500/${selectedShowFilm.poster_path}`}
          alt=""
          className="details-right"
        />
        
        <div className="details-left">
          
          <h5 style={{ fontSize: "26px" }}> {selectedShowFilm.title}</h5>
          <p className="details-info">
            <span>{selectedShowFilm.release_date?selectedShowFilm.release_date.split("-", 1):' نامشخص'}</span>
            <span>دقیقه {selectedShowFilm.runtime}</span>
          </p>

        </div>
        
        <div className="details-button">
          {selectedGenres.map((item) => (
            <GenreItems key={item.id} {...item} isFilmPage />
          ))}
          <button>{selectedShowFilm.vote_average?.toFixed(1)}</button>
        </div>
        <div className="details-text">
          <p>{selectedShowFilm.overview?selectedShowFilm.overview:'توضیحاتی برای این فیلم ثبت نشده است.'}</p>
        </div>
        <div className="action-buttons m-40">
          
          {actions.map((item) => (
            <ActionButtons key={item.id} {...item} actionsHandler={actionsHandler} />
          ))}
                                  {showToast && <Toast content={contentToast} />}

        </div>
      </div>

</>:
<>
{isError ?<p> دریافت فیلم با مشکل مواجه شد.</p>:<p>در حال بارگذاری...</p>}

    </>}
    </div>
  );
}

export default FilmDetails;

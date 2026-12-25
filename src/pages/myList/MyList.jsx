import Container from "react-bootstrap/esm/Container";
import Navbar from "../../components/navbar/Navbar";
import "./MyList.css";
import ButtonsBottom from "../../components/buttonsbottom/ButtonsBottom";
import FilmListItem from "../../components/filmListItem/FilmListItem";
import FilmCard from "../../components/filmCard/FilmCard";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";
import ListTabs from "../../components/listTabs/ListTabs";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Swal from 'sweetalert2'
function MyList() {
  const location = useLocation();
  const activeTab = location.state?.activeTab;
  const [activeBtn, setActiveBtn] = useState(activeTab?activeTab:'favorite');
  const [favoriteFilms, setFavoriteFilms] = useState(
    localStorage.getItem("favList")
      ? JSON.parse(localStorage.getItem("favList"))
      : [],
  );
  const [laterWatchFilms, setLaterWatchFilms] = useState(
    localStorage.getItem("laterList")
      ? JSON.parse(localStorage.getItem("laterList"))
      : [],
  );
  const navigation = useNavigate();
  const changeActionHamdler = (actionBtn) => {
    if (actionBtn === "favorite") {
      setActiveBtn("favorite");
    } else setActiveBtn(actionBtn);
  };

  const showFilmHandler = (film) => {
    const findSelectedfilm = film;
    navigation("/film", { state: findSelectedfilm.id });
  };


const removeItemHandler=(filmId)=>{
  if (activeBtn==='favorite') {
    Swal.fire({
      title:'Are you sure?',
      icon:'warning',
      showCancelButton:true,
      confirmButtonColor:'#7c5ce0',
      cancelButtonColor:'#2c2640',
      confirmButtonText:'Yes, delete it',
      background:'#212529'

    }).then((result)=>{
      if(result.isConfirmed){
   const newFavotiteList=[...favoriteFilms].filter(film=>film.id!==filmId)
   localStorage.setItem('favList',JSON.stringify(newFavotiteList))
   setFavoriteFilms(newFavotiteList)

      }
    })
  }
  else{
     Swal.fire({
      title:'Are you sure?',
      icon:'warning',
      showCancelButton:true,
      confirmButtonColor:'#7c5ce0',
      cancelButtonColor:'#2c2640',
      confirmButtonText:'Yes, delete it',
      background:'#212529',

    }).then((result=>{
      if(result.isConfirmed){
        const newLaterWatch=[...laterWatchFilms].filter(film=>film.id!==filmId)
        localStorage.setItem('laterList',JSON.stringify(newLaterWatch))
setLaterWatchFilms(newLaterWatch)
      }
    }))
  }

}


  useEffect(() => {
    if(activeTab){
      
    setActiveBtn(activeTab);
    }
  }, [location.state?.activeTab]);

  return (
    <>
      <Navbar activeTab={activeBtn} />
      <Container className="p-25" fluid>
        <ListTabs activeTab={activeBtn} onChange={changeActionHamdler} />
        
        <Row className="row-cols-md-1 row-cols-lg-2 row-cols-sm-1 row-cols-1 py-4 g-3 margin-100 ">
          {activeBtn === "favorite"
            ? favoriteFilms.map((film) => (
                <Col key={film.id}>
                  <FilmListItem filmInfo={{ ...film }} 
                  selectHandler={showFilmHandler}
                  removeHandler={removeItemHandler}
                  />
                </Col>
              ))
            : laterWatchFilms.map((film) => (
                <Col key={film.id}>
                  <FilmListItem filmInfo={{ ...film }}
                  selectHandler={showFilmHandler}
                  removeHandler={removeItemHandler}
                  />
                </Col>
              ))}
        </Row>
      </Container>
      <ButtonsBottom />
    </>
  );
}

export default MyList;

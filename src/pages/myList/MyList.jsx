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

function MyList() {
  const location=useLocation()
  const activeTab=location.state?.activeTab
  const[activeBtn,setActiveBtn]=useState(activeTab)
  const [favoriteFilms,setFavoriteFilms]=useState(localStorage.getItem('favList')?JSON.parse(localStorage.getItem('favList')):[])
const [laterWatchFilms,setLaterWatchFilms]=useState(localStorage.getItem('laterList')?JSON.parse(localStorage.getItem('laterList')):[])
const navigation=useNavigate()
const changeActionHamdler=(actionBtn)=>{
  if(actionBtn==='favorite'){
    setActiveBtn('favorite')
    
  }
  else setActiveBtn(actionBtn)
}


const showFilmHandler = (film) => {
    const findSelectedfilm = film;
    navigation("/film", { state: findSelectedfilm });
  };


useEffect(() => {
  setActiveBtn(activeTab)
}, [location.state?.activeTab])


  return (
    <>
      <Navbar activeTab={activeBtn} />
      <Container className="p-25" fluid>
        <ListTabs activeTab={activeBtn} onChange={changeActionHamdler} />
        <Row>
          <Col>
                  <FilmListItem/>

          </Col>
        </Row>
        <Row className="row-cols-md-3 row-cols-lg-4 row-cols-sm-2 row-cols-1 py-4 g-3">
          {activeBtn==='favorite'?
          favoriteFilms.map(film=>
          (
            <Col key={film.id}>
            <FilmCard filmInfo= {{...film}}
            selectHandler={showFilmHandler} />
            </Col>
          )
          ):
         laterWatchFilms.map(film=>
         (
          <Col key={film.id}>
          <FilmCard  filmInfo= {{...film}} 
           selectHandler={showFilmHandler} />
          </Col>
         )
         )
        }

        </Row>
      </Container>
      <ButtonsBottom />
    </>
  );
}

export default MyList;

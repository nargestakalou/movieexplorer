import Container from "react-bootstrap/esm/Container";
import Navbar from "../../components/navbar/Navbar";
import "./MyList.css";
import ButtonsBottom from "../../components/buttonsbottom/ButtonsBottom";
import FilmListItem from "../../components/filmListItem/FilmListItem";
import FilmCard from "../../components/filmCard/FilmCard";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";
import ListTabs from "../../components/listTabs/ListTabs";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function MyList() {
  const location=useLocation()
  const activeTab=location.state?.activeTab
  const [filmsList,setFilmsList]=useState([])
  const [favoriteFilms,setFavoriteFilms]=useState(localStorage.getItem('favList')?JSON.parse(localStorage.getItem('favList')):[])
const [laterWatchFilms,setLaterWatchFilms]=useState(localStorage.getItem('laterList')?JSON.parse(localStorage.getItem('laterList')):[])



  return (
    <>
      <Navbar />
      <Container className="p-25" fluid>
        <ListTabs activeTab={activeTab} />
        <Row>
          <Col>
                  <FilmListItem/>

          </Col>
        </Row>
        <Row className="row-cols-md-3 row-cols-lg-4 row-cols- py-4 g-3">
          {activeTab==='favorite'?
          favoriteFilms.map(film=>
          (
            <Col key={film.id}>
            <FilmCard filmInfo= {{...film}} />
            </Col>
          )
          ):
         laterWatchFilms.map(film=>
         (
          <Col key={film.id}>
          <FilmCard  filmInfo= {{...film}} />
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

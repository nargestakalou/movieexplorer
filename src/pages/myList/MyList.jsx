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
    navigation("/film", { state: findSelectedfilm });
  };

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
        
        <Row className="row-cols-md-2 row-cols-lg-2 row-cols-sm-1 row-cols-1 py-4 g-3 margin-100 ">
          {activeBtn === "favorite"
            ? favoriteFilms.map((film) => (
                <Col key={film.id}>
                  <FilmListItem filmInfo={{ ...film }} 
                  selectHndler={showFilmHandler}
                  />
                </Col>
              ))
            : laterWatchFilms.map((film) => (
                <Col key={film.id}>
                  <FilmListItem filmInfo={{ ...film }}
                  selectHandler={showFilmHandler}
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

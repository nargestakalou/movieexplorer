import Container from "react-bootstrap/esm/Container";
import Navbar from "../../components/navbar/Navbar";
import "./FavoriteFilms.css";
import ButtonsBottom from "../../components/buttonsbottom/ButtonsBottom";
import FavoriteButtons from "../../components/favoriteButtons/FavoriteButtons";
import FilmListItem from "../../components/filmListItem/FilmListItem";
import FilmCard from "../../components/filmCard/FilmCard";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";

function FavoriteFilms() {
  return (
    <>
      <Navbar />
      <Container className="p-25" fluid>
        <FavoriteButtons />
        <Row>
          <Col>
                  <FilmListItem/>

          </Col>
        </Row>
        <Row className="row-cols-md-3 row-cols-lg-4 row-cols- py-4">
          <Col>
          <FilmCard FavoriteFilms/>
          </Col>
        </Row>
      </Container>
      <ButtonsBottom />
    </>
  );
}

export default FavoriteFilms;

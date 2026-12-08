import Container from "react-bootstrap/esm/Container";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";
import HomeNavbar from "../../components/navbar/Navbar";
import SearchBox from "../../components/searchBox/SearchBox";
import "./Home.css";
import ButtonsBottom from "../../components/buttonsbottom/ButtonsBottom";
import GenreButtons from "../../components/genreButtons/GenreButtons";
import FeaturedFilmCard from "../../components/featuredFilmCard/FeaturedFilmCard";
import FilmCard from "../../components/filmCard/FilmCard";
import { useState } from "react";
import ModalSearch from "../../components/modalSearch/ModalSearch";
function Home() {
  const[showModal,setShowModal]=useState(false)
  const openHandler=()=>setShowModal(true)
  const closeHandler=()=>setShowModal(false)
  return (
    <>
      <HomeNavbar openHandler={openHandler} />
      <Container className="p-25" fluid >
        <SearchBox isHomePage />
        <GenreButtons />
        <FeaturedFilmCard />
        <h4 className="sectionTitle mb-3">محبوب ترین ها</h4>
        <Row className="row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 gy-4  gx-3">
          <Col  >
          <FilmCard/>
          </Col>
          <Col>
          <FilmCard/>
          </Col><Col>
          <FilmCard/>
          </Col><Col>
          <FilmCard/>
          </Col>
        </Row>
                <ModalSearch showModal={showModal} closeModal={closeHandler} />

      </Container>
              <ButtonsBottom />

    </>
  );
}

export default Home;

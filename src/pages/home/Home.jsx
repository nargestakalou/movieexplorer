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
function Home() {
  return (
    <>
      <HomeNavbar />
      <Container className="p-25" fluid >
        <SearchBox />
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
      </Container>
              <ButtonsBottom />

    </>
  );
}

export default Home;

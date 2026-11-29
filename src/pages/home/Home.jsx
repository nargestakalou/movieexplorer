import Container from "react-bootstrap/esm/Container";
import HomeNavbar from "../../components/navbar/Navbar";
import SearchBox from "../../components/searchBox/SearchBox";
import "./Home.css";
import ButtonsBottom from "../../components/buttonsbottom/ButtonsBottom";
import GenreButtons from '../../components/genreButtons/GenreButtons'
import FeaturedFilmCard from "../../components/featuredFilmCard/FeaturedFilmCard";
function Home() {
  return (
    <>
      <HomeNavbar />
      <Container className="px-3">
        <SearchBox />
        <GenreButtons/>
        <FeaturedFilmCard/>

        <ButtonsBottom />
      </Container>
    </>
  );
}

export default Home;

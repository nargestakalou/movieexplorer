import "./FilmPage.css";
import Navbar from "../../components/navbar/Navbar";
import SearchBox from "../../components/searchBox/SearchBox";
import Container from "react-bootstrap/esm/Container";
import ButtonsBottom from "../../components/buttonsbottom/ButtonsBottom";
import FilmDetails from "../../components/filmdetails/FilmDetails";
import { useLocation } from "react-router-dom";

function FilmPage() {
  const location=useLocation()
  console.log(location.state);
  
  return (
    <>
      <Navbar />

      <Container fluid className="p-0">
        <FilmDetails selectedFilm={location.state}  />
      </Container>
      <ButtonsBottom />
    </>
  );
}

export default FilmPage;

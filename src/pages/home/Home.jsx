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
import { useEffect, useState } from "react";
import ModalSearch from "../../components/modalSearch/ModalSearch";
import { useNavigate } from "react-router-dom";
import ReactPaginate from "react-paginate";
import api from "../../api/api";
import genres from "../../constants/genres";

function Home() {
  const navigation = useNavigate();
  const openPageHandler = () => navigation("/searchPage");
  const Paginate = ReactPaginate.default || ReactPaginate;
  const [popularMovies, setPopularMovies] = useState([]);
  const [todayMovieShow, setTodayMovieShow] = useState({ genre_ids: [] });
  const [titleFilms, setTitleFilms] = useState(" محبوب ترین ها");
  const [activeBtnGenre, setactiveBtnGenre] = useState("همه");
  const [filmPage, setFilmPage] = useState(0);
  //popular movies handler
  useEffect(() => {
    giveMoviesHandler(0);
  }, []);

  const numberPageHandler = (number) => {
    let numberPage = number.selected;
    giveMoviesHandler(numberPage);
  };

  const giveMoviesHandler = async (numberPage) => {
   try {

     if (activeBtnGenre === "همه") {
      const respon = await api.get(`/movie/popular?page=${numberPage + 1}`);
      const resultsMovie = respon.data.results;
      setPopularMovies(resultsMovie);
    } else {
      const allGenres = genres;
      const findGenreIds = allGenres.find(
        (genre) => genre.name === activeBtnGenre,
      );
      const respons = await api.get(
        `/discover/movie?with_genres=${findGenreIds.id}&page=${numberPage+1}`,
      );
      setPopularMovies(respons.data.results);
    }
            setFilmPage(numberPage);

   } catch (error) {
    console.error('Something went wrong');
    
   }
  };

  // today film

  useEffect(() => {
    numberRandomHandler();
    const timer = setInterval(numberRandomHandler, 300000);
    return () => clearInterval(timer);
  }, []);

  const numberRandomHandler = () => {
    const numberIndexLength = 10000;
    const randomNumber = Math.floor(Math.random() * numberIndexLength);
    const randomPage = Math.floor(randomNumber / 20 + 1);
    const randomIndex = randomNumber % 20;

    todayfilmHandler(randomPage, randomIndex);
  };

  const todayfilmHandler = async (randomPage, randomIndex) => {
 try {
     const todayFilmReq = await api.get(`/movie/popular?page=${randomPage}`);
    const todayFilmArray = todayFilmReq.data.results;

    const todayFilm = todayFilmArray[randomIndex];
    setTodayMovieShow(todayFilm);
 } catch (error) {
  console.error('Something went wrong');
  
 }
  };
  // film page
  const showFilmHandler = (film) => {
    const findSelectedfilm = film;
    navigation("/film", { state: findSelectedfilm.id });
  };

  //genreHandler
  const genreHandler = async (genreName) => {
          setFilmPage(0);

    try {
    if (genreName === "همه") {
      const respons = await api.get(`/movie/popular?page=1`);
      setPopularMovies(respons.data.results);
      setactiveBtnGenre("همه");
      setTitleFilms("محبوب ترین ها");
    } else {
      const allGenres = genres;
      const findGenreIds = allGenres.find((genre) => genre.name === genreName);
      const respons = await api.get(
        `/discover/movie?with_genres=${findGenreIds.id}&page=1`,
      );
      setPopularMovies(respons.data.results);
      setTitleFilms(genreName);
      setactiveBtnGenre(genreName);
    }
    } catch (error) {
      console.error('Something went wrong');
      
    }
  };

  return (
    <>
      <HomeNavbar  />
      <Container className="p-25 home-page" fluid>
        <SearchBox openPage={openPageHandler} isHomePage />
        <GenreButtons
          genreHandler={genreHandler}
          activeGenre={activeBtnGenre}
        />
        <FeaturedFilmCard
          todayFilm={todayMovieShow}
          showHandler={showFilmHandler}
        />
        <h3 className="sectionTitle "> {titleFilms} </h3>
        <Row className="row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 gy-4  gx-3">
          {popularMovies.map((movie) => (
            <Col key={movie.id}>
              <FilmCard
                filmInfo={{ ...movie }}
                selectHandler={showFilmHandler}
              />
            </Col>
          ))}
        </Row>

        <Paginate
          nextLabel="next >"
          previousLabel="< previous "
          breakLabel="..."
          pageCount={100}
          className="pagination justify-content-center "
          pageClassName="page-item"
          previousClassName="page-item"
          nextClassName="page-item"
          breakClassName="page-item"
          nextLinkClassName="page-link"
          previousLinkClassName="page-link"
          breakLinkClassName="page-link"
          pageLinkClassName="page-link"
          disabledLinkClassName="disabled"
          activeLinkClassName="active"
          onPageChange={numberPageHandler}
          forcePage={filmPage}
        />
      </Container>
      <ButtonsBottom />
    </>
  );
}

export default Home;

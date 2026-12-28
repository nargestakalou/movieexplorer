import { useNavigate } from "react-router-dom";


function useFilmDetails(){
    const navigation=useNavigate()
      const showFilmHandler = (film) => {
    const findSelectedfilm = film;
    navigation("/film", { state: findSelectedfilm.id });
  };
return showFilmHandler
}
export default useFilmDetails
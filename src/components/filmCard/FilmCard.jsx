import './FilmCard.css'
import Card from 'react-bootstrap/Card';
import { CiStar } from "react-icons/ci";


function FilmCard(props){
    return(

        <Card className={props.FavoriteFilms?'filmCard responsive':'filmCard'}>
          <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Siebenpunkt-Marienk%C3%A4fer_%28Coccinella_septempunctata%29_auf_Bl%C3%BCte_im_FFH-Gebiet_%22Viernheimer_Waldheide_und_angrenzende_Fl%C3%A4chen%22.jpg/1920px-Siebenpunkt-Marienk%C3%A4fer_%28Coccinella_septempunctata%29_auf_Bl%C3%BCte_im_FFH-Gebiet_%22Viernheimer_Waldheide_und_angrenzende_Fl%C3%A4chen%22.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20220514113924" alt="" className="img-top-film" />
          <div className="body-film-card">
            <p className='title-film-card'>نام فیلم</p>
            <p className='text-film-card'>
              <span > <CiStar size={'20'}/> </span>
              <span className='px-1'>7/9</span>
            </p>
          </div>


        </Card>

    )
}


export default FilmCard
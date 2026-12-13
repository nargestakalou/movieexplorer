import imageLink from '../../constants/image';
import './FeaturedFilmCard.css'
import Card from 'react-bootstrap/Card';
import genres from '../../constants/genres';

function FeaturedFilmCard(props){
    const allGenres=genres

const selectedGenres=allGenres.filter(genre=>
   ( props.todayFilm.genre_ids.includes(genre.id))
)


    return(
        <div className="containerFeaturedFilm" onClick={()=>props.showHandler(props.todayFilm)}>
        <Card>
             <Card.Img src={`${imageLink}w1280/${props.todayFilm.backdrop_path}`} alt=" " />
      <Card.ImgOverlay>
        <Card.Title>{props.todayFilm.title} </Card.Title>
        <Card.Text>
            <span>امتیاز  {props.todayFilm.backdrop_path?props.todayFilm.vote_average.toFixed(1):'در حال بارگذاری...'}    </span>
           
           {selectedGenres.map(genre=>(
            <span className='px-1' key={genre.id} >{genre.name}</span>
           ))}
            
        </Card.Text>
      </Card.ImgOverlay>


        </Card>
    </div>

    )
}


export default FeaturedFilmCard
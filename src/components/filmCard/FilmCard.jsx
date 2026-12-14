import './FilmCard.css'
import Card from 'react-bootstrap/Card';
import { CiStar } from "react-icons/ci";
import imageLink from '../../constants/image';

function FilmCard(props){
    return(

        <Card className={props.MyList?'filmCard responsive':'filmCard'} onClick={()=>props.selectHandler(props.filmInfo)}>
          <img src= {`${imageLink}w500/${props.filmInfo.poster_path}`}   alt="" className="img-top-film" />
          <div className="body-film-card">
            <p className='title-film-card'>{props.filmInfo.title} </p>
            <p className='text-film-card'>
              <span > <CiStar size={'20'}/> </span>
              <span className='px-1'>{props.filmInfo.poster_path?props.filmInfo.vote_average.toFixed(1):'در حال برگذاری...'}</span>
            </p>
          </div>


        </Card>

    )
}


export default FilmCard
import './FeaturedFilmCard.css'
import Card from 'react-bootstrap/Card';


function FeaturedFilmCard(){


    return(
        <div className="containerFeaturedFilm">
        <Card>
             <Card.Img src="holder.js/100px270" alt=" " />
      <Card.ImgOverlay>
        <Card.Title>فیلم ویژه روز</Card.Title>
        <Card.Text>
            <span>امتیاز  8/4   . </span>
            <span>علمی تخیلی  </span>
            
        </Card.Text>
      </Card.ImgOverlay>


        </Card>
    </div>

    )
}


export default FeaturedFilmCard
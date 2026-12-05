import './FavoriteButtons.css'
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';

function FavoriteButtons(){
    return(
        <>
        <ButtonGroup className='fav-buttons' >
        <Button>علافه مندی ها</Button>
        <Button>تماشای بعدا</Button>
      </ButtonGroup>
        
        </>
    )
}


export default FavoriteButtons
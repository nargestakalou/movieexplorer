import './FilmPage.css'
 import Navbar from '../../components/navbar/Navbar'
import SearchBox from '../../components/searchBox/SearchBox'
import Container from 'react-bootstrap/esm/Container'
import ButtonsBottom from '../../components/buttonsbottom/ButtonsBottom'
import FilmDetails from '../../components/filmdetails/FilmDetails'

function FilmPage(){
    return(
        <>
        <Container>
            <Navbar/>
        <FilmDetails/>
        </Container>    
            <ButtonsBottom/>
</>
    )
}

export default FilmPage
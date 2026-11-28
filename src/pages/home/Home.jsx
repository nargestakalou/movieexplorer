import Container from 'react-bootstrap/esm/Container'
import HomeNavbar from '../../components/navbar/Navbar'
import SearchBox from '../../components/searchBox/SearchBox'
import './Home.css'



function Home(){
    return(
        <>
        <HomeNavbar/>
        <Container className='px-3'>
         <SearchBox/>

        </Container>
        </>
    )
}

export default Home
import { Container } from 'react-bootstrap'
import SearchBox from '../../components/searchBox/SearchBox'
import './SearchPage.css'
import ReacentSearches from '../../components/recentSearches/RecentSearches'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'


function SearchPage(){

const navigate=useNavigate('/searchPage')
const [isClosing,setIsClosing]=useState(false)
    const closeHandler=()=>{
        setIsClosing(true)
        setTimeout(()=>{
            navigate('/')
        },400)
    }




    return(
        <>
        <Container fluid className={`p-25 py-4 search-page ${isClosing?'slide-up':''} `} > 
            <div className="search-nav">
                <SearchBox/>
                <button onClick={closeHandler}>لغو</button>
            </div>
            <ReacentSearches/>


        </Container>


        </>
    )
}


export default SearchPage
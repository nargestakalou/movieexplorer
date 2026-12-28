import { useState ,useEffect} from "react";
import api from "../api/api";

function useSearch(){

   const [searchValue, setSearchValue] = useState("");
  const [searchResultFilms,setSearchResultFilms]=useState([])
    const [closeRecent, setCloseRecent] = useState(false);
const searchHandler=(e)=>{


   

if(e.target.value.trim()===''){
    setCloseRecent(false)
    setSearchValue('')
    setSearchResultFilms([])
}
else{
    setCloseRecent(true)
    const searchValueType=e.target.value.trim()
    setSearchValue(searchValueType)
}
}
   const resetSearch = () => {
    setSearchValue('')
    setSearchResultFilms([])
    setCloseRecent(false)
    
    
  };
      useEffect(()=>{
        const searchReq=async(searchValue)=>{
 try {
   const response =await api.get(`/search/movie?query=${encodeURIComponent(searchValue)}`)
const resultSearchFilms=response.data.results  
setSearchResultFilms(resultSearchFilms)
  
 } catch (error) {
  console.error('Something went wrong');
 }

}
 if(searchValue!==''){
   const timer=setTimeout(()=>searchReq(searchValue),500)
  return ()=>clearTimeout(timer)
 }
 

},[searchValue])




  const onSearchHandler=(resentSearch)=>{
  
  setSearchValue(resentSearch)
  setCloseRecent(true)
}


return {searchHandler,closeRecent,searchValue,searchResultFilms,onSearchHandler,resetSearch}

}


export default useSearch

import { useState } from "react"


function useHistory(){


      const[historySearch,setHistorySearch]=useState(localStorage.getItem('history')?JSON.parse(localStorage.getItem('history')):[])
    
     const historyHandler=(e)=>{
    const searchInput=e.target.value.trim()
    if(searchInput!==''){
     if(!historySearch.slice(-5).some(value=>value.title===searchInput)){
       const historieSearch=[
      ...historySearch,
      {id:crypto.randomUUID(),
        title:e.target.value.trim()

      }

    ]
     localStorage.setItem('history',JSON.stringify(historieSearch))
    setHistorySearch(historieSearch)
     }
    }
   
  }
  return {historyHandler,historySearch}

}
export default useHistory
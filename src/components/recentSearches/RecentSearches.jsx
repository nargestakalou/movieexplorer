import RecentItems from '../recentItems/RecentItems'
import './ReacentSearches.css'

function ReacentSearches(props){
   
    return(
        <>
        <div className="container-recent-search">
            <p>جستجوهای اخیر</p>
          {
            props.result.map(item=>(
                <RecentItems key={item.id} onSearch={props.onSearch} {...item} />
            ))
          }
        </div>

        </>
    )
}

export default ReacentSearches
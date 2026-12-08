import RecentItems from '../recentItems/RecentItems'
import './ReacentSearches.css'

function ReacentSearches(){
    const searchItems=[
        {
            id:1,
            title:"جوکر"
        },
        {
            id:2,
            title:'lucy'
        },
        {
            id:3,
            title:'pain'
        },
        {
            id:4,
            title:'زوتوپیا'
        }
    ]
    return(
        <>
        <div className="container-recent-search">
            <p>جستجوهای اخیر</p>
          {
            searchItems.map(item=>(
                <RecentItems key={item.id} {...item} />
            ))
          }
        </div>

        </>
    )
}

export default ReacentSearches
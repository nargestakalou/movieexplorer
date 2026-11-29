import './GenreButtons.css'
import GenreItems from '../GenreItems/GenreItems'



function GenreButtons(){
    const itemsGenre=[
        {
            id:1,
            title:'همه'
        },
          {
            id:2,
            title:'کمدی'
        },
          {
            id:3,
            title:'درام'
        },
         {
            id:4,
            title:'اکشن'
        },

    ]
    return(
        <div className="containerBtnGenre">
            {
                itemsGenre.map(item=>(
                    <GenreItems key={item.id} {...item} />
                ))
            }

        </div>
    )
}


export default GenreButtons
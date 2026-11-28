import './GenreButtons.css'
import GenreItems from '../GenreItems/GenreItems'



function GenreButtons(){
    const itemsGenre=[
        {
            id:1,
            title:'درام'
        },
          {
            id:2,
            title:'اکشن'
        },
          {
            id:3,
            title:'کمدی'
        },
         {
            id:4,
            title:'همه'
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
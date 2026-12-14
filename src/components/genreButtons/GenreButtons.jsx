import './GenreButtons.css'
import GenreItems from '../GenreItems/GenreItems'



function GenreButtons(props){
    const itemsGenre=[
        {
            id:1,
            name:'همه'
        },
          {
            id:2,
            name:'کمدی'
        },
          {
            id:3,
            name:'درام'
        },
         {
            id:4,
            name:'اکشن'
        },

    ]




    return(
        <div className="containerBtnGenre">
            {
                itemsGenre.map(item=>(
                    <GenreItems key={item.id} {...item} genreHandler={props.genreHandler} activeGenre={props.activeGenre} />
                ))
            }

        </div>
    )
}


export default GenreButtons
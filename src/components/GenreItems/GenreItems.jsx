import './GenreItems.css'

function GenreItems(props){
    
    
    return(
        <button className={props.activeGenre===props.name?'activeGenre':''}  onClick={()=>props.genreHandler(props.name)}>
            <span className={props.isFilmPage?'font':''}>{props.name}</span>
        </button>

    )
}


export default GenreItems
import './GenreItems.css'

function GenreItems(props){
    console.log(props.name);
    console.log(props.activeGenre);
    
    
    return(
        <button className={props.activeGenre===props.name?'activeGenre':''}  onClick={()=>props.genreHandler(props.name)}>
            <span className={props.isFilmPage?'font':''}>{props.name}</span>
        </button>

    )
}


export default GenreItems
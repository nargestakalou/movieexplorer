import './GenreItems.css'

function GenreItems(props){
    return(
        <button>
            <span className={props.isFilmPage?'font':''}>{props.name}</span>
        </button>

    )
}


export default GenreItems
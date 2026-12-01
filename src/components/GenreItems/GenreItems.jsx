import './GenreItems.css'

function GenreItems(props){
    return(
        <button>
            <span className={props.isFilmPage?'font':''}>{props.title}</span>
        </button>

    )
}


export default GenreItems
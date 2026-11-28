import './ButtonsItem.css'


function ButtonsItem(props){
    return(
          <button>
          <span>
            {props.icon}
          </span>
          <span>{props.title}</span>
        </button>

    )
}

export default ButtonsItem
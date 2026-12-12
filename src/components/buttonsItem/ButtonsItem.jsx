import { NavLink } from 'react-router-dom'
import './ButtonsItem.css'


function ButtonsItem(props){
    return(
         <NavLink to={props.link}
         className={({isActive})=>isActive?'btn-nav-bottom active':'btn-nav-bottom'}
         >
          <span className='px-1 py-1'>
            {props.icon}
          </span>
          <span>{props.title}</span>
         </NavLink>
    )
}

export default ButtonsItem
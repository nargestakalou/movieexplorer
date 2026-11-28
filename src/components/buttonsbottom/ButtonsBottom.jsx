import ButtonsItem from "../buttonsItem/ButtonsItem";
import "./ButtonsBottom.css";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import { SlHome } from "react-icons/sl";

function ButtonsBottom() {
    const buttonItems=[
    {
      id:1,
      icon:<IoIosSearch size={'25'}/>,
      title:'جستجو'

    },
        {
      id:2,
      icon:<MdOutlineFavoriteBorder size={'25'}/>,
      title:'من'

    },
    {
      id:3,
      icon:<SlHome size={'25'}/>,
      title:'خانه'
    }


  ]

  return (
    
    <div className="boxContainer">
            <div className="containerButtons">
       {buttonItems.map(item=>(
        <ButtonsItem key={item.id}  {...item}/>
       ))}
        
      </div>

    </div>
    
  );
}

export default ButtonsBottom;

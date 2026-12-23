import './RecentItems.css'
import { RxCountdownTimer } from "react-icons/rx";
import { IoCloseSharp } from "react-icons/io5";


function RecentItems(props){
    return(
          <div className="recent-item" onClick={()=>props.onSearch(props.title)}>
                <div className="right-info">
                    <span className='icon-color'> <RxCountdownTimer size={'20'} /> </span>
                    <span className='title-item'>{props.title}</span>
                </div>
                <span className='icon-color'>
                    <IoCloseSharp size={'20'} />
                </span>
            </div>
    )
}

export default RecentItems
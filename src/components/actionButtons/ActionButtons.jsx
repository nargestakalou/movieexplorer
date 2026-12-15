import './ActionButtons.css'

function ActionButtons(props){
    return(
        <button className={props.title==='علاقه مندی ها'?'action-btn fav':'action-btn' } onClick={()=>props.actionsHandler(props.title)}>
            <span className='px-2'>{props.icon}</span>
            <span>{props.title}</span>

        </button>
    )
}


export default ActionButtons
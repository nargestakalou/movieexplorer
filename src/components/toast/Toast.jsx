import './Toast.css'


function Toast(props){
    
    return(
        <div className="container-toast">
            <p>{props.content}</p>
        </div>

    )
}

export default Toast
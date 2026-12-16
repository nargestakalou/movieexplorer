import './ListTabs.css'
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';

function ListTabs(props){
    return(
        <>
        <ButtonGroup className='list-buttons' >
        <Button className={props.activeTab==='favorite' ?'active':''}>علاقه مندی ها</Button>
        <Button className={props.activeTab==='watchLater' ?'active':''}>تماشای بعدا</Button>
      </ButtonGroup>
        
        </>
    )
}


export default ListTabs
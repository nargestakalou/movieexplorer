import './ListTabs.css'
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';

function ListTabs(){
    return(
        <>
        <ButtonGroup className='list-buttons' >
        <Button>علافه مندی ها</Button>
        <Button>تماشای بعدا</Button>
      </ButtonGroup>
        
        </>
    )
}


export default ListTabs
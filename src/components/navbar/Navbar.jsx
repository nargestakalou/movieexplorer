import './Navbar.css'
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { MdOutlineLocalMovies } from "react-icons/md";
import {  NavLink, useLocation } from 'react-router-dom';
import { IoIosSearch } from "react-icons/io";
import { GoBell } from "react-icons/go";
import { useState } from 'react';
import ModalSearch from '../modalSearch/ModalSearch';


function HomeNavbar(props){

const[showModal,setShowModal]=useState(false)
  const openHandler = () => setShowModal(true);
  const closeHandler = () => setShowModal(false);

const location =useLocation()
const activeTab=props.activeTab?props.activeTab:location.state?.activeTab

    return(
        <>
         <Navbar expand="md" className='bg-nav text-nav' style={{direction:'rtl',paddingBottom:'10px'}}>
      <Container fluid>
        <Navbar.Brand  className='text-nav'>
            <span><MdOutlineLocalMovies size={30}/></span>
            <span>Movie Explorer</span>
           
        </Navbar.Brand>
                      <div className='nav-bell'><GoBell size={'25'}/></div>

          <Nav
            className=" my-2 my-lg-0"
          >
             
            

           <NavLink to={'/'} >خانه</NavLink>
           <NavLink state={{activeTab:'favorite'}} className={activeTab==='favorite'?'active':'inactive'} to={'/mylist'}  >علاقه مندی ها</NavLink>
           <NavLink state={{activeTab:'watchLater'}} className={activeTab==='watchLater'?'active':'inactive'} to={'/mylist'} >تماشای بعدا</NavLink>
          </Nav>
          <Form className="d-flex bg-search position showNav" onClick={openHandler}>
            <IoIosSearch size={'30'}  className='icon-search'/>
            <Form.Control
              type="search"
              placeholder="جستجوی فیلم یا سریال"
              className="me-2"
              aria-label="Search"
            />

          </Form>
      </Container>
      <ModalSearch showModal={showModal}  colseModal={closeHandler} />
    </Navbar>
        
        </>
    )
}

export default HomeNavbar
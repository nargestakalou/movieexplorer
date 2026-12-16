import Container from "react-bootstrap/esm/Container";
import Navbar from "../../components/navbar/Navbar";
import "./MyList.css";
import ButtonsBottom from "../../components/buttonsbottom/ButtonsBottom";
import FilmListItem from "../../components/filmListItem/FilmListItem";
import FilmCard from "../../components/filmCard/FilmCard";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";
import ListTabs from "../../components/listTabs/ListTabs";
import { useLocation } from "react-router-dom";

function MyList() {
  const location=useLocation()
  const activeTab=location.state?.activeTab
  return (
    <>
      <Navbar />
      <Container className="p-25" fluid>
        <ListTabs activeTab={activeTab} />
        <Row>
          <Col>
                  <FilmListItem/>

          </Col>
        </Row>
        <Row className="row-cols-md-3 row-cols-lg-4 row-cols- py-4">
          <Col>
          </Col>
        </Row>
      </Container>
      <ButtonsBottom />
    </>
  );
}

export default MyList;

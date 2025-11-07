import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

function LayoutPublic({ children }) {
    return (
        <>
            <Navbar bg="dark" variant="dark" expand="lg">
                <Container>
                    <Navbar.Brand as={Link} to="/">Bazar Universal</Navbar.Brand>
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                        <Nav.Link as={Link} to="/sales">Compras</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>
            <Container>{children}</Container>
        </>
    );
}

export default LayoutPublic;

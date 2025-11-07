import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { Container, Card, Row, Col } from "react-bootstrap";

function Sales() {
    const [sales, setSales] = useState([]);

    useEffect(() => {
        const fetchSales = async () => {
            const querySnapshot = await getDocs(collection(db, "compras"));
            setSales(querySnapshot.docs.map((doc) => doc.data()));
        };
        fetchSales();
    }, []);

    return (
        <Container className="mt-4">
            <h2>Compras Registradas</h2>
            <Row>
                {sales.map((s, index) => (
                    <Col key={index} md={4} className="mb-3">
                        <Card>
                            <Card.Body>
                                <Card.Title>{s.title}</Card.Title>
                                <Card.Text>
                                    <strong>Categoría:</strong> {s.category}
                                </Card.Text>
                                <Card.Text>
                                    <strong>Precio:</strong> ${s.price}
                                </Card.Text>
                                <Card.Text>
                                    <small>{new Date(s.date).toLocaleString()}</small>
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default Sales;

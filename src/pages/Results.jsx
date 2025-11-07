import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import productsData from "../../products1.json";
import { Card, Button, Container, Row, Col } from "react-bootstrap";

function Results() {
    const location = useLocation();
    const query = new URLSearchParams(location.search).get("search");
    const [results, setResults] = useState([]);

    useEffect(() => {
        if (query) {
            const filtered = productsData.products.filter((p) =>
                p.title.toLowerCase().includes(query.toLowerCase())
            );
            setResults(filtered);
        }
    }, [query]);

    return (
        <Container className="mt-4">
            <h3>Resultados para: "{query}"</h3>
            <p>{results.length} productos encontrados</p>
            <Row>
                {results.map((product) => (
                    <Col key={product.id} md={4} className="mb-4">
                        <Card>
                            <Card.Img variant="top" src={product.thumbnail} />
                            <Card.Body>
                                <Card.Title>{product.title}</Card.Title>
                                <Card.Text>{product.description}</Card.Text>
                                <Card.Text>
                                    <strong>Precio:</strong> ${product.price}
                                </Card.Text>
                                <Link to={`/item/${product.id}`}>
                                    <Button variant="info">Ver detalles</Button>
                                </Link>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default Results;

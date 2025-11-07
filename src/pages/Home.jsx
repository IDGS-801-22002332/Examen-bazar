import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Form, Button } from "react-bootstrap";

function Home() {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (search.trim() !== "") {
            navigate(`/items?search=${search}`);
        }
    };

    return (
        <Container className="mt-5 text-center">
            <h1>Bazar Universal</h1>
            <Form onSubmit={handleSubmit} className="mt-4">
                <Form.Control
                    type="text"
                    placeholder="Buscar producto..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <Button className="mt-3" variant="primary" type="submit">
                    Buscar
                </Button>
            </Form>
        </Container>
    );
}

export default Home;

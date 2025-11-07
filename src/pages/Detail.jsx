import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import productsData from "../../products1.json";
import { Card, Button, Container } from "react-bootstrap";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";

function Detail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = productsData.products.find((p) => p.id === parseInt(id));
    const [loading, setLoading] = useState(false);

    const handleBuy = async () => {
        setLoading(true);
        try {
            await addDoc(collection(db, "compras"), {
                title: product.title,
                price: product.price,
                category: product.category,
                date: new Date().toISOString(),
            });
            alert("Compra registrada correctamente ✅");
            navigate("/sales");
        } catch (error) {
            console.error("Error al guardar la compra:", error);
        } finally {
            setLoading(false);
        }
    };

    if (!product) return <h3>Producto no encontrado</h3>;

    return (
        <Container className="mt-4">
            <Card>
                <Card.Img variant="top" src={product.images[0]} />
                <Card.Body>
                    <Card.Title>{product.title}</Card.Title>
                    <Card.Text>{product.description}</Card.Text>
                    <Card.Text>
                        <strong>Marca:</strong> {product.brand}
                    </Card.Text>
                    <Card.Text>
                        <strong>Precio:</strong> ${product.price}
                    </Card.Text>
                    <Button variant="success" onClick={handleBuy} disabled={loading}>
                        {loading ? "Comprando..." : "Comprar"}
                    </Button>
                </Card.Body>
            </Card>
        </Container>
    );
}

export default Detail;

import { useParams } from "react-router";
import Container from 'react-bootstrap/Container'

export default function ProductPage() {

    const { id } = useParams<{id: string}>()

    return (
        <>
        <Container>
            <h1>Detalle producto "{id}"</h1>
        </Container>
        </>
    )
}
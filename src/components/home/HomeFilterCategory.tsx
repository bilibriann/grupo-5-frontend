import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export default function HomeFilterCategory() {
    return (
        <div className='container-home-filter-category'>
            <h1>Revisa nuestras categorías</h1>
            <Container>
                <Row className='mt-3 mb-2'>
                    <Col>
                        <select>
                            <option value="">Tipo de experiencia</option>
                            <option value="relajacion">Relajación</option>
                            <option value="concentracion">Concentración</option>
                            <option value="creatividad">Creatividad</option>
                            <option value="coordinacion">Coordinación física</option>
                        </select>
                    </Col>
                    <Col>
                        <select>
                            <option value="">Cantidad de jugadores</option>
                            <option value="individual">Individual</option>
                            <option value="pareja">Pareja</option>
                            <option value="grupal">Grupal</option>
                        </select>
                    </Col>
                    <Col>
                        <select>
                            <option value="">Complejidad</option>
                            <option value="basico">Básico</option>
                            <option value="medio">Medio</option>
                            <option value="avanzado">Avanzado</option>
                        </select>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}
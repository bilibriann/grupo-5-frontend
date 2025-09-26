import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'

export default function FiltersNav() {
    return (
        <>
        <Container className='main-filters'>
            <h1>Catálogo</h1>
            <Row>
                <Col>
                    <ul className='list-btns-filter'>
                        <li>
                            {/*Botón enduro por mientras, luego lo separo como componente. */}
                            <button className='btn-filter'>
                                <i className="bi bi-filter"></i>
                                <span>Filtros (0)</span>
                            </button>
                        </li>
                        <li>
                            {/*Botón enduro por mientras, luego lo separo como componente. */}
                            <button className='btn-filter'>
                                <i className="bi bi-arrow-down-up"></i>
                                <span>Ordenar por: (0)</span>
                            </button>
                        </li>
                    </ul>
                </Col>
                <Col className='d-flex justify-content-end'>
                    {/*Botón enduro por mientras, luego lo separo como componente. */}
                    <button className='btn-filter'>
                        <span>Vistas</span>
                        <i className="bi bi-grid"></i>
                        <i className="bi bi-grid-3x3-gap"></i>
                    </button>
                </Col>
            </Row>
        </Container>
        </>
    )
}
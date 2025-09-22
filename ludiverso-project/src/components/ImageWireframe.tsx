import BoxImage from '../assets/wireframe-img.svg'

type Props = {
    widthLg: string
    widthXs: string
}

export default function ImageWireframe(props: Props) {
    return (
        <>
        <div className="box-img-wireframe">
            <img className='d-none d-md-block' width={props.widthLg} src={BoxImage} alt="Wireframe image desktop" />
            <img className='d-block d-md-none' width={props.widthXs} src={BoxImage} alt="Wireframe image mobile" />
        </div>
        </>
    )
}
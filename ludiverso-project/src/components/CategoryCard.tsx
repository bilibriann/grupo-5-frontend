import {Link} from "react-router"

type HomeCategoryCardProps = {
    image: string,
    nameAlt: string,
    href: string
}

export default function CategoryCards({image, nameAlt, href}: HomeCategoryCardProps) {
    return (
        <>
        <Link to={href} className="box-category">
            <img 
                src={image} 
                alt={nameAlt}
            />
        </Link>
        </>
    )
}
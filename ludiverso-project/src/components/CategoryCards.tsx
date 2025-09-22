type HomeCategoryCardProps = {
    image: string,
    nameAlt: string,
    href: string
}

export default function CategoryCards({image, nameAlt, href}: HomeCategoryCardProps) {
    return (
        <>
        <a href={href} className="box-category">
            <img 
                src={image} 
                alt={nameAlt}
            />
        </a>
        </>
    )
}
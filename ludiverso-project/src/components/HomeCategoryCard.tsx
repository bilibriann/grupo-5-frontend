type HomeCategoryCardProps = {
    image: string,
    nameAlt: string,
    onClick?: () => void
}

export default function HomeCategoryCard({image, nameAlt, onClick}: HomeCategoryCardProps) {
    return (
        <>
        <div onClick={onClick} className="box-category">
            <img 
                src={image} 
                alt={nameAlt}
            />
        </div>
        </>
    )
}
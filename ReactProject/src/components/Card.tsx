

interface CardProp {
    name: string;
    price: number;
    isSpecial?: boolean;
}


const Card = ({ name, price, isSpecial = false }: CardProp) => {
    return (
        <article>
            <h2>{name} {isSpecial && <span>⭐</span>}</h2>
            <h2>{price}</h2>


        </article>
    )
}

export default Card
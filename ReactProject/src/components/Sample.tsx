
import type { sample } from "../types.ts"
import Counter from './Counter.tsx';

interface sampleListProps {
    items: sample[];
}

const Sample = ({ items }: sampleListProps) => {
    return (
        <div>
            {items.map((el) => (

                <Counter
                    key={el.id}
                    name={el.name}
                    price={el.price}
                />
            ))}

        </div>
    )
}

export default Sample
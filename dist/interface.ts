interface Product {
    size: number,
    price: number,
    readonly id: string
}

const p1: Product = {
    size: 10,
    price: 20,
    id: " id"
}

interface Shop {
    readonly id: number;
    name: string;
}

const s: Shop = { id: 1, name: "sho1" }

interface Dic {

    (price: number): number
}

const apply: Dic = (p) => p * 2;


interface Machine {
    start(): void;
    stop(): void;
}


const machine: Machine = {
    start() {
        console.log("Start");
        
    },
    stop() {
        console.log("stop");
        
    }

}


interface Rating{
    [flev :string]:number
}

const rating:Rating={
    masala:4.5,
    ginger:4.5,
}

interface A{a:string}
interface B{b:string}

interface C extends A, B {}


function wrap<T>(item: T): T[] {
    return [item]
}

wrap("a");
wrap(1);
wrap({ a: 'b' });


function pair<A, B>(a: A, b: B): [A, B] {
    return [a, b]
}


interface Box<T> {
    content: T
}
const stringBox: Box<string> = {
    content: "hello"
}

const numberBox: Box<number> = {
    content: 123
}

const booleanBox: Box<boolean> = {
    content: true
}


interface ApiPromise<T> {
    status: number,
    data: T
}



const res: ApiPromise<{ flav: string }> = {
    status: 200,
    data: { flav: "abc" }
}
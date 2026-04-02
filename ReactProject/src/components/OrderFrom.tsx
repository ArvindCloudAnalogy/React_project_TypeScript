import { useState } from "react";

interface OrderFormProps{
    onSubmit(order:{name:string; cups:number }):void
}
const OrderFrom = ({onSubmit}:OrderFormProps) => {
const [name, setName] = useState<string>("P1");
const [cups, setCups] = useState<number>(1);

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({ name, cups });
  };

  return (
    <form 
    onSubmit={handleSubmit}
    >
        <label htmlFor="product">Product</label>
        <input type="text"
        value={name}
         onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{
            setName(e.target.value)

         }}
       
         />
         <label htmlFor="cups">Cups</label>
      <input
        type="number"
        value={cups}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setCups(Number(e.target.value || 0))
        }
      />

      <button
      type="submit">
        Submit
      </button>



    </form>
  )
}

export default OrderFrom
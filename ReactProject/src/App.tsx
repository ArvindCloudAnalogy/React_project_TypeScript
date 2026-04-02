import './App.css'
import Card from './components/Card.tsx'
import Card2 from './components/Card2.tsx'
import OrderFrom from './components/OrderFrom.tsx'
import Sample from './components/Sample.tsx'
import type { sample } from './types.ts'



const menu: sample[] = [
  {
    id: 1,
    name: "P1",
    price: 100
  },
  {
    id: 2,
    name: "P2",
    price: 200
  },
  {
    id: 3,
    name: "P3",
    price: 300
  },
  {
    id: 4,
    name: "P4",
    price: 400
  }
]


function App() {


  return (
    <>
      <div>
        <h1>Vite + React</h1>
        <Card
          name="headFone"
          price={15000} />

          <Sample
          items={menu}/>

          <OrderFrom
          onSubmit={(order)=>{
            console.log("placed",order.name,order.cups);
            
          }}
          />

          <Card2
          title='Card 2'
          footer={<button>Order Now</button>}
          />


      </div>


    </>
  )
}

export default App

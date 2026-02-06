import { useDispatch } from "react-redux"
import { addToProduct, increment } from "./redux/action/productaction"
import Products from "./Products"
function App() {
 
const dispatch = useDispatch()

  const handleControl = () => {
    dispatch(addToProduct({
      id: 1,
      product: "oppo"
    }))
  }
  
  const Increment = () => {
    dispatch(increment())
    console.log(increment())
  } 

  return (
    <>
   
   <button onClick={handleControl}>CLICK</button>
   <button onClick={Increment}>INCREMENT</button>
   <Products />
    </>
  )
}
export default App


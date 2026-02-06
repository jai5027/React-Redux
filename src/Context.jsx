import { createContext, useContext } from "react";

const MyContext = createContext()

const Provide = ({children}) => {

    const maal = {
        name: "JAI",
        age: 22,
        add: "kota"
    }

    return (
<MyContext.Provider value={maal}>
    {children}
</MyContext.Provider>
    )
}

const Send = () => {
    return  useContext(MyContext)
}


export { MyContext, Provide, Send }
import { Children, createContext, useContext } from "react";

const MyContext = createContext(0)

const useMyContext = () => {
    return useContext(MyContext)
}

const MyContextProvider = ({Children}) => {
    return (
        <MyContext.Provider value={"Hello"}>
            {Children}
        </MyContext.Provider>
    )
}

export {MyContextProvider,useMyContext}
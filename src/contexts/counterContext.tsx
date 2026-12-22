/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";




type CounterContextType = {
    counter: number;
    setCounter: Dispatch<SetStateAction<number>>;
};
type CounterContextProviderProps = {
    children: ReactNode;
};



export const counterContext = createContext<CounterContextType>({
    counter: 0,
    setCounter: () => {}
}
);


export function CounterContextProvider({ children }: CounterContextProviderProps) {
    const [counter, setCounter] = useState(0);

    return (
        <counterContext.Provider value={{ counter, setCounter }}>
            {children}
        </counterContext.Provider>
    )
}






'use client';
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../GlobalRedux/Features/Counter/counterSlice";
import { setPageNameType } from "../GlobalRedux/Features/pageDetails/pageDetailsSlice";
import enumerations from '../../constants/enumerations/enumerations';

export default function TestRedux() {

    // const count = useSelector((state) => state.counter.value); // Access the counter state
    const count = useSelector((state) => state.pageDetails.pageNameType); // Access the counter state

    //useDispatch updates the store with the state from a component, as defined by your logic inside the counterslice.js
    const dispatch = useDispatch();

    console.log('***count', count)
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={() => dispatch(setPageNameType(5))}>qwd</button>
        </div>
    )
}

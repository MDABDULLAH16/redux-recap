import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment,incrementByAmount } from '../../redux/features/CounterSlice/CounterSlice';

const Counter = () => {
    const { count } = useSelector((state) => state.counter);
    const dispatch = useDispatch();
    return (
        <div className='flex items-center justify-center gap-4'>
            <button className='btn btn-primary border p-2' onClick={() => dispatch(incrementByAmount(5))}>increment 5</button>
            <button className='btn btn-primary border p-2' onClick={() => dispatch(increment())}>increment</button>
            <span>{count}</span>
            <button className='btn btn-secondary' onClick={() => dispatch(decrement())}>decrement</button>
        </div>
    );
};

export default Counter;
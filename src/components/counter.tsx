// App.tsx

import { useGetCounterQuery, useIncrementByAmountMutation, useIncrementMutation, useResetMutation } from "../rtkquery/apiCounter";


function Counter() {
  const { data, isLoading } = useGetCounterQuery();

  const [increment] = useIncrementMutation();
  const [incrementByAmount] = useIncrementByAmountMutation();
  const [reset] = useResetMutation();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Counter: {data?.value}</h1>

      <button onClick={() => increment()}>+1</button>
      <button onClick={() => incrementByAmount({ amount: 5 })}>
        +5
      </button>
      <button onClick={() => reset()}>Reset</button>
    </div>
  );
}

export default Counter;

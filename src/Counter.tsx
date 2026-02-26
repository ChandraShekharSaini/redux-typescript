import React, { useState } from "react";
import { useAppSelector, useAppDispatch } from "./redux/hooks";
import { decreament, increament, setZero } from "./redux/CounterSlice";

interface MynameState {
  myhead: string;
}

const Counter = () => {
  const { value, name } = useAppSelector((state) => state.counter);
  const dispatch = useAppDispatch();

  const [myname, setMyname] = useState<MynameState>({
    myhead: "Counter App",
  });

  const handleChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = ev.target;

    setMyname({
      ...myname,
      [name]: value,
    });
  };

  console.log(myname);

  return (
    <div className="flex gap-4 flex-col text-center">
      <p className="text-red-700 text-3xl font-bold">
        {myname.myhead == "" ? "Counter App" : myname.myhead}
      </p>

      <div className="flex justify-center items-center gap-4 mt-5">
        <button
          onClick={() => dispatch(increament())}
          className="border border-white bg-black text-white text-[20px] px-4 py-1 hover:text-black hover:bg-white hover:border-black"
        >
          +
        </button>
        <span className="text-2xl text-red-600">{value}</span>
        <button
          onClick={() => dispatch(decreament())}
          className="border border-white bg-black text-white text-[20px] px-4 py-1 hover:text-black hover:bg-white hover:border-black"
        >
          -
        </button>
      </div>

      <input
        onChange={handleChange}
        placeholder="Enter Name"
        type="text"
        name="myhead"
        className="py-3 px-4 text-2xl font-mono border-[2px] border-black border-r-2"
      />
    </div>
  );
};

export default Counter;

import { useState } from "react";

export default function App()
{

  const [inData, setInData] = useState('');

  const formSubmit = (e) => {
    e.preventDefault();
  }

  return(
    <form onSubmit={(e) => {
      formSubmit(e);
      }} className="p-10 flex gap-10">

      <input
       onChange={(e) => {
        setInData(e.target.value)
       }}
       value={inData}
       className="border p-2 rounded-2xl"
       type="text" placeholder="Enter your name" />

      <button onClick={() => {
        console.log("Btn click");
      }} className="border p-2 rounded-2xl">Submit</button>

    </form>
  )
}
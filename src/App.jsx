// import { useState } from "react";

// import App from './App'

// function App() {
//   const [number, setNumber] = useState(0);

//   function generateNumber() {
//     const random = Math.floor(Math.random() * 100) + 1;

//     setNumber(random);
//   }

//   return (
//     <div>
//       <h2 style={{marginTop:"100px"}}>generate random number</h2>
//       <h1>{number}</h1>

//       <button onClick={generateNumber}>
//         Generate
//       </button>
//     </div>
//   );
// }

// function App() {
//   const [task, setTask] = useState("");
//   const [todos, setTodos] = useState([]);

//   function addTodo() {
//     if (task.trim() === "") return;

//     setTodos([...todos, task]);
//     setTask("");
//   }

//   function deleteTodo(index) {
//     const newTodos = todos.filter((_, i) => i !== index);
//     setTodos(newTodos);
//   }

//   return (
//     <div>
//       <input
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//       />

//       <button onClick={addTodo}>Add</button>

//       <ul>
//         {todos.map((todo, index) => (
//           <li key={index}>
//             {todo}

//             <button onClick={() => deleteTodo(index)}>
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// function App() {
//   const [task, setTask] = useState("");
//   const [todos, setTodos] = useState([]);

//   function addTodo() {
//     if (task.trim() === "") return;

//     setTodos([...todos, task]);
//     setTask("");
//   }

//   return (
//     <div>
//       <input
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//         placeholder="Enter task"
//       />

//       <button onClick={addTodo}>
//         Add
//       </button>

//       <ul>
//         {todos.map((todo, index) => (
//           <li key={index}>{todo}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// function App() {
//   const [text, setText] = useState("");

//   return (
//     <div>
//       <textarea
//         placeholder="Write something..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />

//       <p>Characters: {text.length}</p>
//     </div>
//   );
// }

// function App() {
//   const [name, setName] = useState("");

//   return (
//     <div>
//       <input style={{marginTop:"100px", padding:"5px"}}
//         type="text"
//         placeholder="Enter your name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <h2 style={{marginTop:"10px"}}>Hello {name}</h2>
//     </div>
//   );
// }


// const App = () => {
//   const [count, setCount] = useState(0)
//   const [num, setNum] = useState(1)

//   function Plus() {
//     setCount(count + num)
//   }

//   function Minus() {
//     setCount(count - num)
//   }

//   function Reset() {
//     setCount(0)
//   }

//   return (
//     <div>
//       <h2 style={{marginTop:"150px"}}>Your Counting: {count}</h2>

//       <div className="div">

//         <input style={{padding:"8px", marginTop:"10px", borderRadius:"7px", border:"1px solid gray"}}
//           type="number"
//           value={num}
//           onChange={(e) => setNum(Number(e.target.value))}
//           placeholder="Enter Number"
//         />
//         <div>
//         <button style={{margin:"20px"}} onClick={Plus}>+ {num}</button>

//         <button style={{margin:"20px"}} onClick={Minus}>- {num}</button>

//         <button style={{margin:"20px"}} onClick={Reset}>Reset</button>
//       </div>
//       </div>
//     </div>
//   )
// }

// 

// const App = () => {
//   const names = ["sanu", "annu", "pihu", "khushi"];

//   const [name, setName] = useState("Suhani");
//   const [index, setIndex] = useState(0);

//   function changeName() {
//     setName(names[index]);
//     setIndex((index + 1) % names.length);
//   }

//   return (
//     <div style={{height:"100px", width:"200px", background:"white", borderRadius:"10px",marginTop:"100px", marginLeft:"300px"}}>
//       <h3>Hello: {name}</h3>

//       <button onClick={changeName}>
//         Change Name
//       </button>
//     </div>
//   );
// };

// function regitrationForm(){
//   return(
//     <form>
//       <h1>Student Regitration</h1>
//       <label htmlFor="name">Name</label>
//       <input type="text" id="name" placeholder="Enter your name"/>

//       <label htmlFor="email">Name</label>
//       <input type="email" id="email" placeholder="Enter your email"/>
      
//       <label htmlFor="password">Password</label>
//       <input type="password" id="password" placeholder="enter password"/>
 
//       <label htmlFor="cPassword">Password</label>
//       <input type="password" id="cPpassword" placeholder="confirm password"></input>

//       <label htmlFor="age">Name</label>
//       <input type="number" id="age" placeholder="Enter your name"/>

//       <label htmlFor="mNumber">Phone Number</label>
//       <input type="Number" id="mNumber" placeholder="Enter Mobile Number"/>
      
//       <div className="radio-group">
//       <label>
//         <input type="radio"/>Male
//       </label>
//       <label>
//         <input type="radio"/>Female
//       </label>
//       <label>
//         <input type="radio"/>Other
//       </label>
//       </div>
//     </form>
//   )
// }

// export default App;




import React from 'react'
import Digitalclock from './Digitalclock'
// import Registration from './Registration'
// import AutoFocus from './AutoFocus'
// import StopWatch from './StopWatch'

function App() {
  return (
    <>
    {/* <Registration/> */}
      <Digitalclock/>
      {/* <AutoFocus/> */}
      {/* <StopWatch/> */}
    </>
  )
}

export default App

import {useState } from "react";
function App() {
  const [Open, setOpen] = useState(false);
  const [Theme, setTheme] =useState("light");
    return(
        <div className={`${Theme}  min-h-screen dark:text-white dark:bg-gray-800 p-4 text-white`}>
        <div>
        <header className="  flex justify-between items-center cursor-pointer text-gray-800">
            <div className="m-4 dark:text-white">Logo</div>
{/* desktop nav */}
<nav >
    <ul className="hidden sm:flex gap-4 dark:text-white">
        <li className="hover:underline">Home</li>
        <li className="hover:underline">About</li>
        <li className="hover:underline">Contact</li>
   
    <button onClick={()=>setTheme(Theme==="dark"?"light":"dark") }>
        {Theme==="light"?"🌙":"☀️"}
        </button>
         </ul>
</nav>
{/* button */}
<button className="text-xl sm:hidden" onClick={()=> setOpen(!Open)}><i className="fa-solid fa-bars dark:text-white"></i></button>
{Open &&    (
<nav className="sm:hidden flex-col items-center justify-center p-3 dark:bg-gray-800 dark:text-white rounded text-gray-800">
    <ul className="">
        <li className="hover:underline">Home</li>
        <li className="hover:underline">About</li>
        <li className="hover:underline">Contact</li>
    </ul>
    <button className="sm:hidden" onClick={()=>setTheme(Theme==="light"?"dark":"light") }>{Theme==="light"?"🌙":"☀️"}</button>
</nav>
)}
            </header>
            <main>
            <div className="p-4 grid grid-cols-1 text-white sm:grid-cols-2 md:grid-cols-3 dark:bg-gray-900 dark:text-white">  
            <div className="bg-slate-800 p-4 text-white rounded m-4 hover:bg-slate-400 transition-transform transform hover:scale-105 duration-300">Feature1</div>
            <div  className="bg-slate-800 p-4 text-white rounded m-4 hover:bg-slate-400 transition-transform transform hover:scale-105 duration-300">Feature2</div>
            <div className="bg-slate-800 p-4 text-white rounded m-4 hover:bg-slate-400 transition-transform transform hover:scale-105 duration-300">Feature3</div>
            <div className="bg-slate-800 p-4 text-white rounded m-4 hover:bg-slate-400 transition-transform transform hover:scale-105 duration-300">Feature4</div>
            <div className="bg-slate-800 p-4 text-white rounded m-4 hover:bg-slate-400 transition-transform transform hover:scale-105 duration-300">Feature5</div>
            <div className="bg-slate-800 p-4 text-white rounded m-4 hover:bg-slate-400 transition-transform transform hover:scale-105 duration-300">Feature6</div>
        </div>
        </main>
        </div>
        </div>
        
    );
    
}
export default App;
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Mystyle from "../assets/Mystyle.jpg"
import { useState } from "react";
import axios from "axios";




export default function Register() {

  const[user, setuser] = useState("");
   const[Password,setpassword]= useState("");
   const[role,setrole]= useState("");

   const error = useSelector (loginerror => loginerror.error)

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRegister =async(e) => {
    e.preventDefault();
    navigate ("/dashboard");

    const res = await axios.post ("http://localhost:5173/user" ,{
         email,Password,role
    }) 
    try{
        if (user) {
            dispatch({ type: "REGISTER_SUCCESS", payload: user });
             
            
        }
    }catch{

         console.error("Registed failed");
         

    }

   
  };

  return (
    <div className="h-screen flex items-center justify-center bg-cover bg-center" 
         style={{backgroundImage: `url(${Mystyle})`,
      backgroundSize: 'cover',
      backgroundPosition:'center',
      height:'100vh',
      width:'100%'
    }}>
    
      <form onSubmit={handleRegister} className="bg-white p-6 rounded-2xl shadow-lg w-80">
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
        <input type="text" placeholder="Username" className="w-full p-2 border mb-3 rounded" />
        <input type="email" placeholder="Email" className="w-full p-2 border mb-3 rounded"    />
        <input type="password" placeholder="Password" className="w-full p-2 border mb-3 rounded" />
        <button className="bg-green-500 text-white w-full py-2 rounded">Register</button>
        <p className="mt-3 text-sm text-center">Allready have account? <Link to="/login" className="text-blue-500">Login</Link></p>
      </form>
    </div>
  );
}
import axios from "axios";
import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/auth/authThunk";
import { useNavigate } from "react-router";

const Login = () => {
  const email = useRef(null);
  const password = useRef(null);
  const dispatch = useDispatch();
  const {loading, error} = useSelector((store) => store.auth);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try{
      await dispatch(loginUser(email.current.value, password.current.value));
      navigate("/dashboard");
    } catch(error){
      console.log(error);
    }
   
  };

  return (
    <>
      <div className="flex justify-center items-center w-full h-screen bg-blue-950">
        <div className="w-96 bg-white rounded p-5">
          <h1 className="text-2xl font-bold text-blue-950 text-center mb-5">
            Login
          </h1>
          <form onSubmit={(e) => e.preventDefault()}>
            <div>
              <label>Email</label>
              <input
                ref={email}
                className="block border border-gray-300 rounded p-2 mb-3 w-full"
                placeholder="Enter Email"
                type="email"
              />
            </div>
            <div>
              <label>Password</label>
              <input
                ref={password}
                className="block border border-gray-300 rounded p-2 mb-5 w-full"
                placeholder="Enter password"
                type="password"
              />
            </div>
            <button
              className="w-full bg-blue-950 text-white rounded cursor-pointer p-2"
              onClick={handleSubmit}
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;

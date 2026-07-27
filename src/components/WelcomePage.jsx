import React, {useState} from 'react';
import Login from './Login';
import Signup from './Signup';


function WelcomePage() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);


  return (
    <div>
        <h1>Welcome to the Application</h1>
        <div>
            {isLoggedIn ? <Login /> : <Signup />}
        </div>

        <button onClick={()=>{
            setIsLoggedIn(!isLoggedIn);
        }}>
            {isLoggedIn ? 'Switch to Signup' : 'Switch to Login'}
        </button>


      
    </div>
  )
}

export default WelcomePage

import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { validateEmail } from "../utils/Helper";

import { authStyles as styles } from "../assets/dummyStyle";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPath";
import { Input } from "./Input";

function Login({setCurrentPage}) {

  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = async(e) => {
    e.preventDefault();

    if(!validateEmail(email)) {
       setError("please enter a valid email");
       return;
    }
    if(!password) {
      setError("please enter a password");
      return;
    }
    setError('');

    try {
       const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN,{email,password});
      const {token} = response.data;
      if(token) {
        localStorage.setItem('token',token); 
        updateUser(response.data);
        navigate('/dashboard');

    }
  }
  catch(error) {
          setError(error.response?.data?.message || 'something went wrong again');
  }

}
  return ( <div className={styles.container}>
     <div className={styles.headerWrapper}>
      <h3 className={styles.title}>Welcome back!</h3>
      <p className={styles.subtitle}>Sign in to continue building amazing resumes</p>
     </div>

     {/* FORM  */}
     <form onSubmit={handleLogin} className={styles.form}>

        <Input value={email} onChange={({target}) => setEmail(target.value)}  placeholder="email@emaple.com" type="email"  label="Email" />

        <Input value={password} onChange={({target}) => setPassword(target.value)}  placeholder="min 8 character" type="password"  label="Password" />

        {error && <div className={styles.errorMessage} >{error}</div>}

        <button type="submit" className={styles.submitButton}>Sign In</button>

        <p className={styles.switchText}>
             Don't have an account{' '}
        </p>
        
        <button type='button' onClick={() => setCurrentPage('signup')}
          className={styles.switchButton}
          >Sign Up</button>


     </form>
     </div>);
}

export default Login;
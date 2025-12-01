import { authStyles as styles } from "../assets/dummyStyle";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { validateEmail } from "../utils/Helper";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPath";
import { Input } from "./Input";

function SignUp({setCurrentPage}) {

  const [fullname,setFullName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [error,setError] = useState(null);

  const { updateUser } = useContext(UserContext);

  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    if(!fullname) {
      setError("please enter a fullname");
      return;
    }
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
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER,{name : fullname,email,password});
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

  return (  
    <div className={styles.signupContainer} >
      <div className={styles.headerWrapper} >
        <h3 className={styles.signupTitle}>Create Account</h3>
        <p className={styles.signupSubtitle}>join thousands of professional today</p>
      </div>

      {/* form  */}
      <form onSubmit={handleSignUp} className={styles.signupForm}>
        <Input value={fullname} onChange={({target}) => setFullName(target.value)}  placeholder="john doe" type="text"  label="Full Name" />

        <Input value={email} onChange={({target}) => setEmail(target.value)}  placeholder="email@emaple.com" type="email"  label="Email" />

        <Input value={password} onChange={({target}) => setPassword(target.value)}  placeholder="min 8 character" type="password"  label="Password" />

        {error && <div className={styles.errorMessage} >{error}</div>}
        <button type="submit" className={styles.signupSubmit}>Create account</button>

        {/* footer  */}
        <p className={styles.switchText}>
          Already have an account ?{'  '}
          <button onClick={() =>  setCurrentPage("login")}
            type="button" className={styles.signupSwitchButton}>Sign In</button>
        </p>
      </form>
    </div>
   );
}

export default SignUp;
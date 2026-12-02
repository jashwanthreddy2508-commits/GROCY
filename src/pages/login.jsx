import { useState } from "react";
import { useNavigate , Link} from "react-router-dom";

function Login() {
    const [data, setData] = useState({
        username: "",
        password: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [status, setStatus] = useState("");

    let saveData = (user) => {
        localStorage.setItem("user", JSON.stringify(user));
    }

    let navigate=useNavigate();
    
    let validateInput = () => {
     if(!data.username || !data.password){
            alert('Please fill all the fields');
            return;
        }
        if(data.password.length<6 || data.username.length<4){
            alert('Enter Valid Credentials');
            return;
        }
    }

    let handlelogin=async()=>{

        validateInput();
      
        setStatus("Logging in...");
        try {
        let response = await fetch('https://dummyjson.com/user/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            
            body: JSON.stringify({ username: data.username, password: data.password }),
        });

        if(!response.ok){
            throw new Error('Login failed');
        }

        if(response.status===200){

        let loginData = await response.json();
        saveData(loginData);
        navigate('/productlist',{
            replace:true
        });

        }

        } catch (error) {
            setError(error.message);
            // Clear the input fields on error
            setData({ username: "", password: "" });
        }
        finally {
            setStatus("");
        }
    };

    return (
        <main className="login-page">
            <div className="login-orb login-orb-left" aria-hidden="true" />
            <div className="login-orb login-orb-right" aria-hidden="true" />

            <section className="login-card" aria-labelledby="login-title">
                <div className="login-badge" aria-hidden="true">
                    <span />
                </div>

                <header className="login-header">
                    <p>Welcome back to </p>
                    <h1 id="login-title">GROCYs</h1>
                </header>

                <div className="login-form">
                    <label htmlFor="username">Username</label>
                    <div className="login-field">
                        <input
                            id="username"
                            type="text"
                            placeholder="Enter your username"
                            value={data.username}
                            onChange={(e) => setData({...data, username: e.target.value})}
                        />
                    </div>

                    <label htmlFor="password">Password</label>
                    <div className="login-field">
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={data.password}
                            onChange={(e) => setData({...data, password: e.target.value})}
                        />
                        <button
                            className="password-toggle"
                            type="button"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            aria-pressed={showPassword}
                            onClick={() => setShowPassword((visible) => !visible)}
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>
                    {error && <p className="login-error">{error}</p>}
                    <button 
                    className="login-button"
                    disabled={status === "Logging in..."}
                    type="button" 
                    onClick={handlelogin}>
                        Login
                    </button>
                    <Link to="/signup">
                        <button>Signup</button>
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default Login;
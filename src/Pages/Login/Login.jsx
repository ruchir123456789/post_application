import { AuthContext } from "../../Components/context/authContext"
import "./Login.scss"
import { Link } from "react-router-dom"
import { useContext } from "react"
const Login = () => {



    return (
        <div className='login'>
            {/* Login */}
            <div className="card">
                <div className="left">
                    <h1>Hello World.</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Quia ea id laboriosam sunt nulla labore, laudantium nobis
                        corporis animi ut?</p>
                    <span>Don't you have an account?</span>
                    <Link to="/register">
                        <button>Register</button>
                    </Link>
                </div>
                <div className="right">
                    <h1>Login</h1>
                    <form action="">
                        <input type="text" placeholder="email" />
                        <input type="password" placeholder="password" />
                        <button >Login</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login
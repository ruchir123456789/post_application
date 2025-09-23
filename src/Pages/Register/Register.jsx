import "./Register.scss"
import { Link } from "react-router-dom"

const Register = () => {
    return (
        <div className='Register'>
            {/* Login */}
            <div className="card">
                <div className="left">
                    <h1>Hello Social.</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Quia ea id laboriosam sunt nulla labore, laudantium nobis
                        corporis animi ut?</p>
                    <span>Don't you have an account?</span>
                    <Link to="/Login">
                        <button>Login</button>
                    </Link>
                </div>
                <div className="right">
                    <h1>Register</h1>
                    <form action="">
                        <input type="text" placeholder="Username" />
                        <input type="email" placeholder="email" />
                        <input type="password" placeholder="password" />
                        <input type="text" placeholder="Name" />
                        <button>Register</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Register
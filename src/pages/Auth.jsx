import { useState } from "react";
import {login, register} from "../services/api"
import '../CSS/Auth.css'


























function Auth(){

    const [isLogin, setIsLogin] = useState(true)

    const [form, setForm] = useState({ username: "", email: "", password: "" })

    const [error, setError] = useState("")

    const [loading, setLoading] = useState(false)



    const handleSubmit = async (e) => {

        e.preventDefault()
        setError("")
        setLoading(true)

        try{

            const data = isLogin? await login({email: form.email,   password: form.password})
            : await register(form)


            localStorage.setItem("token", data.data.token)

            alert("success")


















        }

        catch(err){

            setError(err.response?.data?.message || "Something went wrong")


        }

        finally{
            setLoading(false)
        }



















    }




















































    return (

        <div className="auth-page">

            <div className="auth-card">
                <h2>{ isLogin? "Welcome Back" : "Create account"   }</h2>
                  <p>{isLogin? "Sign in to your account" : "Sign up for free"}</p>



                 <div className="tabs">
                    <div className={`tab ${isLogin? "active": ""}`} onClick={()=>setIsLogin(true)}     >Sign in</div>
                    <div className={`tab ${! isLogin? "active" : ""}`}    onClick={()=>setIsLogin(false)}  >  Register</div>
                </div>


                {error && <div className="error">{error}</div>}


                <form onSubmit={handleSubmit}>

                    
                   { !isLogin && (

                     <div className="field">
                     <label>Username</label>
                      <input type="text" 
                      name = "username"
                      value= {form.username}
                      onChange={(e)=> setForm({...form, [e.target.name]: e.target.value })}
                      
                      
                      
                      />
                      </div>)}


                     <div className="field">
                     <label>Email</label>
                      <input type="email"
                       name = "email"
                      value= {form.email}
                      onChange={(e)=> setForm({...form, [e.target.name]: e.target.value })}
                       placeholder="you@example.com" />
                      </div>


                    <div className="field">
                    <label>Password</label>
                    <input type="password" 
                    
                     name = "password"
                      value= {form.password}
                      onChange={(e)=> setForm({...form, [e.target.name]: e.target.value })}
                      placeholder="••••••••" />
                    </div>



                   <button type="submit"
                    className="btn-primary"
                    disabled={loading}> { loading? "Please wait..." : isLogin? "Sign in":"Create account"          }</button> 











                </form>























            </div>












           

          </div>


    )




}

export default Auth;
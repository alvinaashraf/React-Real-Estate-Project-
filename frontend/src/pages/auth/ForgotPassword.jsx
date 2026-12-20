import React, { useState } from "react";
import { forgotPasswordStyles as s  } from "../../assets/dummyStyles";
import NavBar from "../../components/common/Navbar";
import axios from "axios";
import { Link } from "react-router-dom";
import API_URL from "../../config.js";

const ForgotPassword = () => {

    const [email, setEmail ] = useState("")
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    // to submit email 
    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")
        setSuccess("")

        try {
            const response = await axios.post(`${API_URL}/api/auth/forgot-password`, {email})
            if(response.data.success){
                setSuccess("Password reset link has been sent to your email ")
            }
        } catch (error) {
            setError(error.response?.data?.message || "Try Again")
        }
        finally{
            setIsLoading(false)
        }
    }


    return (

        <div className={s.container}>
            <NavBar />

            <div className={s.centerWrapper}>

<div className={s.formCard}>
<h2 className={s.title}>Forgot Password  </h2>
<p className={s.subtitle}>Enter email to recieve password reset link </p>

{error && <div className={s.errorMessage}> {error} </div>}
{success && <div className={s.successMessage}> {success} </div>}

<form onSubmit={handleSubmit} className={s.form}>
<div>
    <label className={s.label}>Email Address</label>
    <input type="email" value={email} required className={s.input} onChange={(e) => setEmail(e.target.value) } placeholder="Email" />
</div>

<button className={s.submitButton} type="submit" disabled={isLoading}>
{isLoading ? "Sending Link...." : "Send Link "}
</button>
</form>

<p className={s.footerText}> Remembered Password {" "} <Link to="/login" className={s.link}> Back to Login</Link>  </p>

</div>
            </div>
        </div>
    )
}

export default ForgotPassword
import React, { useState } from "react";
import { verifyEmailStyles } from "../../assets/dummyStyles";
import NavBar from "../../components/common/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../../config.js";

const VerifyEmail = () => {


    const [code, setCode] = useState("")
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate()
    const location = useLocation()

    // to get emaill passed from register page 

    const emailfromState = location.state?.email || ""
    const [email, setEmail] = useState(emailfromState)

    // to submit code 

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")
        setSuccess("")

        try {
            const response = await axios.post(`${API_URL}/api/auth/verify-email`, { email, code })

            if (response.data.success) {
                setSuccess("Email Verified Successfully")
                setTimeout(() => {
                    navigate("/login")
                }, 2000);
            }
        } catch (error) {
            setError(error.response?.data?.message || "verification failed ")
        }

        finally {
            setIsLoading(false)
        }
    }


    return (
        <div className={verifyEmailStyles.pageContainer}>

            <NavBar />

            <div className={verifyEmailStyles.containerCenter}>
                <div className={verifyEmailStyles.card}>
                    <h2 className={verifyEmailStyles.title}>Verify your Email</h2>
                    <p className={verifyEmailStyles.subtitle}>Enter 6 digit code sent to your email</p>


                    {error && <div className={verifyEmailStyles.errorAlert}> {error} </div>}
                    {success && <div className={verifyEmailStyles.successAlert}> {success} </div>}


                    <form onSubmit={handleSubmit} className={verifyEmailStyles.form}>

                        {!emailfromState && (
                            <div>
                                <label className={verifyEmailStyles.label}>Email Address   </label>
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your Email" required className={verifyEmailStyles.input} />
                            </div>
                        )}



                        <div >
                            <label className={verifyEmailStyles.label}>Verification Code</label>
                            <input type="text" required className={verifyEmailStyles.codeInput} maxLength="6" placeholder="Enter Verification Code " value={code} onChange={(e) => setCode(e.target.value)} />
                        </div>


                        <button className={verifyEmailStyles.submitButton} type="submit" disabled={isLoading}>
                            {isLoading ? "Verifying.." : "Verify Email"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default VerifyEmail
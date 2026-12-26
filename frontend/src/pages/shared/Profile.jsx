import React, { useState } from "react";
import { profileStyles as s } from "../../assets/dummyStyles";
import { useAuth } from "../../context/AuthContext";
import NavBar from "../../components/common/Navbar";
import axios from "axios";
import API_URL from "../../config";
import { HiCheck, HiOutlineLocationMarker, HiOutlineMail, HiOutlinePhone, HiOutlineSpeakerphone, HiOutlineUser, HiX } from "react-icons/hi";

const Profile = () => {

    const { user, setUser, token } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [removeProfilePic, setRemoveProfilePic] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || "",
        phone: user?.phone || "",
        address: user?.address || "",
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target
        if (name === "phone") {
    const numericValue = value.replace(/\D/g, "").slice(0, 10);
            setFormData({ ...formData, [name]: numericValue })
        }
        else {
            setFormData({ ...formData, [name]: value })
        }
    }


    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setImageFile(file)
            setImagePreview(URL.createObjectURL(file))
            setRemoveProfilePic(false)
        }
    }


    const updateProfile = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const data = new FormData()
            data.append("name", formData.name)
            data.append("phone", formData.phone)
            data.append("address", formData.address)
            if (imageFile) {
                data.append("profilePic", imageFile)
            }
            if (removeProfilePic) {
                data.append("removeProfilePic", "true")
            }

            const res = await axios.put(`${API_URL}/api/user/profile`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data"
                }
            })

            if (res.data.success) {
                const updatedUser = res.data.user
                setUser(updatedUser)
                localStorage.setItem("user", JSON.stringify(updatedUser))
                setIsEditing(false)
                setImageFile(null)
                setImagePreview(null)
            }
        } catch (error) {
            setError(error.response?.data?.message || "API Error")
        }
        finally {
            setLoading(false)
        }
    }

    return (
        <div className={s.containerWrapper(user?.role)}>

            {user?.role !== "seller" && <NavBar />}

            <div className={s.mainContainer(user?.role)}>
                <header className={s.header}>
                    <h1 className={s.pageTitle}>Personal Profile</h1>
                    <p className={s.pageSubtitle}>Update your profile and account </p>
                </header>

                <div className={s.card}>
                    <div className={s.profileHeader}>
                        <div className={s.avatarSection}>
                            <div className={s.avatarWrapper}>
                                {imagePreview ? (
                                    <img src={imagePreview} alt="profile image " className={s.avatarImage} />
                                ) : !removeProfilePic && user?.profilePic ? (
                                    <img src={user.profilePic} className={s.avatarImage} />
                                ) : (
                                    <span className={s.avatarPlaceholder}>
                                        {user?.name?.[0]?.toUpperCase() || "U"}
                                    </span>
                                )}
                            </div>

                            {isEditing && (
                                <>
                                    <label className={s.uploadButton}>
                                        <input type="file" onChange={handleImageChange} className="hidden" accept="image/*" />
                                        <HiOutlineUser size={20} />

                                        {(imagePreview || (!removeProfilePic && user?.profilePic) &&
                                            (<button type="button" className={s.removeButton} title="Remove Profile Pic" onClick={() => { setImagePreview(null); setImageFile(null); setRemoveProfilePic(true) }} >
                                                <HiX size={20} />
                                            </button>)
                                        )}
                                    </label>

                                </>
                            )}




                        </div>


                        <div>
                            <h2 className={s.userName}> {user?.name} </h2>
                            <span className={s.roleBadge}> {user?.role?.toUpperCase()} </span>
                        </div>
                    </div>


                    {error && <div className={s.errorMessage}> {error} </div>}



                    {isEditing ? (
                        <form onSubmit={updateProfile} className={s.editForm}>
                            <div>
                                <label className={s.label}>Full Name </label>
                                <input type="text" required name="name" value={formData.name} onChange={handleInputChange} className={s.input} />
                            </div>

                            <div>
                                <label className={s.label}>Phone Number</label>
    <input
        type="tel"
        name="phone"
        value={formData.phone}
        maxLength={10}
        placeholder="Enter your 10 digit phone number"
        pattern="[0-9]{10}"
        title="Please enter exactly 10 digits"
        className={s.input}
        onChange={handleInputChange}
    />                            </div>

                            <div>
                                <label className={s.label}>Address</label>
                                <textarea name="address" value={formData.address} onChange={handleInputChange} className={s.textarea} placeholder="Enter Address" ></textarea>
                            </div>

                            <div className={s.formActions}>
                                <button type="submit" disabled={loading} className={s.saveButton}>
                                    <HiCheck size={20} /> {loading ? "Saving..." : "Save Changes"}
                                </button>
                                <button type="button" onClick={() => {
                                    setIsEditing(false)
                                    setImagePreview(null)
                                    setImageFile(null)
                                    setRemoveProfilePic(false)
                                }} className={s.cancelButton} >
                                    <HiX size={20} /> Cancel
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div className={s.infoSection}>
                            <div className={s.infoItem}>
                                <div className={s.infoIcon}>
                                    <HiOutlineMail size={24} />
                                </div>

                                <div>
                                    <div className={s.infoLabel}>
                                        Email Address
                                    </div>
                                    <div className={s.infoValue}>{user?.email}</div>
                                </div>
                            </div>




                               <div className={s.infoItem}>
                                <div className={s.infoIcon}>
                                    <HiOutlinePhone size={24} />
                                </div>

                                <div>
                                    <div className={s.infoLabel}>
                                       Phone
                                    </div>
                                    <div className={s.infoValue}>{user?.phone || "None"}</div>
                                </div>
                            </div>



   <div className={s.infoItem}>
                                <div className={s.infoIcon}>
                                    <HiOutlineLocationMarker size={24} />
                                </div>

                                <div>
                                    <div className={s.infoLabel}>
                                       Location/Address
                                    </div>
                                    <div className={s.infoValue}>{user?.address || "Not Provided"}</div>
                                </div>
                            </div>

<div className={s.editButtonWrapper}>
    <button onClick={() => setIsEditing(true)} className={s.editProfileButton} >
Edit Profile
    </button>
    </div>




                            
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Profile
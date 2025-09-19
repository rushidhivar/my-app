import React, { useState } from "react";
import { api_url } from "../helpers/apihelpers";
import { Link, useNavigate } from "react-router-dom";

const Sign_up = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [mobile, setMobile] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [password, setPassword] = useState("");
    const [cpassword, setCPassword] = useState("");
    const [profileImage, setProfileImage] = useState("");



    const createUser = async () => {
        try {
            // 1️⃣ Empty fields validation
            if (!name || !mobile || !email || !address || !password || !cpassword) {
                alert("All fields are required");
                return;
            }

            // 2️⃣ Password match validation
            if (password !== cpassword) {
                alert("Passwords do not match");
                return;
            }

            // 3️⃣ Mobile number length validation
            if (mobile.length !== 10) {
                alert("Mobile number must be 10 digits");
                return;
            }

            // 4️⃣ Email format validation (basic check)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert("Invalid email format");
                return;
            }

            // 5️⃣ Image validation (optional, only if you want to make it required)
            if (!profileImage) {
                alert("Please upload profile image");
                return;
            }

            // ✅ Agar sab valid hai to FormData banayenge
            const formData = new FormData();
            formData.append("name", name);
            formData.append("mobile", mobile);
            formData.append("email", email);
            formData.append("address", address);
            formData.append("password", password);
            formData.append("profile_image", profileImage);

            const response = await fetch(`${api_url}/api/insert-users`, {
                method: "POST",
                body: formData
            });
            console.log([...formData]);

            const result = await response.json();

            // ⚡ Response check
            if (result.status === 201) {
                alert(result.message);
                navigate("/login");
            } else {
                alert(result.message || "Registration failed");
                console.log(result);

            }
            console.log("Backend Response:", result);

        } catch (error) {
            alert("Something went wrong: " + error.message);
        }
    };


    return (
        <section
            className=" bg-image"
            style={{
                backgroundImage:
                    "url('https://mdbcdn.b-cdn.net/img/Photos/new-templates/search-box/img4.webp')",
            }}
        >
            <div className='container pb-5'>
                <div className="row">
                    <div className="col-lg-8 col-12 m-auto">
                        <div className="form_wrapper">
                            <div className="form_container">
                                <div className="title_container">
                                    <h2>Responsive Registration Form</h2>
                                </div>
                                <div className="row">
                                    <div className="col-lg-12 mb-3">
                                        <span><i aria-hidden="true" className="fa fa-user"></i></span>
                                        <input type="text" name="name" placeholder="Full Name" className='form-control' onChange={(e) => setName(e.target.value)} />
                                    </div>

                                    <div className="col-lg-6 mb-3"> <span><i aria-hidden="true" className="fa fa-user"></i></span>
                                        <input type="tel" name="mobile" placeholder="Mobile No." className='form-control' onChange={(e) => setMobile(e.target.value)} />
                                    </div>

                                    <div className="col-lg-6 mb-3"> <span><i aria-hidden="true" className="fa fa-envelope"></i></span>
                                        <input type="email" name="email" placeholder="Email" className='form-control' onChange={(e) => setEmail(e.target.value)} />
                                    </div>
                                    <div className="col-lg-6 mb-3"> <span><i aria-hidden="true" className="fa fa-lock"></i></span>
                                        <input type="password" name="password" placeholder="Password" className='form-control' onChange={(e) => setPassword(e.target.value)} />
                                    </div>
                                    <div className="col-lg-6 mb-3"> <span><i aria-hidden="true" className="fa fa-lock"></i></span>
                                        <input type="password" name="cpassword" placeholder="Re-type Password" className='form-control' onChange={(e) => setCPassword(e.target.value)} />
                                    </div>
                                    <div className="col-lg-6 mb-3">
                                        <select className='form-control form-select'>
                                            <option value={""}>Select Gender</option>
                                            <option value={"Male"}>Male</option>

                                            <option value={"Female"}>Female</option>
                                        </select>
                                        <div className="select_arrow"></div>
                                    </div>
                                    <div className="col-lg-6 mb-3"> <span><i aria-hidden="true" className="fa fa-lock"></i></span>
                                        <input type="file" name="file" className='form-control' onChange={(e) => setProfileImage(e.target.files[0])} />
                                    </div>
                                    <div className="col-lg-12 mb-3"> <span><i aria-hidden="true" className="fa fa-envelope"></i></span>
                                        <input type="text" name="address" placeholder="Address" className='form-control' onChange={(e) => setAddress(e.target.value)} />
                                    </div>
                                    <div className="col-lg-4 mb-3 m-auto">
                                        <button className="btn btn-primary w-100" onClick={() => createUser()}>Register</button>
                                    </div>
                                    <div className="col-lg-12 mb-3 m-auto">
                                        Already have an account? <Link to={"/login"}>Login</Link>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Sign_up;

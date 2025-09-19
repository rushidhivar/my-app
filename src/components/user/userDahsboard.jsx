import React, { useEffect, useState } from 'react'
import { api_url } from '../helpers/apihelpers'
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({});
  const [refresh, setRefresh] = useState(false);

  // ✅ ID ko localStorage se lo (login ke baad save karna hoga)
  const id = localStorage.getItem("userId");

  const getSingleUser = async () => {
    try {
      const response = await fetch(`${api_url}/api/get-user/${id}`);
      const result = await response.json();

      if (result.status === 201) {
        setUserData(result.data[0]);
      } else {
        setUserData({});
      }
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  useEffect(() => {
    if (!id) {
      navigate("/login"); // agar login nahi h to redirect
    } else {
      getSingleUser();
    }
    setRefresh(false);
  }, [refresh]);

  return (
    <div className='container py-5'>
      <h1 className='text-center'>My Profile</h1>
      <div className="row">
        <div className="col-lg-6 m-auto">
          <div className="card p-4">
            <div className="row">
              <div className="col-lg-4">
                <img src={`${api_url}/public/${userData.profile_image}`} width={'100%'} alt="Profile" />
              </div>
              <div className="col-lg-8">
                <p className='mb-1'>Name : {userData?.name}</p>
                <p className='mb-1'>Email : {userData?.email}</p>
                <p className='mb-1'>Mobile No. : {userData?.mobile}</p>
                <p className='mb-1'>Address : {userData?.address}</p>

                <div className="d-flex justify-content-between">
                  <button className='btn btn-primary btn-sm' data-bs-toggle="modal" data-bs-target="#exampleModal">Edit Profile</button>
                  <button className='btn btn-danger' onClick={() => {
                    localStorage.removeItem("userId");
                    navigate("/login");
                  }}>Logout</button>
                </div>

                {/* Modal */}
                <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                  <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">Edit Profile</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                      </div>
                      <div className="modal-body">
                        {/* 👇 yahan form fields aaenge (aapka code ka commented part) */}
                        <p>Edit profile form yahan hoga...</p>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" className="btn btn-primary">Update</button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* End Modal */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDashboard;

import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import axiosInstance from "../api/axios";
import "./../../src/style.css";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newEmail, setNewEmail] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axiosInstance.get("/profile/");
        setProfile(response.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Failed to load profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const openModal = (type) => {
    setModalType(type);
    if (type === "update" && profile) {
      setNewUsername(profile.username);
      setNewEmail(profile.email);
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
  };

  // Handle profile update
  const handleUpdate = async () => {
    try {
      const response = await axiosInstance.put("/profile/", {
        username: newUsername,
        email: newEmail,
      });
      setProfile(response.data);
      closeModal();
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to update profile.");
    }
  };

  // Handle profile delete
  const handleDelete = async () => {
    try {
      await axiosInstance.delete("/profile/");
      localStorage.removeItem("access_token");
      window.location.href = "/login"; // redirect after deletion
    } catch (err) {
      console.error("Error deleting profile:", err);
      alert("Failed to delete profile.");
    }
  };

  if (loading) {
    return (
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <p style={{ color: "red" }}>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Sidebar />

      <div className="main-content">
        <h1>My Profile</h1>

        <div className="profile-card">
          <p>
            <strong>Name:</strong> {profile?.username || "N/A"}
          </p>
          <p>
            <strong>Email:</strong> {profile?.email || "N/A"}
          </p>

          <div className="profile-actions">
            <button
              onClick={() => openModal("update")}
              className="btn"
              style={{
                backgroundColor: "#0a1830",
                color: "white",
                marginRight: "10px",
                border: "none",
              }}
            >
              Update
            </button>
            <button
              onClick={() => openModal("delete")}
              className="btn btn-danger"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="modal fade show" style={{ display: "block" }}>
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {modalType === "update" ? "Update Profile" : "Delete Account"}
                </h5>
                <button
                  type="button"
                  className="close"
                  onClick={closeModal}
                  aria-label="Close"
                >
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>

              <div className="modal-body">
                {modalType === "update" ? (
                  <>
                    <div className="form-group">
                      <label>Username</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        className="form-control"
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                      />
                    </div>
                  </>
                ) : (
                  <p>
                    Are you sure you want to delete your account? This action
                    cannot be undone.
                  </p>
                )}
              </div>

              <div className="modal-footer">
                {modalType === "update" ? (
                  <button
                    className="btn"
                    style={{
                      backgroundColor: "#0a1830",
                      color: "white",
                      border: "none",
                    }}
                    onClick={handleUpdate}
                  >
                    Save changes
                  </button>
                ) : (
                  <button className="btn btn-danger" onClick={handleDelete}>
                    Delete
                  </button>
                )}
                <button className="btn btn-secondary" onClick={closeModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {modalOpen && (
        <div
          className="modal-backdrop fade show"
          onClick={closeModal}
        ></div>
      )}
    </div>
  );
};

export default Profile;

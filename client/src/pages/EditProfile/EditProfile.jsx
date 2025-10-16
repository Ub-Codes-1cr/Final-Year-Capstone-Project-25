import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useRecoilState } from "recoil";
import { userState } from "../../atoms";
import { axiosFetch, getImageUrl } from "../../utils";
import { toast } from "react-hot-toast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faPhone,
  faLock,
  faUserTie,
  faGraduationCap,
  faLocationDot,
  faLanguage,
  faBriefcase,
} from "@fortawesome/free-solid-svg-icons";
import "./EditProfile.scss";

const EditProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useRecoilState(userState);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    desc: "",
    country: "",
    isSeller: false,
    skills: [],
    image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    setFormData({
      username: user.username || "",
      email: user.email || "",
      phone: user.phone || "",
      desc: user.desc || "",
      country: user.country || "",
      isSeller: user.isSeller || false,
      skills: user.skills || [],
      image: null,
    });
    
    if (user.image) {
      setImagePreview(getImageUrl(user.image));
    }
  }, [user, navigate]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      
      // Add all non-image fields
      Object.keys(formData).forEach((key) => {
        if (key === "skills") {
          formDataToSend.append(key, JSON.stringify(formData[key]));
        } else if (key !== "image") {
          formDataToSend.append(key, formData[key]);
        }
      });

      // Only append image if a new one is selected
      if (formData.image) {
        formDataToSend.append("profileImage", formData.image);
      }

      const response = await axiosFetch.put("/users/update-profile", formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data && response.data.user) {
        setUser(response.data.user);
        toast.success("Profile updated successfully!");
        navigate(`/profile/${response.data.user._id}`);
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <div className="edit-profile">
      <div className="container">
        <div className="edit-form">
          <h1>Edit Profile</h1>
          <form onSubmit={handleSubmit}>
            <div className="image-section">
              {imagePreview ? (
                <img src={imagePreview} alt="Profile" className="preview-image" />
              ) : (
                <div className="preview-image">
                  <FontAwesomeIcon icon={faUser} size="3x" />
                </div>
              )}
              <div className="image-upload">
                <label htmlFor="image" className="upload-button">
                  Choose Image
                </label>
                <input
                  type="file"
                  id="image"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden-input"
                />
              </div>
            </div>

            <div className="form-section">
              <h2>Basic Information</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>
                    <FontAwesomeIcon icon={faUser} /> Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <FontAwesomeIcon icon={faEnvelope} /> Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <FontAwesomeIcon icon={faPhone} /> Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>
                    <FontAwesomeIcon icon={faLocationDot} /> Country
                  </label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group full-width">
                  <label>
                    <FontAwesomeIcon icon={faUserTie} /> Description
                  </label>
                  <textarea
                    name="desc"
                    value={formData.desc}
                    onChange={handleInputChange}
                    rows="4"
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <div className="account-type">
                <label className="switch-label">
                  <FontAwesomeIcon icon={faBriefcase} />
                  <span>I want to become a seller</span>
                  <div className="switch">
                    <input
                      type="checkbox"
                      name="isSeller"
                      checked={formData.isSeller}
                      onChange={handleInputChange}
                    />
                    <span className="slider"></span>
                  </div>
                </label>
              </div>

              {formData.isSeller && (
                <div className="form-group full-width">
                  <label>
                    <FontAwesomeIcon icon={faGraduationCap} /> Skills (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={formData.skills.join(", ")}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        skills: e.target.value.split(",").map((skill) => skill.trim()),
                      }))
                    }
                  />
                </div>
              )}
            </div>

            <div className="form-actions">
              <button type="button" className="cancel-button" onClick={() => navigate(-1)}>
                Cancel
              </button>
              <button type="submit" className="save-button">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProfile; 
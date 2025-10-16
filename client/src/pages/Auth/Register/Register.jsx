import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { axiosFetch, createFormData, getImageUrl } from '../../../utils';
import { toast } from 'react-hot-toast';
import './Register.scss';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        phone: '',
        description: '',
        isSeller: false,
        profileImage: null
    });
    const [imagePreview, setImagePreview] = useState(null);

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        if (type === 'file') {
            const file = files[0];
            setFormData(prev => ({
                ...prev,
                [name]: file
            }));
            if (file) {
                setImagePreview(getImageUrl(file));
            }
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Validate required fields
            const requiredFields = ['username', 'email', 'password', 'phone', 'description'];
            for (const field of requiredFields) {
                if (!formData[field]) {
                    toast.error(`Please fill in the ${field} field`);
                    return;
                }
            }

            // Create FormData with proper file handling
            const data = createFormData(formData);

            const response = await axiosFetch.post('/auth/register', data, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            if (!response.data.error) {
                toast.success(response.data.message);
                navigate('/login');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Something went wrong!');
        }
    };

    return (
        <div className="register">
            <form onSubmit={handleSubmit}>
                <div className="left">
                    <h1>Create a new account</h1>
                    <label htmlFor="username">Username</label>
                    <input
                        name="username"
                        type="text"
                        placeholder="johndoe"
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="email">Email</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="email"
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="password">Password</label>
                    <input 
                        name="password" 
                        type="password" 
                        onChange={handleChange}
                        required 
                    />
                    <label htmlFor="phone">Phone Number</label>
                    <input
                        name="phone"
                        type="text"
                        placeholder="+1 234 567 89"
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="profileImage">Profile Picture</label>
                    {imagePreview && (
                        <div className="image-preview">
                            <img src={imagePreview} alt="Profile preview" />
                        </div>
                    )}
                    <input
                        type="file"
                        name="profileImage"
                        accept="image/*"
                        onChange={handleChange}
                    />
                </div>
                <div className="right">
                    <h1>I want to become a seller</h1>
                    <div className="toggle">
                        <label htmlFor="isSeller">Activate the seller account</label>
                        <label className="switch">
                            <input
                                name="isSeller"
                                type="checkbox"
                                onChange={handleChange}
                            />
                            <span className="slider round"></span>
                        </label>
                    </div>
                    <label htmlFor="description">Description</label>
                    <textarea
                        placeholder="A short description of yourself"
                        name="description"
                        cols="30"
                        rows="10"
                        onChange={handleChange}
                        required
                    ></textarea>
                    <button type="submit">Register</button>
                </div>
            </form>
        </div>
    );
};

export default Register;
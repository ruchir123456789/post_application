import React from 'react'
import "./Profile.scss"
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { CiTwitter } from "react-icons/ci";
import { FaPinterest } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

import { FaLocationDot } from "react-icons/fa6";
import { IoLanguage } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";

import Posts from "../../Components/Posts/Posts"

const Profile = () => {
    return (
        <div className='profile'>
            <div className="images">
                <img src="https://media.istockphoto.com/id/857146092/photo/sea-of-hands.jpg?s=612x612&w=0&k=20&c=mpZdzYstDIE_OGQ9PivyYdtA5Vq8wwbZF_uazfbfuwo=" alt="" className='cover' />
                <img src="https://www.shutterstock.com/image-photo/multi-ethnic-group-young-people-260nw-2384043083.jpg" alt="" className='profilePic' />
            </div>
            <div className="profileContainer">
                <div className="uInfo">
                    <div className="left">
                        <a href="http://facebook.com"><FaFacebook /></a>
                        <a href="http://facebook.com"><FaInstagram /></a>
                        <a href="http://facebook.com"><CiTwitter /></a>
                        <a href="http://facebook.com"><FaPinterest /></a>
                        <a href="http://facebook.com"><FaLinkedin /></a>


                    </div>
                    <div className="center">
                        <span>Jane Jane</span>
                        <div className="info">
                            <div className="item">
                                <FaLocationDot />
                                <span>amaarica</span>
                            </div>
                            <div className="item">
                                <IoLanguage />
                                <span>Lanuage</span>
                            </div>
                        </div>
                        <button>Fallow</button>

                    </div>
                    <div className="right">
                        <IoMdMail />
                        <BsThreeDotsVertical />
                    </div>
                </div>
                <Posts />
            </div>
        </div>
    )
}

export default Profile
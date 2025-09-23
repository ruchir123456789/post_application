import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import "./Post.scss"

import { BsThreeDots } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaRegCommentDots } from "react-icons/fa";
import { CiShare2 } from "react-icons/ci";

import Comments from '../Comments/Comments';


const Post = ({ post }) => {
    const [commentOpen, setCommentOpen] = useState(false)


    //TEMPORARY
    const liked = false

    return (
        <div className='post'>
            <div className='container'>
                <div className="user">
                    <div className='userInfo'>
                        <img src={post.profilePic} alt="" />
                        <div className='details'>
                            <Link to={`/profile/${post.userId}`} style={{ textDecoration: "none", color: "inherit" }}>

                                <span>{post.name}</span>
                            </Link>
                            <span className='date'>1 min ago</span>

                        </div>
                    </div>
                    <BsThreeDots />
                </div>
                <div className="content">
                    <p>{post.desc}</p>
                    <img src={post.img} alt="" />
                </div>
                <div className="info">
                    <div className="item">
                        {liked ? <FaHeart /> : <FaRegHeart />}
                        12 Likes
                    </div>
                    <div className="item" onClick={() => setCommentOpen(!commentOpen)}>
                        <FaRegCommentDots />
                        12 Comments
                    </div>
                    <div className="item">
                        <CiShare2 />
                        Share
                    </div>
                </div>
                {commentOpen && <Comments />}
            </div>
        </div>
    )
}

export default Post
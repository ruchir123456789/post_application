import React from 'react'
import "./Posts.scss"
import Post from '../Post/Post'
const Posts = () => {

    //TEMPORARY 
    const posts = [
        {
            id: 1,
            name: "John Doe",
            userId: 1,
            profilePic: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
            desc: "Loremddbdd d dd d dnd,dd;d,,d",
            img: "https://t3.ftcdn.net/jpg/01/97/11/64/360_F_197116416_hpfTtXSoJMvMqU99n6hGP4xX0ejYa4M7.jpg"
        },
        {
            id: 2,
            name: "John Doe",
            userId: 2,
            profilePic: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
            desc: "Loremddbdd d dd d dnd,dd;d,,d",
            img: "https://t3.ftcdn.net/jpg/01/97/11/64/360_F_197116416_hpfTtXSoJMvMqU99n6hGP4xX0ejYa4M7.jpg"
        }
    ]


    return (
        <div className='posts'>
            {
                posts.map(post => (
                    <Post post={post} key={post.id} />
                ))
            }
        </div>
    )
}

export default Posts
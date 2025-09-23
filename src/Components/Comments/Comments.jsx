import React from 'react'
import "./Comments.scss"

const Comments = () => {
    //CURRENT USER
    const currentUser = {
        id: 1,
        desc: "Lorem ipsum and the details are wrong and waht to do ",
        name: "jOHN dOE",
        userId: 1,
        profilePicture: "https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_incoming&w=740&q=80"
    }


    //TEMPORARY
    const comments = [
        {
            id: 1,
            desc: "Lorem ipsum and the details are wrong and waht to do ",
            name: "jOHN dOE",
            userId: 1,
            profilePicture: "https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_incoming&w=740&q=80"
        },
        {
            id: 2,
            desc: "Lorem ipsum and the details are wrong and waht to do ",
            name: "jOHN dOE",
            userId: 2,
            profilePicture: "https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_incoming&w=740&q=80"
        }
    ]

    return (
        <div className='comments'>
            <div className='write'>

                <img src={currentUser.profilePicture} alt="" />
                <input type="text" placeholder='comments here ..' />
                <button>Send</button>

            </div>


            {comments.map(comments => (
                <div className='comment'>
                    <img src={comments.profilePicture} alt='' />
                    <div className="info">
                        <span>{comments.name}</span>
                        <p>{comments.desc}</p>
                    </div>
                    <span className='date'>1 hour ago</span>
                </div>
            ))}
        </div>
    )
}

export default Comments
import React from 'react'
import "./Stories.scss"
import { useContext } from 'react'


const Stories = () => {


    //const { currentUser } = useContext() // this feature we wold have to work upon

    const currentUser = {
        id: 5,
        name: "Jone doe",
        img: "https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_incoming&w=740&q=80"
    }

    //TEMPORARY
    const stories = [
        {
            id: 1,
            name: "Jone doe",
            img: "https://static.vecteezy.com/system/resources/thumbnails/007/209/020/small_2x/close-up-shot-of-happy-dark-skinned-afro-american-woman-laughs-positively-being-in-good-mood-dressed-in-black-casual-clothes-isolated-on-grey-background-human-emotions-and-feeligs-concept-photo.jpg"
        },
        {
            id: 2,
            name: "Jone doe",
            img: "https://t3.ftcdn.net/jpg/01/97/11/64/360_F_197116416_hpfTtXSoJMvMqU99n6hGP4xX0ejYa4M7.jpg"
        },
        {
            id: 3,
            name: "Jone doe",
            img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
        },
        // {
        //     id: 4,
        //     name: "Jone doe",
        //     img: "https://plus.unsplash.com/premium_photo-1675129779554-dc86569708c8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aHVtYW4lMjBwb3J0cmFpdHxlbnwwfHwwfHx8MA%3D%3D"
        // },

    ]
    return (
        <div className='stories'>
            <div className='story'>
                <img src={currentUser.img} alt="" />
                <span>{currentUser.name}</span>
                <button>+</button>
            </div>

            {stories.map(story => (
                <div className='story' key={story.id}>
                    <img src={story.img} alt="" />
                    <span>{story.name}</span>
                </div>
            ))}
        </div>
    )
}

export default Stories
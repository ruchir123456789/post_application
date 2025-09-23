import React from "react";
import "./Leftbar.scss";
import { FcBusinessman } from "react-icons/fc";
import { FcCollaboration } from "react-icons/fc";
import { FcPieChart } from "react-icons/fc";
import { FcClock } from "react-icons/fc";
import { FcLandscape } from "react-icons/fc";
import { FcList } from "react-icons/fc";
import { FcPlanner } from "react-icons/fc";
import { FcSwitchCamera } from "react-icons/fc";
import { FcVideoCall } from "react-icons/fc";
import { FcStart } from "react-icons/fc";
import { FcSms } from "react-icons/fc";
import { FcInvite } from "react-icons/fc";
import { FcSelfie } from "react-icons/fc";
import { FcSlrBackSide } from "react-icons/fc";




const Leftbar = () => {
    return (
        <div className="leftbar">
            <div className="container">
                <div className="menu">
                    <div className="user">
                        <img src="https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg" alt="" />
                        <span>Jone Doe</span>
                    </div>
                    <div className="item">
                        <FcCollaboration className="img1" />
                        <span>Friends</span>
                    </div>
                    <div className="item">
                        <FcPieChart className="img1" />
                        <span>Groups</span>
                    </div>
                    <div className="item">
                        <FcClock className="img1" />
                        <span>Clock</span>
                    </div>
                    <div className="item">
                        <FcLandscape className="img1" />
                        <span>memories</span>
                    </div>

                    <hr />


                </div>
                <div className="menu">
                    <span>Your shortcuts</span>

                    <div className="item">
                        <FcList className="img1" />
                        <span>Event</span>
                    </div>
                    <div className="item">
                        <FcPlanner className="img1" />
                        <span>Gaming</span>
                    </div>
                    <div className="item">
                        <FcSwitchCamera className="img1" />
                        <span>Gallery</span>
                    </div>
                    <div className="item">
                        <FcStart className="img1" />
                        <span>Video</span>
                    </div>
                    <div className="item">
                        <FcSms className="img1" />
                        <span>Message</span>
                    </div>

                    <hr />
                </div>
                <div className="menu">
                    <span>Other</span>
                    <div className="item">
                        <FcInvite className="img1" />
                        <span>Fundraiser</span>
                    </div>
                    <div className="item">
                        <FcSelfie className="img1" />
                        <span>Tutorials</span>
                    </div>
                    <div className="item">
                        <FcSlrBackSide className="img1" />
                        <span>Courses</span>
                    </div>

                </div>
            </div>
        </div >
    );
};

export default Leftbar;

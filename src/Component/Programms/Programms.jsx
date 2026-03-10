import React from 'react'
import './Programms.css'

import program_1 from '../../assets/program1.png'
import program_2 from '../../assets/program2.png'
import program_3 from '../../assets/program3.png'

import program_icon1 from '../../assets/program-icon1.png'
import program_icon2 from '../../assets/program-icon2.png'
import program_icon3 from '../../assets/program-icon3.png'

const Programms = () => {
    return (
        <div className="programs">

            <div className="program">
                <img src={program_1} alt="history" />
                <div className="caption">
                    <img src={program_icon1} alt="" />
                    <h3>Check History</h3>
                    <p>View your previous AI activities</p>
                </div>
            </div>

            <div className="program">
                <img src={program_2} alt="explore" />
                <div className="caption">
                    <img src={program_icon2} alt="" />
                    <h3>Explore World</h3>
                    <p>Discover AI tools and smart solutions</p>
                </div>
            </div>

            <div className="program">
                <img src={program_3} alt="chat" />
                <div className="caption">
                    <img src={program_icon3} alt="" />
                    <h3>Let's Talk</h3>
                    <p>Start a conversation with AI assistant</p>
                </div>
            </div>

        </div>
    )
}

export default Programms
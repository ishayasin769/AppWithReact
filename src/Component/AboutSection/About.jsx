import React from 'react'
import './About.css'
import About_img from '../../assets/about.png'
import play_icon from '../../assets/play.png'


const About = () => {
    return (
        <div className='about'>
            <div className="about-left">
                <img className='about-img' src={About_img} alt="About Us" />
                <img className='play-icon' src={play_icon} alt="play" />

            </div>
            <div className="about-right">
                <h3>About website</h3>
                <h2>Discover the Power of AI Assistance</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget ultricies tincidunt, nunc nisl aliquam nisl, eget ultricies nisl nunc eget nisl.lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget ultricies tincidunt, nunc nisl aliquam nisl, eget ultricies nisl nunc eget nisl.
                </p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget ultricies tincidunt, nunc nisl aliquam nisl, eget ultricies nisl nunc eget nisl. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt commodi ipsum dolorem quo illo corrupti soluta? Illo sunt ad omnis odio excepturi error, laborum modi maiores hic dolores magnam.</p>
     
                

            </div>
        </div>
    )
}

export default About

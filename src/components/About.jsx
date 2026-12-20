import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowBack, SchoolOutlined, ExploreOutlined, CodeOutlined } from '@mui/icons-material'
import { Card, CardContent } from '@mui/material';
import { Button } from '@mui/material';
import prgLang from '../assets/pl.jpg'
import webTech from '../assets/wt.jpg'
import tool from '../assets/tool.jpg'
import ai from '../assets/ai.jpg'
import { GitHub } from '@mui/icons-material';
import { LinkedIn } from '@mui/icons-material';
import {IconButton} from '@mui/material';
// import {SchoolOutlinedIcon} from '@mui/icons-material';
// import {ExploreOutlinedIcon} from '@mui/icons-material';
// import {CodeOutlinedIcon} from '@mui/icons-material';


function About() {
    const [intro, setIntro] = useState(true)
    const [abtpara, setAbtpara] = useState(false)
    const [skillpage, setSkillpage] = useState(false)

    const handleClick = ()=>{
        setIntro(false);
        setAbtpara(true);
    }

    const handleSkills = ()=>{
        setAbtpara(false);
        setSkillpage(true);
    }

    const handleArr = () =>{
        setSkillpage(false);
        setAbtpara(true);
    }
  return (
    <div className="wholeAbt">
        <Link to="/"><ArrowBack style={{position:"fixed", color:"white", top:"22px", left:"22px"}} fontSize="large"/></Link>
        
        <div className='profileCard'>
            <h2>PROFILE</h2>
            <div className='pic'></div>
            <h2>Sowmiya Jayakumar</h2>
            <h4>Engineering Student & Developer</h4>
            <div className='roles'>
                <span>Computer Engineering</span>
                <span>Software & AI</span>
                <span>Open to Internship</span>
            </div>
            <div className='links'><IconButton sx={{color:"#ffffff"}} component="a" href="https://github.com/sowmiyaart" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className='git'><GitHub/></IconButton>  <IconButton sx={{color:"#ffffff"}} component="a" href="https://www.linkedin.com/in/sowmiya-j-art/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className='linkedin'><LinkedIn/></IconButton></div>
        </div>
            { intro && <div className='abtDiv intro' onClick={handleClick}>
                    <div>Who Am I <span className='qn'>?</span></div>
                    <h4>Click here to explore about me...</h4>
                </div>}

            { abtpara && <div className='abtDiv'>
                <h1>About Me</h1>
                <p className='summary'>I'm a third-year Computer Science and Engineering student at SASTRA Deemed University, passionate about <span>software engineering, full-stack development, and Artificial Intelligence</span>. I enjoy learning by building, exploring new technologies, and turning ideas into practical solutions. Through hands-on projects and continuous learning, I'm working towards becoming a versatile developer who creates meaningful technology.</p>
                <div className='abtStack'>
                    <Card className='others'>
                        <CardContent>
                            <h4 style={{marginBottom:"5px"}}><SchoolOutlined sx={{ color: '#2DD4BF', fontSize: 28 }} />  Education</h4>
                            <p><span>Degree:</span> B.Tech - CSE</p>
                            <p><span>College:</span> SASTRA Deemed University, Kumbakonam.</p>
                            <p><span>Graduation:</span> 2028</p>
                        </CardContent>
                    </Card>
                    <Card className='others'>
                        <CardContent>
                            <h4 style={{marginBottom:"5px"}}><ExploreOutlined sx={{ color: '#2DD4BF', fontSize: 28 }} />  Interest</h4>
                            <p>● Software Engineering</p>
                            <p>● Full-Stack Development</p>
                            <p>● Artificial Intelligence</p>
                            <p>● Other Emerging Technology</p>
                        </CardContent>
                    </Card>
                    <Card className='others skillBox' onClick={handleSkills}>
                        <CardContent>
                            <h4 style={{marginBottom:"5px"}}><CodeOutlined sx={{ color: '#2DD4BF', fontSize: 28 }} />  Skils</h4>
                            <p>Click here to explore..</p>
                        </CardContent>
                    </Card><br />
                </div>
                <Button className='btn' variant='contained' component='a' href='./public/Resume.pdf' target='_blank' rel='noopener noreferrer'>View Resume</Button>
                <Button variant='outlined'><Link to={'/project'}>View My Work</Link></Button>
            </div>}

            { skillpage && <div className='abtDiv skillPage'>
                
                <h1><ArrowBack className='arr' style={{color:"white"}} fontSize="large" onClick={handleArr}/>  Technical Skills</h1>
                <div className='container'>
                    <Card className='skillCard'>
                        <CardContent>
                            <h3>Programming Languages</h3>
                            <p>Python</p>
                            <p>C++</p>
                            <p>JavaScript</p>
                            <p>Java</p>
                        </CardContent>
                        <img className="spic" src={prgLang} alt="Programming" />
                    </Card>

                    <Card className='skillCard'>
                        <CardContent>
                            <h3>Web Technologies</h3>
                            <p>HTML5</p>
                            <p>CSS3</p>
                            <p>React.js</p>
                            <p>Django</p>
                        </CardContent>
                        <img className="spic" src={webTech} alt="Web development" />
                    </Card>

                    <Card className='skillCard'>
                        <CardContent>
                            <h3>Tools & Platforms</h3>
                            <p>Visual Studio Code</p>
                            <p>Git</p>
                            <p>GitHub</p>
                            <p>Google Colab</p>
                        </CardContent>
                        <img className="spic" src={tool} alt="Developer tools" />
                    </Card>

                    <Card className='skillCard'>
                        <CardContent>
                            <h3>Libraries & AI/ML (Basics)</h3>
                            <p>NumPy</p>
                            <p>Scikit-learn</p>
                            <p>Machine Learning</p>
                        </CardContent>
                        <img className="spic" src={ai} alt="AI and machine learning" />
                    </Card>
                </div>
            </div>}
    </div>
  )
}

export default About
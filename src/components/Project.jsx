import React, {useState} from 'react'
import uno from '../assets/uno.jpg'
import sps from '../assets/sps.jpg'
import flames from '../assets/flames.jpeg'
import portfolio from '../assets/portfolio.jpg'
import ai from '../assets/ai.jpg'
import { Link } from 'react-router-dom'
import { ArrowBack } from '@mui/icons-material'
import { Button } from '@mui/material'
import ProCards from './ProCards'


function Project() {
  const [intern, setIntern] = useState(true);
  const [research, setResearch] = useState(false);
  const [games, setGames] = useState(false);

  const handleIntern = ()=>{
    setIntern(true);
    setGames(false);
    setResearch(false);
  }

  const handleResearch = ()=>{
    setIntern(false);
    setGames(false);
    setResearch(true);
  }

  const handleGames = ()=>{
    setIntern(false);
    setGames(true);
    setResearch(false);
  }

  const projects = [
  {
    idx:1,
    id: 3,
    title: "UNO Website",
    image: uno,
    description: "A browser-based multiplayer-inspired UNO game developed using React. The project recreates the core gameplay mechanics, including card distribution, turn management, special action cards, and an interactive user interface. It focuses on providing an engaging user experience while demonstrating component-based architecture and state management.",
    features:"Interactive card gameplay.\nSprite sheet-based card visuals.\nDynamic card rendering.\nPlayer interaction and game controls.",
    tech:"HTML5 • CSS3 • JavaScript • Sprite Sheet",
    links:"https://uno-play-ashen.vercel.app/"
  },
  {
    idx:2,
    id: 3,
    title: "Stone Paper Scissors",
    image: sps,
    description: "A simple and interactive Stone Paper Scissors game where users compete against the computer. The application uses random move generation, score tracking, and instant result updates to create a smooth and enjoyable gameplay experience while strengthening JavaScript logic and DOM manipulation skills.",
    features:"User selection of stone, paper, or scissors.\nRandomized computer moves.\nAutomatic winner determination.\nGame result display.",
    tech:"HTML5 • CSS3 • JavaScript",
    links:"https://sowmiyaart.github.io/Stone_Paper_Scissors/"
  },
  {
    idx:3,
    id: 3,
    title: "Flames Game",
    image: flames,
    description: "A fun, interactive web application that implements the FLAMES name compatibility game using character-matching and elimination logic to determine relationship categories.",
    features:"Input of two names.\nCharacter matching and removal.\nFLAMES elimination algorithm.\nDisplay of the final relationship category.",
    tech:"HTML5 • CSS3 • JavaScript",
    links:"https://sowmiyaart.github.io/Flames_Game/"
  },
  {
    idx:4,
    id: 2,
    title: "Thermography AI",
    image: ai,
    description: "A deep learning-based approach for classifying breast thermal images into Normal and Abnormal categories using a hybrid ResNet50, CNN, and Vision Transformer (ViT) architecture.",
    features:"Thermal image preprocessing.\nHybrid deep learning architecture.\nFeature extraction and classification.\nModel training and performance evaluation.\nAchieved 90% classification accuracy in the reported model.",
    tech:"Python • TensorFlow/Keras • OpenCV • NumPy • ResNet50 • CNN • ViT • Google Colab"

  },
  {
    idx:5,
    id: 1,
    title: "Portfolio",
    image: portfolio,
    description: "An interactive 3D portfolio website built with React and React Three Fiber to showcase my projects, skills, and journey as a developer. The website combines modern UI design with 3D elements, animations, and interactive experiences to create a unique and engaging way to explore my work.",
    features:"About and introduction section.\nDedicated project showcase.\nTechnical skills presentation.\nProfessional profile links.\nInteractive navigation between pages.",
    tech:"React.js • JavaScript • React Three Fiber • Three.js • MUI • CSS3 • HTML5",
    links:"https://portfolio-delta-peach-38.vercel.app/"
  }

];
  return (
    <div className='projectPage'>
      <Link to="/about"><ArrowBack style={{position:"fixed", color:"white",marginLeft:"5px"}} fontSize="large"/></Link> 
      <h1 className='proh1'>Projects</h1>
      <div className='quote'>
        <h2 className='fh2'>while( "<span style={{color: "#ffffff"}} >Curiosity</span>" && "<span style={{color: "#fffff"}}>Idea</span>"):</h2>
        <h2 className='sh2'>Loading <span className='qn1'>"Projects" ...</span></h2>
      </div>
      <div className='nav'>
        <Button variant='contained' onClick={handleIntern}>Intern Projects</Button>
        <Button variant='contained' onClick={handleResearch}>Research and Paper Publishments</Button>
        <Button variant='contained' onClick={handleGames}>Games</Button>

      </div>
      <div className='allcards'>
        {
          projects.map((project)=>(
          <React.Fragment key = {project.idx}>
            {project.id == 1 && intern && (
              <ProCards key={project.id} image={project.image} title={project.title} description={project.description} tech={project.tech} features={project.features} links={project.links} />
            )}

            {project.id == 2 && research && (
              <ProCards key={project.idx} image={project.image} title={project.title} description={project.description} tech={project.tech} features={project.features} />
            )}

            {project.id == 3 && games && (
              <ProCards key={project.id} image={project.image} title={project.title} description={project.description} tech={project.tech} links={project.links} features={project.features} />
            )}
          </React.Fragment>
          ))
        }
      </div>
    </div>
  )
}

export default Project
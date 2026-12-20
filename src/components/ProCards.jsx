import React, { useEffect, useRef, useState } from 'react'
import { Card, CardContent, Typography, CardMedia } from '@mui/material'
import {List, ListItem, ListItemText} from '@mui/material'
import {Button} from '@mui/material'


function ProCards(props) {
  const cardRef = useRef(null)
  const [visible,setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry])=>{
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  },[])
  return (
    <Card ref={cardRef} className={`dispcard ${visible ? 'show' : ''}`} onClick={props.onClick} sx={{ width : "80%",display:"flex" , cursor:"pointer", margin: "30px auto", borderRadius: 3,border: "1px solid rgba(79, 209, 197, 0.35)",
      background: `
        radial-gradient(circle at 15% 20%, rgba(79, 209, 197, 0.13), transparent 35%),
        radial-gradient(circle at 85% 75%, rgba(139, 124, 255, 0.13), transparent 35%),
        #0e2a35`}}>
        <CardMedia className='imgtag' sx={{width: "40%", objectFit:"contain",height:"220px",backgroundColor: "transparent",boxSizing:"border-box", "@media (max-width: 940px)":{width:"100%", height:"250px",backGroundColor: '#123A43', objectFit:"cover"}}} component={"img"} image={props.image} alt={props.title}></CardMedia>
        <CardContent className='cardCnt' sx={{ flex: 1,}}>
            <Typography variant='h4' sx={{ marginBottom: "12px",}}>{props.title}</Typography>
            <Typography className='cpara' variant="body1" sx={{ marginBottom: "15px",borderLeft: "3px solid #4FD1C5", padding:"10px"}}>{props.description}</Typography>
            <Typography variant='h6'>Core Features:</Typography>
            <List dense disablePadding>
              {
                props.features.split("\n").map((feature, index)=>(
                  <ListItem key={index} disablePadding>
                    <ListItemText className='lst' primary={<Typography>● {feature}</Typography>} />
                  </ListItem>
                ))
              }
            </List>
            <Typography variant="body2" sx={{color: "#9FC7C5", margin: "10px auto"}}>{props.tech}</Typography>
            { props.links && (<Button className='btn' component="a" href={props.links} target="_blank" variant="contained" sx={{color: "#C9E7E4", margin: "15px"}}>Live Demo ↗</Button>)}


        </CardContent>
    </Card>
  )
}

export default ProCards
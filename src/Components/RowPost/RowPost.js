import React,{useEffect,useState} from 'react'
import Youtube from 'react-youtube'
import './RowPost.css'
import axios from '../../axios'
import {imageUrl} from '../../Constants/Constant'
function RowPost(props) {
   const [movies,setMovies] = useState([])
   const [urlId,setUrlId] =useState('')
    useEffect(()=>{
        axios.get(props.url).then(Response=>{
            console.log(Response.data)
            setMovies(Response.data.results)
        }).catch(err=>{
            
        })

    }, [])
      const opts = {
      height: '390',
      width: '100%',
      playerVars: {
        // https://developers.google.com/youtube/player_parameters
        autoplay: 0,
      },
    };
    const handlemovie =(id)=>{
       console.log(id)
       
    }
  return (
    <div className='row'>
      <h2>{props.title}</h2>
      <div className='posters'>
        {movies.map((obj)=>
            <img onClick={()=>handlemovie(obj.id)} className={ props.isSmall ? 'smallPoster'  :'poster'} alt='poster' src={`${imageUrl+obj.backdrop_path}`}/>

        )}
       
       

      </div>
      <Youtube opts={opts} videoId="2g811Eo7K8U"/>

    </div>
  )
}

export default RowPost

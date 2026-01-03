import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Card from './components/card.jsx'
let arr=[{name:"zomato",image:"https://b.zmtcdn.com/data/o2_assets/d1eee2be61cf47e2332cb7c49475c0981739777714.png",color:"#ffe5e8", para:"Get the app now to start ordering your favorite dishes!",bc:"pink"},
  {name:"blinkit",image:"https://b.zmtcdn.com/data/o2_assets/071cb96db84f20eea3a39804e113bdee1739777655.png",color:"#fff5d3",para:"Choose from 10,000+ products & get them delivered in minutes",bc:"yellow"},
  {name:"districk",image:"https://b.zmtcdn.com/data/o2_assets/38bf2d77d9391b8b1866e3ae2b5fe19a1739777683.png",color:"#f5effe",para:"Choose from 10,000+ products & get them delivered in minutes",bc:"#a13ce0"},
  {name:"hyperpure",image:"https://b.zmtcdn.com/data/o2_assets/9207cd0fc68c4ac55cfd3bfa00c02a351739777699.png",color:"#ffeaed",para:"Choose from 10,000+ products & get them delivered in minutes",bc:"pink"}
]


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1></h1>
    <div style={{display:"flex", justifyContent:"center", alignItems:"center" ,backgroundColor:"white", height:"700px", width:"1300px", overflowX:"hidden",marginLeft:"0px" ,position:"relative"}}>
    
    {arr.map(each=><Card rk={each}/>)}
    </div>
  </StrictMode>
)

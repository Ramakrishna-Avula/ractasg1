function Card(a){
    return(
        <div style={{backgroundColor:a.rk.color, height:"500px", width:"300px", padding:"15px", margin:"15px" , borderRadius:"15px",border:"4px solid",borderColor:a.rk.bc}}>
            <img style={{width:"250px", height:"250px",borderRadius:"15px"}} src={a.rk.image}/>
            <h2 style={{color:"black"}}>{a.rk.name}</h2>
            <p style={{color:"gray"}}>{a.rk.para}</p>
            <button style={{color:"black",backgroundColor:"white"}}>get it app now</button>
        </div>
    )
}
export default Card 
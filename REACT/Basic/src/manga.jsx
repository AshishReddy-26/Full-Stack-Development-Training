const Manga=(props)=>{
    console.log(props);
    return(
        <div>
           <img src={props.data.image} height="350px" width="500px"/>
           <h2>{props.data.name}</h2>
           <p>{props.data.intro}</p>
           <p>
            price:<span>{props.data.price}</span>
           </p>
        </div>
    );
};
export default Manga;
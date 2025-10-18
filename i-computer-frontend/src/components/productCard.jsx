function ProductCard(props){
    console.log(props)
    return(
        <div>
        <h1>{props.name}</h1>
        <img src={props.img}/>
        <p>price LKR : {props.price}</p>
      </div>
    )
}

export default ProductCard
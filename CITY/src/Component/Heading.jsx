
const Heading=function(props){
    return(
        // can write js in html
        <div>
            <h2>Welcome {props.name}</h2>
            <h2>Pass Year: {props.year}</h2>
        </div>
    )

}
export default Heading;

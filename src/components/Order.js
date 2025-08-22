export default function Order({order}){
    return(
    <>
        <h1>
            Order placed Successfully
        </h1>
        {
            order.map((item)=>
            <li key={item.id}>
                <img src={item.image}/>
                <ul>
                    <li>
                        {item.title} {item.price}
                    </li>
                </ul>
            </li>)
        }
        </>
    )
}
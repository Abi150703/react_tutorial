import React from 'react'

export default function Order({ order }) {
    return (
        <>
            <h1>
                Order placed Successfully
            </h1>
            <div className='main-container'>

            {

                order.map((item) =>
                    <div className="container">
                        <li key={item.id}>
                            <img src={item.image} width="100px" height="100px" />
                            <ul>
                                <li>
                                    {item.title} {item.price}
                                </li>
                            </ul>
                        </li>
                    </div>)

            }
            </div>

        </>
    )
}
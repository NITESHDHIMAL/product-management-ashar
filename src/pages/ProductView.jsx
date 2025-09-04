import React from 'react'
import { useParams } from 'react-router'

const ProductView = () => {

    const { id } = useParams();

    const allData = JSON.parse(localStorage.getItem('products'))

    const singleData = allData[id];

    console.log("single data", singleData)

    return (
        <div>
            <h1>ProductView </h1>
            <div>
                <h1>{singleData?.name}</h1>
                <p>{singleData?.description}</p>
                <img src={singleData?.image} alt="product_image" />
            </div>
        </div>
    )
}

export default ProductView
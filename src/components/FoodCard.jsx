import Image from 'next/image';
import React from 'react';

const FoodCard = ({food}) => {
    const{dish_name,category,price,description,image_link}=food
    return (
        <div className='p-4 border border-amber-500'>
            <Image
            src={image_link}
            alt={dish_name}
            height={100}
            width={100}
            />
            <h1>Title: {dish_name}</h1>
            <p>Category: {category}</p>
            <p>Price: {price}</p>
            <p>Description: {description}</p>
        </div>
    );
};

export default FoodCard;
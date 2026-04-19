import Image from 'next/image';
import React from 'react';

const FoodCard = ({food}) => {
    const{name,category,price,description,image}=food
    return (
        <div className='p-4 border border-amber-500'>
            <Image
            src={image}
            alt={name}
            height={100}
            width={100}
            />
            <h1>Title: {name}</h1>
            <p>Category: {category}</p>
            <p>Price: {price}</p>
            <p>Description: {description}</p>
        </div>
    );
};

export default FoodCard;
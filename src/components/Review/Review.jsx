import React, { useEffect, useState } from 'react';
import { getDataBaseCart } from '../../utilities/fakedb';
import fakeData from '../../fakeData/fakeData';

const Review = () => {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const savedCart = getDataBaseCart();
        const productKeys = Object.keys(savedCart);
        const cartProducts = productKeys.map(key => {
            const product = fakeData.find(product => product.key === key);
            product.quantity = savedCart[key];
            return product;
        });
        setCart(cartProducts);
    }, []);
    return (
        <div>
            <h1>Cart Items : {cart.length}</h1>
        </div>
    );
};

export default Review;
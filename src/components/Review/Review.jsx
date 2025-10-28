import { useEffect, useState } from 'react';
import { getDataBaseCart } from '../../utilities/fakedb';
import fakeData from '../../fakeData/fakeData';
import ReviewItem from '../ReviewItem/ReviewItem';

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
        // setCart(cartProducts);
    }, []);
    // const totalQ = cart.reduce((total, item)=> total + item.quantity , 0)
    console.log(total);

    return (
        <div className='review-item'>
            <h1>Cart Items : {cart.length}</h1>
            {
                cart.map(pd => <ReviewItem key={pd.key} product={pd}></ReviewItem>)
            }
        </div>
    );
};

export default Review;
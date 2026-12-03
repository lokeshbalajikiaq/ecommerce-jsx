import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function ViewCart() {

    const storedUser = localStorage.getItem("user");

    const user = storedUser ? JSON.parse(storedUser) : null;

    const [cartItems, setCartItems] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        fetchCartItems();
    }, []);

    const fetchCartItems = async () => {

        try {
            const response = await axios.get(`http://localhost:8052/cart/${user.userId}`);

            setCartItems(response.data)
            console.log(response.data)
        } catch (e) {
            console.log("Failed to fetch Cart Items ", e);
        }
    }


    // Reduce ES6 Fetaure
    const getTotalPrice = () => {
        return cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    }

    const handleQuantityChange = async (item, newQuantity) => {
        if (newQuantity < 1) {
            return;
        }

        const request = {
            userId: item.userId,
            productId: item.productId,
            quantity: newQuantity
        }
        try {
            const respone = await axios.put("http://localhost:8052/cart/update", request);
            // setCartItems(respone.data)
            fetchCartItems();


        } catch (e) {
            console.log("Failed to update quantity");
        }

    }

    const handleRemoveItem = async (productId) => {

        try {
            await axios.delete(`http://localhost:8052/cart/remove/${productId}?userId=${user.userId}`)
            // Using PathVariable and RequestParam
            fetchCartItems();
        } catch (e) {
            console.log(e)
        }
    }

    const handlePlaceOrder = async () => {
        
        const request = {
            userId : user.userId
        }

        try {
            const response = await axios.post("http://localhost:8053/orders" ,request)
            console.log(response)
            const orderId = response.data.orderId;

            navigate(`/orderSummary/${orderId}`)
            
            if(!orderId) {
                alert("Failed to place the order, Please try again.")
            } else {
                console.log("order placed here")

            }

        }catch(e) {
            console.log(e)
        }

    }

    return (
        <div className="container py-5">

            <div className="d-flex justify-content-between">
                <h3> Cart Items: </h3>
                <h3> Total Price : {getTotalPrice()} </h3>
            </div>

            {
                cartItems.length === 0 ? (
                    <div className="d-flex align-items-center flex-column mt-5">
                        <img src="https://m.media-amazon.com/images/G/31/cart/empty/kettle-desaturated._CB424694257_.svg" alt="Missing Cart Items" width="300px" />

                        <div>
                            <h4> Missing Cat Items </h4>
                            <p> Login to see the items you added previously. </p>
                            <p className="btn btn-lg btn-success">
                                <Link to="/login" className="text-white text-decoration-none"> Login </Link>
                            </p>
                        </div>
                    </div>
                )
                    :

                    (
                        <>
                            {
                                cartItems.map((item, index) => (

                                    <div className="row mb-3 p-3 shadow rounded-4" key={item.id || index}>

                                        <div className="col-lg-3">
                                            <img src={item.product.imageData}
                                                alt={item.product.name}
                                                style={{ width: '300px', height: 'auto', objectFit: 'cover' }}
                                                className="img-fluid"
                                            />
                                        </div>

                                        <div className="col-lg-9">
                                            <div className="card-body">
                                                <h5 className="card-title"> {item.product.name} </h5>
                                                <p className="card-text">
                                                    {
                                                        item.product.description.length > 200
                                                            ? item.product.description.substring(0, 200) + "..."
                                                            : item.product.description
                                                    }
                                                </p>
                                            </div>

                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <h6> Price : {item.product.price} </h6>

                                                    <div className="d-flex align-items-center">
                                                        <h6 className="me-2"> Quantity: </h6>
                                                        <button className="btn btn-outline-secondary btn-sm me-2"
                                                            onClick={() => handleQuantityChange(item, item.quantity - 1)}>
                                                            -
                                                        </button>
                                                        <span> {item.quantity} </span>
                                                        <button className="btn btn-outline-secondary btn-sm ms-2"
                                                            onClick={() => handleQuantityChange(item, item.quantity + 1)}>
                                                            +
                                                        </button>
                                                    </div>

                                                    <h6> Total : {item.product.price * item.quantity} </h6>
                                                </div>
                                                <button className="btn btn-danger" onClick={() => handleRemoveItem(item.productId)}> Remove </button>
                                            </div>
                                        </div>
                                    </div>


                                ))
                            }

                            <div className="text-end mt-3">
                                <button className="btn btn-success btn-lg"
                                onClick={handlePlaceOrder}>
                                    Place Order
                                </button>
                            </div>
                        </>
                    )
            }

        </div>
    )
}

export default ViewCart;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function OrderSummary() {

    const {orderId} = useParams();
    const [order, setOrder] = useState("");

    useEffect(() => {
        fetchOrder();
    },[orderId])
    
    // Whenever orderId changes, then fetching order information from database. 

    async function fetchOrder() {
        try {
            const response = await axios.get(`http://localhost:8053/orders/${orderId}`)
            setOrder(response.data);
            console.log(response.data)
        }catch(e) {
            console.log("Failed to fetch order", e)
        }

        if(!order) {
            return(
                <div className="container py-5">
                    Header

                    <div className="alert alert-danger"> Loading Order Summary.... </div>
                </div>
            )
        }
    }

    const items = Array.isArray(order.items) ? order.items : [];

    return(
        <div className="container py-5">
            
            <h3 className="fw-semibold"> Order Summary </h3>
            
            <div className="">
                <strong> Order ID: </strong> {order.orderId} <hr />
                <strong> Placed At: </strong> {new Date(order.placedAt).toLocaleString()} <hr />
                <strong> Status: </strong> {order.status} <hr />
            </div>

            <ul className="list-group mb-4">
                {
                    items.map((item, index) => (
                        <li className="list-group-item" key={index}>
                            <div className="row d-flex align-items-center">
                                <div className="col-md-2">
                                    <img className="img-thumbnail" 
                                    src={item.product.imageData} 
                                    alt={item.product.name}
                                    style={{ width: '300px', height: 'auto', objectFit: 'cover' }}
                                    />
                                </div>
                                <div className="col-md-7">
                                    <h6 className="mb-1 fw-semibold"> {item.product.name} </h6>
                                    <p className="text-muted">
                                        {item.product.description?.substring(0, 100)}...
                                    </p>
                                </div>

                                <div className="col-md-3 text-end">
                                    <div> <strong> Qty: </strong> {item.quantity} </div>
                                    <div> <strong> Price: </strong> <i className="bi bi-currency-rupee"></i> {item.price} </div>
                                </div>
                            </div>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}

export default OrderSummary;
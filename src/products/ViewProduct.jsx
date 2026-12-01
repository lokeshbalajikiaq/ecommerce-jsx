import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

function ViewProduct() {

    // To get data from Path Variable
    const [productId, setProductId] = useState(useParams().id);

    // const {id} = useParams();

    // const [productId, setProductId] = useState(id);

    const [product, setProduct] = useState({});

    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    const navigate = useNavigate();

    useEffect(() => {
        getSingleProduct();
    }, []);

    async function getSingleProduct() {

        try {

            const response = await axios.get(`http://localhost:8051/products/image/${productId}`);
            setProduct(response.data);

        } catch (e) {
            console.log("Failed to fetch Product", e);
        }

    }

    const handleEditProduct = () => {
        navigate(`/editProduct/${productId}`)
    };

    const handleAddToCart = async () => {

        if (!user) {
            navigate("/login")
            return;
        }

        const request = {
            userId: user.userId,
            productId: product.id,
            quantity: 1
        }

        try {
            const response = await axios.post("http://localhost:8052/cart/add", request);
            console.log(response);

            navigate("/viewCart")
        } catch (e) {
            console.log(e)
            toast.error("Failed to add item to cart")
        }

    }

    return (
        <div className="container py-5">

            <div className="card border-0 rounded-4 shadow p-4 p-md-4">
                <div className="row">
                    <div className="col-md-3">
                        {
                            product.imageData
                            &&
                            <img src={product.imageData} alt={product.name} className="card-img-top" style={{ objectFit: "cover" }} />
                        }
                    </div>
                    <div className="col-md-9">
                        <div class="card-body">
                            <h5 class="card-title"> {product.name} </h5>

                            <p class="card-text"> {product.description} </p>

                            <p className="card-text fw-semibold"> Product Price : {product.price} </p>

                            <div className="d-grid gap-2">
                                <button className="btn btn-success btn-lg w-100"
                                    onClick={handleAddToCart}
                                >
                                    Add To Cart
                                </button>

                                {
                                    user && user?.credential?.roleBasedAuthority === "ROLE_ADMIN" && (

                                        <button className="btn btn-success btn-lg w-100"
                                            onClick={handleEditProduct}
                                        >
                                            Edit Product
                                        </button>

                                    )
                                }


                            </div>

                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer position="top-center" autoClose={3000} />
        </div>
    )

}

export default ViewProduct; 
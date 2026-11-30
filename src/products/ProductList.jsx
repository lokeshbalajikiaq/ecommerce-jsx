import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function ProductList() {

    const [products, setProducts] = useState([]);

    // useNavigate
    const navigate = useNavigate();

    // useLocation
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const name = queryParams.get('name') || "";
    const category = queryParams.get('category') || "";
    const price = queryParams.get('price') || "";
    const available = queryParams.get('available') || "";
    const brand = queryParams.get('brand') || "";

    const [filter, setFilter] = useState({
        name: "",
        category: "",
        price: "",
        available: "",
        brand: ""
    });

    useEffect(() => {
        fetchProducts();
    }, [location.search]);

    async function fetchProducts() {

        try {

            // updated this code for Filters

            const params = new URLSearchParams(location.search);

            let response;

            if (params.toString() !== "") {
                response = await axios.get(`http://localhost:8051/products/filter?${params.toString()}`);
            } else {
                response = await axios.get("http://localhost:8051/products/image")
            }

            setProducts(response.data);
            console.log(response.data)

        } catch (e) {

            console.log("Error fetching Products", e)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilter({ ...filter, [name]: value });
    }

    const handleClear = () => {
        setFilter({
            name: "",
            category: "",
            price: "",
            available: "",
            brand: ""
        })
    }


    const handleFilterSubmit = async (e) => {

        e.preventDefault();

        try {
            const newParams = new URLSearchParams();
            // ?name=abc & category=xyz
            Object.entries(filter).forEach(([key, value]) => {
                if (value) {
                    newParams.append(key, value);
                }
            });
            navigate(`/products?${newParams.toString()}`);
        } catch (e) {

        }
    }

    return (
        <div className="container py-5">

            <div className="row">
                <div className="col-lg-3 mb-4">
                    <div className="card shadow rounded-4 p-3 p-md-4">
                        <div className="text-center mb-4">
                            <h4 className="fw-bold text-dark"> Filters </h4>
                        </div>

                        <form onSubmit={handleFilterSubmit}>
                            <div className="form-floating mb-3">
                                <input type="text" id="name" name="name"
                                    className="form-control"
                                    value={filter.name}
                                    onChange={handleChange} />
                                <label> Product Name </label>
                            </div>

                            <div className="form-floating mb-3">
                                <input type="number" id="price" name="price"
                                    className="form-control"
                                    value={filter.price}
                                    onChange={handleChange} />
                                <label> Product Price </label>
                            </div>

                            <div className="form-floating mb-3">
                                <input type="text" id="brand" name="brand"
                                    className="form-control"
                                    value={filter.brand}
                                    onChange={handleChange} />
                                <label> Product Brand </label>
                            </div>

                            <div className="mb-3 d-flex justify-content-center">
                                <button type="button" className="btn btn-primary btn-md me-2" onClick={handleClear}> Clear </button>
                                <button type="submit" className="btn btn-secondary btn-md"> Apply </button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="col-lg-9">
                    <div className="row">
                        {
                            products.length > 0 ? (
                                products.map((product, index) => (
                                    <div className="col-md-6 col-xl-4 mb-4" key={product.id || index}>

                                        <Link to={`/viewProduct/${product.id}`} className="text-decoration-none">
                                            <div className="card h-100 shadow border-0 rounded-4 p-4 p-md-4">
                                                <img src={product.imageData} alt={product.name} className="card-img-top" style={{ height: "220px", objectFit: "cover" }} />
                                                <div className="card-body">
                                                    <h5 className="card-title">
                                                        {product.name.length > 60 ? product.name.substring(0, 60) + "..." : product.name}
                                                    </h5>
                                                    <p className="card-text">
                                                        {product.description.length > 100 ? product.description.substring(0, 100) + "..." : product.description}
                                                    </p>
                                                    <p className="card-text fw-bold"> {product.price} </p>
                                                    <p className="card-text fw-bold"> {product.stock} </p>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                ))
                            )
                                :
                                (<> </>)
                        }
                    </div>
                </div>


            </div>
        </div>
    )
}

export default ProductList;
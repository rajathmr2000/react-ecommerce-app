import { useEffect } from 'react';
import CartItem from '../components/cart/CartItem';
import PaymentForm from '../components/checkout/PaymentForm';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUserCart, deleteCart } from '../redux/slices/cartSlice';
import { useAuth } from '../context/authContect';
import { savePayment } from '../redux/slices/checkoutSlice';
import { placeOrder } from '../redux/slices/orderPlacement';
import { Link, useNavigate } from 'react-router-dom';
import LoaderOverlay from '../components/LoaderOverlay';

const Payment = () => {
    const { userId, contactNo } = useAuth();
    const dispatch = useDispatch();
    const { items = [], loading } = useSelector((state) => state.cart);
    const { payment } = useSelector((state => state.checkOut))
    const { address } = useSelector((state => state.checkOut))
    const { status: orderStatus } = useSelector((state => state.orderPlacement));
    const navigate = useNavigate();


    const handleRemove = (id) => {
        dispatch(deleteCart(id))
    };

    const placeOrderWithData = () => {
        let orderData = {
            "userId": userId,
            "products": items?.map((product) => {
                return {
                    productId: product?.product?.id,
                    quantity: parseInt(product?.quantity)
                }
            }),
            "paymentStatus": "PAID",
            "orderStatus": "CONFIRMED",
            "shippingAddress": {
                "firstName": address?.firstName,
                "lastName": address?.lastName,
                "addressLine1": address?.address,
                "addressLine2": address?.apartment,
                "city": address?.city,
                "zipcode": address?.zip,
                "contactNo": contactNo
            }
        }
        dispatch(placeOrder(orderData))
    }

    const handlePaymentSubmit = (data) => {
        dispatch(savePayment(data))
        placeOrderWithData()
    }

    useEffect(() => {
        dispatch(fetchUserCart(userId))
    }, [dispatch, userId])

    if (loading) return <div>Loading...</div>


    if (orderStatus == "succeeded") {
        alert("Order Placed");
        navigate('/orders', {
            replace: true,
            state: {}
        });
    } else if (orderStatus == "failed") {
        alert("Something went wrong")
    }

    return (
        <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
                <h1 className="text-3xl font-bold mb-6">Checkout</h1>

                <div className="mb-6">
                    <div className="flex gap-2 text-lg">
                        <span className="font-semibold text-gray-500">Address</span>
                        <span className="font-semibold text-black"> / Payment</span>
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">Payment Details</h2>
                    <PaymentForm info={payment} onSubmit={handlePaymentSubmit} disablePay={items.length <= 0}/>
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold mb-4">Your cart</h2>

                { items && items.length > 0 ? 
                <div className="bg-white rounded shadow p-4">
                    {items?.map((item) => <CartItem item={item} onRemove={handleRemove} />)}
                </div> : <Link to="/" className='underline'>Go Home to Buy products</Link>
                }
            </div>
            {
                orderStatus == "loading" ? <LoaderOverlay /> : null
            }
        </div>
    );
};

export default Payment;

import './PlaceOrder.css'
import CartTotals from "../CartTotals/CartTotals";

const PlaceOrder = () => {
  return (
    <div className="PlaceOrder py-15!">
      <div className="container">
        <div className="content flex justify-between max-md:flex-col gap-2">
          <div className="delivery-info w-[40%] max-md:w-full">
            <h2 className='text-3xl font-semibold mb-8!'>Delivery Information</h2>
            <form>
              <div className="fullName">
                <input type="text" placeholder="First Name" />
                <input type="text" placeholder="Last Name" />
              </div>
              <input type="email" placeholder="Email address" />
              <input type="text" placeholder="street" />
              <div className="city-state">
                <input type="text" placeholder="City" />
                <input type="text" placeholder="State" />
              </div>
              <div className="zip-country">
                <input type="text" placeholder="Zip code" />
                <input type="text" placeholder="Country" />
              </div>
              <input type="tel" placeholder="Phone" />
            </form>
          </div>
          <CartTotals buttonText={"Proceed to payment"}/>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;

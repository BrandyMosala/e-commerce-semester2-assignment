import React, {useState} from "react";
const ShoppingCart = () => {
    const [cartSneaker,setSneaker ] = useState([
        {id: 101, name: "New Balance 600", quantity:2, price:2999},
        {id: 102, name: "Nike dunks", quantity: 4, price: 1999},
        {id: 103, name:"Adidas campus", quantity: 4, price: 1500}
        
    ]);

    const removeSneaker = (id) => {
        setSneaker(cartSneaker.filter(sneaker =>sneaker.id !== id));
    };

   const update = (id, quantity) => {
  if (quantity < 1) return;
  setSneaker(
    cartSneaker.map(sneaker =>
      sneaker.id === id ? { ...sneaker, quantity: quantity } : sneaker
    )
  );
};


    return (
        <div>
        <h3>Shopping Cart</h3>
        <ul className="cart">
            {cartSneaker.map(sneaker => (
                <li key={sneaker.id} className="item">
                    <div className="btn-group">
                    <span className="price-info"> {sneaker.name} - R{sneaker.price} x {sneaker.quantity} </span>
                    <button onClick={()=> update(sneaker.id, sneaker.quantity + 1)} className="add-btn"> + </button>
                    <button onClick={()=>update(sneaker.id, sneaker.quantity - 1) } disabled={sneaker.quantity === 1} className="less-btn"> - </button>
                    <button onClick={()=>removeSneaker(sneaker.id)} className="remove-btn">Remove</button>
                    </div>

                </li>
            )

            )}
        </ul>

        </div>

    );
    

};
export default ShoppingCart;



      
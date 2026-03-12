// import React from 'react';
// import '../styles/Cart.css';

// const Cart = ({ cartItems, onAddToCart, onRemoveFromCart }) => {
//   // Group items by ID and count quantity
//   const groupedItems = cartItems.reduce((acc, item) => {
//     const existing = acc.find(i => i.id === item.id);
//     if (existing) {
//       existing.quantity += 1;
//     } else {
//       acc.push({ ...item, quantity: 1 });
//     }
//     return acc;
//   }, []);

//   const total = groupedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   return (
//     <section className="cart">
//       <h2>🛒 Cart</h2>

//       {groupedItems.length === 0 ? (
//         <p>No items in cart.</p>
//       ) : (
//         <>
//           <ul className="cart-list">
//             {groupedItems.map((item) => (
//               <li key={item.id} className="cart-item">
//                 <img
//                   src={item.image || `https://via.placeholder.com/80?text=${item.name}`}
//                   alt={item.name}
//                   className="cart-item-image"
//                 />
//                 <div className="cart-item-info">
//                   <h4>{item.name}</h4>
//                   <p>₹ {item.price}</p>
//                   <div className="quantity-controls">
//                     <button onClick={() => onRemoveFromCart(item.id)}>-</button>
//                     <span>{item.quantity}</span>
//                     <button onClick={() => onAddToCart(item.id)}>+</button>
//                   </div>
//                 </div>
//               </li>
//             ))}
//           </ul>

//           <div className="cart-total">
//             <h3>Total: ₹ {total.toFixed(2)}</h3>
//           </div>
//         </>
//       )}
//     </section>
//   );
// };

// export default Cart;

import React, { useEffect } from 'react';
import Nav from '../components/Nav';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
export default function CartPage({ Cart, setCart }) {
  
  const totalPrice = Cart.reduce(
    (acc, item) => parseFloat(acc) + parseFloat(item.price) * item.quantity,
    0
  );
  const handleDelete = (product) => {
    setCart(Cart.filter((items) => items !== product));
  };
  useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(Cart));
}, [Cart]);

  return (
    <div className="min-h-screen bg-amber-950">
      <Nav />
      <div className="max-w-7xl mx-auto px-4 py-10  ">
        {Cart && Cart.length > 0 ? (
          <div dir="rtl" className="space-y-10">
            <h1 className="text-amber-100 text-center text-3xl mb-5">🛒 محتويات السلة</h1>

            {Cart.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col p-5 lg:flex-row items-center border-2 border-amber-100 rounded-3xl  gap-5 "
              >
                <div className="flex flex-col lg:flex-row items-center  lg:items-center lg:w-1/2 space-y-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-52 w-52 rounded-2xl transition duration-500 object-cover "
                  />
                  <h3 className=" text-2xl lg:text-4xl font-bold text-amber-100 text-center mx-5 ">
                    {product.name}
                  </h3>
                </div>

                <div className="flex flex-col items-center lg:items-end lg:w-1/2 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                   <div className='flex-row flex gap-5'>
                     <button
                      className="bg-red-600 text-white px-4 py-2 text-lg rounded-xl"
                      onClick={() => handleDelete(product)}
                    >
                      حذف
                    </button>
                 <input
                className="p-2 bg-amber-100 text-amber-900 text-xl rounded-xl text-center w-20"
                      type="number"
                      min="1"
                      max="30"
                      value={product.quantity}
                      placeholder="الكمية"
                      onChange={(e) => {
                        const value = e.target.value;
                        setCart(
                          Cart.map((item) =>
                           item.id === product.id ? { ...item, quantity: value } : item
                          )
                        );
                      }}
                      onBlur={(e) => {
                        let value = parseInt(e.target.value);
                        if (isNaN(value) || value < 1) {
                          toast.warning('الكمية لا يمكن أن تقل عن 1');
                          setCart(
                            Cart.map((item) =>
                              item.id === product.id ? { ...item, quantity: 1 } : item
                            )
                          );
                        } else if (value > 30) {
                          toast.warning('الكمية لا يمكن أن تزيد عن 30');
                          setCart(
                            Cart.map((item) =>
                           item.id === product.id ? { ...item, quantity: 30 } : item
                            )
                                              );
                        }
                                    }}
                                      />
                   </div>
                    <p className="text-2xl text-white">{product.price} </p>
                  </div>

                  <p className="text-xl text-white font-semibold">
                    إجمالي المنتج : {parseFloat(product.price) * product.quantity} جنيه
                  </p>
                </div>
              </motion.div>
            ))}

            <h1 className="text-3xl max-sm:text-2xl p-5 text-center text-amber-100">
              الاجمالي الكلي: <span>{totalPrice}</span> EGP
            </h1>
            <div className='flex justify-center'>
   <button
  disabled={totalPrice === 0}
  onClick={() => {
    if (totalPrice > 0) {
      toast.info(`سيتم تحويلك للدفع بقيمة ${totalPrice} جنيه`);
      window.location.href = "https://buy.stripe.com/test_28E9AM81K0e42Fw0U87bW01";
      setCart([]); // تفريغ السلة بعد التحويل
      localStorage.removeItem('cart'); // لو مخزنها في localStorage
    }
  }}
  className={`font-bold m-0 text-2xl px-6 py-2 rounded-xl transition ${
    totalPrice === 0
      ? 'bg-gray-400 text-gray-700 cursor-not-allowed'
      : 'bg-amber-100 text-amber-900 hover:bg-amber-900 hover:text-amber-100'
  }`}
>
  شراء الآن
</button>
            </div>
          </div>
          
        ) : (
          <div className="flex flex-col justify-center items-center w-full">
            <img src="/assets/cart.png" className="w-96 h-96" />
            <h1 className="text-amber-100 text-3xl" style={{ wordSpacing: '10px' }}>
              عذرا السلة فارغة
            </h1>
          </div>
        )}
      </div>
    </div>
  );
}


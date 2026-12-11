import { useAppSelector } from "../hooks/reduxHooks";

function OrderConfirmation() {
  const order = useAppSelector((state) => state.order.order);
  const lastIndex = order[order.length - 1];

  if (!lastIndex) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <p className="text-gray-500 text-lg font-medium">No recent order found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

        {/* Success Banner */}
        <div className="bg-emerald-50 px-6 py-10 text-center border-b border-emerald-100">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-emerald-100 mb-5">
            <svg
              className="h-10 w-10 text-emerald-600"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900">
            Order Confirmed!
          </h2> 
              
           <p className="text-gray-600 mt-2">
            Thank you for your purchase. Your order has been received.
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-8">

          {/* Order Details */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-5">
              Order Details
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <span className="text-gray-500">Order ID</span>
                <span className="font-semibold text-gray-900">
                  #{lastIndex.orderId}
                </span>
              </div>

              <div className="flex justify-between items-center border-b pb-3">
                <span className="text-gray-500">Customer Name</span>
                <span className="font-semibold text-gray-900">
                  {lastIndex.customer.fullName}
                </span>
              </div>

            {/* Contact & Shipping Details */}
<div className="space-y-3 border-b border-gray-100 pb-4">
  <div className="flex justify-between items-center py-1">
    <span className="text-sm text-gray-500">Email Address</span>
    <span className="text-sm font-medium text-gray-900">
      {lastIndex.customer.email}
    </span>
  </div>

  <div className="flex justify-between items-center py-1">
    <span className="text-sm text-gray-500">Phone Number</span>
    <span className="text-sm font-medium text-gray-900">
      {lastIndex.customer.phone}
    </span>
  </div>

  <div className="pt-2">
    <span className="text-sm text-gray-500 block mb-1.5">Shipping Address</span>
    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100 text-sm text-gray-800 space-y-0.5">
      <p className="font-medium text-gray-900">{lastIndex.customer.address}</p>
      <p className="text-gray-600">
        {lastIndex.customer.city}, {lastIndex.customer.country}
      </p>
    </div>
  </div>
</div>
            </div>
          </div>

          {/* Purchased Products */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-5">
              Purchased Products
            </h3>

            <div className="space-y-3">
              {lastIndex.items.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between bg-gray-50 border border-gray-100 rounded-xl p-4"
                >
                  <div className="space-y-1">
                    <p className="font-semibold text-gray-900">
                      {item.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      Product ID: {item.id}
                    </p>
                    <p className="text-sm text-gray-500 break-all">
                       <img
                          src={item.thumbnail.replace(
                            'https://cdn.dummyjson.com',
                            '/images'
                          )}
                          alt={item.title}
                          className="w-20 h-20 object-contain rounded-xl bg-white p-2"
                        />
                    </p>
                  </div>

                  <div className="text-sm text-gray-600">
                    Quantity: {item.quantity}
                  </div>

                  <div className="font-bold text-gray-900">
                    ${item.price}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="bg-emerald-50 rounded-2xl p-5 flex justify-between items-center border border-emerald-100">
            <span className="text-lg font-bold text-gray-900">
              Total Amount
            </span>

            <span className="text-2xl font-extrabold text-emerald-600">
              ${Number(lastIndex.total).toFixed(2)}
            </span>
          </div>

          <p className="text-center text-sm text-gray-500">
            We appreciate your trust in us!
          </p>

        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;

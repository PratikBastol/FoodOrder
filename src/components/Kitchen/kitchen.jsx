import { useState, useEffect } from "react";
import { MdPendingActions, MdRoomService } from "react-icons/md";
import { FaClock, FaCheckCircle } from "react-icons/fa";

export default function Kitchen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch orders from json-server
  useEffect(() => {
    fetch("http://localhost:3001/orders")
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
        setLoading(false);
      });
  }, []);

  // Update order status
  const updateStatus = (id, newStatus) => {
    fetch(`http://localhost:3001/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    }).then(() => {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === id ? { ...order, status: newStatus } : order
        )
      );
    });
  };

  // Filter orders by status
  const pending = orders.filter((o) => o.status === "Pending");
  const preparing = orders.filter((o) => o.status === "Preparing");
  const ready = orders.filter((o) => o.status === "Ready");

  const statusColor = {
    Pending: "bg-yellow-100 text-yellow-700 border-yellow-300",
    Preparing: "bg-orange-100 text-orange-700 border-orange-300",
    Ready: "bg-green-100 text-green-700 border-green-300",
  };

  const OrderCard = ({ order }) => (
    <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col gap-3 border border-gray-100">
      
      {/* Order Header */}
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-gray-800">Order #{order.id}</h3>
        <span className={`text-xs px-3 py-1 rounded-full border font-semibold ${statusColor[order.status]}`}>
          {order.status}
        </span>
      </div>

      {/* Customer */}
      <p className="text-sm text-gray-500">
        Customer: <span className="font-medium text-gray-700">{order.customerName}</span>
      </p>

      {/* Items */}
      <ul className="text-sm text-gray-600 flex flex-col gap-1">
        {order.items?.map((item, index) => (
          <li key={index} className="flex justify-between">
            <span>{item.name}</span>
            <span className="text-gray-400">x{item.quantity}</span>
          </li>
        ))}
      </ul>

      {/* Action Button */}
      <div className="mt-2">
        {order.status === "Pending" && (
          <button
            onClick={() => updateStatus(order.id, "Preparing")}
            className="w-full bg-orange-500 text-white py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 transition-all"
          >
            Start Preparing
          </button>
        )}
        {order.status === "Preparing" && (
          <button
            onClick={() => updateStatus(order.id, "Ready")}
            className="w-full bg-green-500 text-white py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition-all"
          >
            Mark as Ready
          </button>
        )}
        {order.status === "Ready" && (
          <p className="text-center text-green-500 font-semibold text-sm">
            ✅ Ready to Serve
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Header */}
      <div className="bg-[#1a1f2e] text-white px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <MdRoomService className="text-orange-500 text-3xl" />
          <div>
            <h1 className="text-xl font-bold">Kitchen Dashboard</h1>
            <p className="text-xs text-gray-400">Manage incoming orders</p>
          </div>
        </div>
        <div className="flex gap-4 text-sm">
          <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full">
            {pending.length} Pending
          </span>
          <span className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full">
            {preparing.length} Preparing
          </span>
          <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full">
            {ready.length} Ready
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {loading ? (
          <p className="text-center text-gray-400 mt-20">Loading orders...</p>
        ) : orders.length === 0 ? (
          <p className="text-center text-gray-400 mt-20">No orders yet</p>
        ) : (
          <div className="grid grid-cols-3 gap-8">
            
            {/* Pending Column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MdPendingActions className="text-yellow-500 text-xl" />
                <h2 className="font-bold text-gray-700">Pending ({pending.length})</h2>
              </div>
              <div className="flex flex-col gap-4">
                {pending.length === 0 ? (
                  <p className="text-gray-400 text-sm">No pending orders</p>
                ) : (
                  pending.map((order) => <OrderCard key={order.id} order={order} />)
                )}
              </div>
            </div>

            {/* Preparing Column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FaClock className="text-orange-500 text-xl" />
                <h2 className="font-bold text-gray-700">Preparing ({preparing.length})</h2>
              </div>
              <div className="flex flex-col gap-4">
                {preparing.length === 0 ? (
                  <p className="text-gray-400 text-sm">No orders being prepared</p>
                ) : (
                  preparing.map((order) => <OrderCard key={order.id} order={order} />)
                )}
              </div>
            </div>

            {/* Ready Column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FaCheckCircle className="text-green-500 text-xl" />
                <h2 className="font-bold text-gray-700">Ready ({ready.length})</h2>
              </div>
              <div className="flex flex-col gap-4">
                {ready.length === 0 ? (
                  <p className="text-gray-400 text-sm">No orders ready yet</p>
                ) : (
                  ready.map((order) => <OrderCard key={order.id} order={order} />)
                )}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

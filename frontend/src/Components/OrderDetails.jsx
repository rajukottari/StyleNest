import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const Orders = () => {
  const { currency, backendUrl, token } = useContext(ShopContext);

  const {
    data: orderData = [],
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ["userOrders", token],
    queryFn: async () => {
      if (!token) return [];
      const response = await axios.post(
        `${backendUrl}/api/order/userorders`,
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        const orders = response.data.orders
          .flatMap((order) =>
            order.items.map((item) => ({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: order.date,
            }))
          )
          .reverse();
        return orders;
      } else {
        toast.error(response.data.message);
        return [];
      }
    },
    enabled: !!token,
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) {
    return (
      <div className="my-10 flex flex-col items-center gap-4 text-white">
        <div className="w-10 h-10 border-4 border-t-cyan-400 border-gray-700 rounded-full animate-spin"></div>
        <p className="text-center text-cyan-400 text-lg font-semibold">
          Loading your orders...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-center text-red-500 text-lg font-semibold">
        Failed to load orders. Please try again.
      </p>
    );
  }

  const getStatusIcon = (status) => {
    if (!status) return null;
    const statusKey = status.trim().toLowerCase();
    console.log("Status key:", statusKey); // For debugging

    let imgSrc = "";
    let altText = "";

    switch (statusKey) {
      case "packing":
        imgSrc = "/status-icons/packing.png";
        altText = "Packing";
        break;
      case "delivery in progress":
        imgSrc = "/status-icons/delivery.png";
        altText = "Delivery in progress";
        break;
      case "delivered":
        imgSrc = "/status-icons/delivered.jpg";
        altText = "Delivered";
        break;
      default:
        return null;
    }

    return (
      <img
        src={imgSrc}
        alt={altText}
        className="w-12 h-11 drop-shadow-md object-contain"
      />
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-8 py-10 text-white">
      <h2 className="text-5xl font-black text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 tracking-tight select-none mb-14">
        Your Orders
      </h2>

      {orderData.length === 0 ? (
        <p className="text-center text-cyan-300 text-xl mt-12">
          You haven't placed any orders yet.
          <br />
          <span
            className="text-blue-400 font-bold hover:underline cursor-pointer"
            onClick={() => (window.location.href = "/")}
          >
            Start shopping like a champ!
          </span>
        </p>
      ) : (
        orderData.map((item, index) => {
          const statusKey = item.status.trim().toLowerCase();

          const statusColorClass =
            statusKey === "delivered"
              ? "text-green-400"
              : statusKey === "delivery in progress"
              ? "text-yellow-400"
              : statusKey === "packing"
              ? "text-cyan-400"
              : "text-gray-400";

          return (
            <div
              key={index}
              className="group relative bg-gray-900 border border-gray-700 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 mb-8 flex flex-col md:flex-row gap-6"
            >
              {/* Image */}
              <img
                src={item.image[0]}
                alt={item.name}
                className="w-28 h-28 rounded-xl object-cover border border-gray-700 shadow-md"
              />

              {/* Details */}
              <div className="flex-1">
                <p className="text-2xl font-bold text-cyan-300">{item.name}</p>
                <div className="flex flex-wrap gap-5 mt-2 text-cyan-400 font-medium">
                  <p>
                    Price: <span className="font-extrabold">{currency}{item.price}</span>
                  </p>
                  <p>
                    Quantity: <span className="font-extrabold">{item.quantity}</span>
                  </p>
                  <p>
                    Size: <span className="font-extrabold">{item.size}</span>
                  </p>
                </div>
                <p className="text-sm text-gray-400 mt-1">
                  Ordered on:{" "}
                  <span className="text-gray-300 font-medium">
                    {new Date(item.date).toLocaleString()}
                  </span>
                </p>
                <p className="text-sm text-gray-400">
                  Payment method:{" "}
                  <span className="text-gray-300 font-medium">{item.paymentMethod}</span>
                </p>
              </div>

              {/* Status & Track */}
              <div className="flex flex-col items-start md:items-end gap-3 md:w-52">
                <div className="flex items-center gap-3">
                  {getStatusIcon(item.status)}
                  <span className={`text-md font-bold ${statusColorClass}`}>
                    {item.status}
                  </span>
                </div>
                <button
                  onClick={refetch}
                  disabled={isRefetching}
                  className={`w-full py-2 px-4 rounded-xl text-white font-bold tracking-wide transition-all duration-300 shadow-sm ${
                    isRefetching
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-700 hover:to-blue-800"
                  }`}
                >
                  {isRefetching ? (
                    <span className="flex items-center gap-2 justify-center">
                      <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                      Refreshing...
                    </span>
                  ) : (
                    "Track Order"
                  )}
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Orders;

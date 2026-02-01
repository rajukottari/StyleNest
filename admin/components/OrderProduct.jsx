import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { backend_url } from "../src/App";

const OrderProduct = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const currency = "₨";

  const fetchAllOrders = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await axios.post(
        `${backend_url}/api/order/list`,
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        setOrders(response.data.orders.reverse());
      } else {
        toast.error(response.data.message || "Failed to fetch orders");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const statusHandler = async (event, orderId) => {
    const newStatus = event.target.value;
    try {
      const response = await axios.post(
        `${backend_url}/api/order/status`,
        { orderId, status: newStatus },
        { headers: { token } }
      );
      if (response.data.success) {
        toast.success("Order status updated");
        await fetchAllOrders();
      } else {
        toast.error(response.data.message || "Failed to update status");
      }
    } catch (error) {
      toast.error(error.message || "Failed to update status");
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div
      className="order-add"
      style={{
        padding: "1.5rem",
        maxWidth: "900px",
        margin: "1rem auto",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#0a0f14",
        color: "#a0d8f7",
        borderRadius: "12px",
        boxShadow: "0 0 20px #0af",
      }}
    >
      <h3
        style={{
          textAlign: "center",
          marginBottom: "1.5rem",
          fontWeight: "900",
          fontSize: "2rem",
          color: "#00c8ff",
          letterSpacing: "2px",
          textShadow: "0 0 8px #00c8ff",
          textTransform: "uppercase",
        }}
      >
        Order Page
      </h3>

      <div className="order-list">
        {loading ? (
          <p
            style={{
              textAlign: "center",
              fontSize: "1.2rem",
              color: "#4bb8f7",
            }}
          >
            Loading orders...
          </p>
        ) : orders.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              fontSize: "1.2rem",
              color: "#4bb8f7",
            }}
          >
            No orders found.
          </p>
        ) : (
          orders.map((order) => (
            <div
              key={order._id}
              className="order-item"
              style={{
                border: "2px solid #00bfff",
                padding: "1rem 1.5rem",
                marginBottom: "1.25rem",
                borderRadius: "10px",
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
                alignItems: "center",
                backgroundColor: "#12232e",
                boxShadow: "0 0 12px #00bfff88",
                transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#33c3ff";
                e.currentTarget.style.boxShadow =
                  "0 0 25px #33c3ffcc, 0 0 40px #33c3ff99";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#00bfff";
                e.currentTarget.style.boxShadow = "0 0 12px #00bfff88";
              }}
            >
              {/* Items and Address */}
              <div style={{ flex: "2 1 300px" }}>
                <p
                  style={{
                    fontWeight: "700",
                    fontSize: "1rem",
                    color: "#76d1ff",
                    letterSpacing: "0.5px",
                  }}
                >
                  {order.items.map((item, index) => (
                    <span key={item._id || item.name}>
                      {item.name} x {item.quantity}
                      {index !== order.items.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </p>

                <p
                  style={{
                    fontWeight: "700",
                    marginTop: "0.5rem",
                    color: "#b3e6ff",
                    textShadow: "0 0 4px #00d6ff",
                  }}
                >
                  {order.address?.firstName} {order.address?.lastName}
                </p>

                <div
                  style={{
                    color: "#99cce7",
                    fontSize: "0.9rem",
                    marginTop: "0.25rem",
                    lineHeight: "1.3",
                  }}
                >
                  <p>{order.address?.street},</p>
                  <p>
                    {order.address?.city}, {order.address?.state},{" "}
                    {order.address?.country}, {order.address?.zipcode}
                  </p>
                  <p>{order.address?.phone}</p>
                </div>
              </div>

              {/* Payment Info */}
              <div
                style={{
                  flex: "1 1 150px",
                  fontSize: "0.95rem",
                  color: "#82caff",
                  lineHeight: "1.4",
                }}
              >
                <p>
                  <strong style={{ color: "#33d9ff" }}>Items:</strong>{" "}
                  {order.items.length}
                </p>
                <p>
                  <strong style={{ color: "#33d9ff" }}>Payment method:</strong>{" "}
                  {order.paymentMethod}
                </p>
                <p>
                  <strong style={{ color: "#33d9ff" }}>Payment:</strong>{" "}
                  {order.payment ? "Done" : "Pending"}
                </p>
                <p>
                  <strong style={{ color: "#33d9ff" }}>Date:</strong>{" "}
                  {formatDate(order.date)}
                </p>
              </div>

              {/* Amount */}
              <div
                style={{
                  flex: "1 1 100px",
                  fontWeight: "900",
                  fontSize: "1.2rem",
                  color: "#00c8ff",
                  minWidth: "90px",
                  textAlign: "right",
                  textShadow: "0 0 8px #00c8ff",
                  userSelect: "none",
                }}
              >
                {currency}
                {order.amount}
              </div>

              {/* Status Dropdown */}
              <div
                style={{
                  flex: "1 1 150px",
                  textAlign: "right",
                }}
              >
                <select
                  onChange={(e) => statusHandler(e, order._id)}
                  value={order.status}
                  style={{
                    width: "160px",
                    height: "34px",
                    padding: "0 0.75rem",
                    borderRadius: "8px",
                    border: "2px solid #00bfff",
                    backgroundColor: "#12232e",
                    color: "#00c8ff",
                    fontWeight: "900",
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    boxShadow: "0 0 8px #00bfff88",
                    outline: "none",
                    appearance: "none",
                    WebkitAppearance: "none",
                    MozAppearance: "none",
                    paddingRight: "1.5rem",
                    transition: "all 0.3s ease",
                  }}
                  onFocus={(e) => {
                    e.target.style.backgroundColor = "#004f6a";
                    e.target.style.boxShadow = "0 0 20px #00c8ffcc";
                    e.target.style.borderColor = "#33c3ff";
                  }}
                  onBlur={(e) => {
                    e.target.style.backgroundColor = "#12232e";
                    e.target.style.boxShadow = "0 0 8px #00bfff88";
                    e.target.style.borderColor = "#00bfff";
                  }}
                >
                  <option value="Packing">Packing</option>
<option value="Delivery in progress">Delivery in progress</option>
<option value="Delivered">Delivered</option>

                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OrderProduct;

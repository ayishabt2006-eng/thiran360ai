import { Link } from "react-router-dom";
import { useState } from "react";

function Order() {
  const [orderId] = useState(Math.floor(Math.random() * 100000));
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order confirmed successfully! 🎉");
    // Add your order submission logic here
  };

  return (
    <div className="order-page">
      <div className="order-container">
        {/* Header Section */}
        <div className="order-header">
          <div className="header-icon">🍽️</div>
          <h1 className="order-title">Sri Bannari Amman Mess</h1>
          <div className="order-badge">
            <span className="badge">⭐ Premium Quality</span>
          </div>
        </div>

        {/* Order Form */}
        <form onSubmit={handleSubmit} className="order-form">
          <div className="form-group">
            <label className="form-label">
              <span className="label-icon">👤</span> Your Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <span className="label-icon">📱</span> Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <span className="label-icon">📍</span> Delivery Address
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your complete delivery address"
              className="form-textarea"
              rows="3"
              required
            />
          </div>

          <button type="submit" className="confirm-btn">
            <span className="btn-icon">✅</span> Confirm Order
          </button>
        </form>

        <hr className="divider" />

        {/* Order Details */}
        <div className="order-details">
          <div className="detail-card order-id-card">
            <span className="detail-label">Order ID</span>
            <span className="detail-value order-id">#{orderId}</span>
          </div>

          <div className="detail-card">
            <div className="detail-header">
              <span className="detail-icon">📍</span>
              <h3 className="detail-title">Delivery Address</h3>
            </div>
            <p className="detail-text">
              Sri Bannari Amman Mess,
              <br />
              Near Bus Stand,
              <br />
              Gopichettipalayam,
              <br />
              Tamil Nadu - 638476
            </p>
          </div>

          <div className="detail-card">
            <div className="detail-header">
              <span className="detail-icon">📞</span>
              <h3 className="detail-title">Contact</h3>
            </div>
            <p className="detail-text contact-number">9999900000</p>
          </div>

          <div className="detail-card status-card">
            <div className="detail-header">
              <span className="detail-icon">🚚</span>
              <h3 className="detail-title">Delivery Status</h3>
            </div>
            <div className="status-container">
              <div className="status-progress">
                <div className="progress-bar">
                  <div className="progress-fill"></div>
                </div>
                <p className="status-text preparing">
                  <span className="status-dot"></span>
                  Preparing Your Food...
                </p>
              </div>
            </div>
          </div>

          <div className="detail-card">
            <div className="detail-header">
              <span className="detail-icon">⏰</span>
              <h3 className="detail-title">Estimated Delivery Time</h3>
            </div>
            <p className="detail-text time-text">30 - 45 Minutes</p>
          </div>

          <div className="detail-card payment-card">
            <div className="detail-header">
              <span className="detail-icon">💳</span>
              <h3 className="detail-title">Payment Status</h3>
            </div>
            <p className="detail-text payment-status">
              <span className="payment-badge">Cash On Delivery Available</span>
            </p>
          </div>

          <div className="detail-card offer-card">
            <div className="detail-header">
              <span className="detail-icon">🎁</span>
              <h3 className="detail-title">Today's Offer</h3>
            </div>
            <p className="detail-text offer-text">
              <span className="offer-highlight">FREE Cool Drink</span>
              <span className="offer-condition">on orders above ₹500</span>
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="order-footer">
          <Link to="/" className="home-link">
            <button className="home-btn">
              <span className="btn-icon">🏠</span> Back To Home
            </button>
          </Link>
          <p className="thank-you-text">
            <span className="heart-icon">❤️</span> Thank You For Ordering With Us!
          </p>
        </div>
      </div>

      {/* CSS Styles */}
      <style>{`
        /* Global Styles */
        .order-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #fff5f0 0%, #ffe8e0 100%);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }

        .order-container {
          background: #ffffff;
          padding: 45px;
          border-radius: 28px;
          box-shadow: 0 20px 60px rgba(255, 107, 0, 0.15),
                      0 8px 20px rgba(0, 0, 0, 0.05);
          width: 750px;
          max-width: 100%;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 107, 0, 0.08);
        }

        /* Header */
        .order-header {
          text-align: center;
          margin-bottom: 35px;
          padding-bottom: 25px;
          border-bottom: 2px dashed #f0e6e0;
        }

        .header-icon {
          font-size: 48px;
          display: block;
          margin-bottom: 8px;
        }

        .order-title {
          color: #e65c00;
          font-size: 32px;
          font-weight: 700;
          margin: 5px 0 10px 0;
          letter-spacing: -0.5px;
          background: linear-gradient(135deg, #e65c00, #ff8c42);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .order-badge {
          margin-top: 8px;
        }

        .badge {
          background: #fff0e6;
          color: #e65c00;
          padding: 4px 16px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 600;
          display: inline-block;
        }

        /* Form */
        .order-form {
          margin-bottom: 30px;
        }

        .form-group {
          margin-bottom: 18px;
        }

        .form-label {
          display: block;
          font-weight: 600;
          color: #2d1f1a;
          margin-bottom: 6px;
          font-size: 14px;
        }

        .label-icon {
          margin-right: 6px;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #e8ddd8;
          border-radius: 12px;
          font-size: 15px;
          transition: all 0.3s ease;
          background: #faf8f7;
          color: #2d1f1a;
          font-family: inherit;
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          border-color: #ff8c42;
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(255, 107, 0, 0.08);
        }

        .form-textarea {
          resize: vertical;
          min-height: 70px;
        }

        .confirm-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #ff6b00, #e65c00);
          color: white;
          border: none;
          border-radius: 14px;
          font-size: 18px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 6px 20px rgba(255, 107, 0, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .confirm-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(255, 107, 0, 0.4);
        }

        .confirm-btn:active {
          transform: translateY(0);
        }

        .btn-icon {
          font-size: 20px;
        }

        .divider {
          border: none;
          border-top: 2px dashed #f0e6e0;
          margin: 30px 0;
        }

        /* Order Details */
        .order-details {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .detail-card {
          background: #faf8f7;
          padding: 18px 22px;
          border-radius: 16px;
          border: 1px solid #f0e6e0;
          transition: all 0.2s ease;
        }

        .detail-card:hover {
          border-color: #ffdcc8;
          background: #fcf9f8;
        }

        .order-id-card {
          background: linear-gradient(135deg, #fff5f0, #ffe8e0);
          border: 2px solid #ffdcc8;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 22px;
        }

        .detail-label {
          font-weight: 600;
          color: #5a4038;
          font-size: 14px;
        }

        .detail-value {
          font-size: 20px;
          font-weight: 700;
          color: #2d1f1a;
        }

        .order-id {
          color: #e65c00;
          font-family: 'Courier New', monospace;
          letter-spacing: 1px;
        }

        .detail-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
        }

        .detail-icon {
          font-size: 20px;
        }

        .detail-title {
          margin: 0;
          font-size: 16px;
          font-weight: 600;
          color: #2d1f1a;
        }

        .detail-text {
          margin: 0;
          color: #5a4038;
          font-size: 15px;
          line-height: 1.6;
        }

        .contact-number {
          font-size: 20px;
          font-weight: 600;
          color: #2d1f1a;
          letter-spacing: 0.5px;
        }

        /* Status */
        .status-card {
          background: linear-gradient(135deg, #f0faf4, #e8f5ee);
          border-color: #b8e0d0;
        }

        .status-container {
          margin-top: 4px;
        }

        .status-progress {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .progress-bar {
          width: 100%;
          height: 6px;
          background: #d4e8de;
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-fill {
          width: 45%;
          height: 100%;
          background: linear-gradient(90deg, #ff8c42, #ff6b00);
          border-radius: 10px;
          animation: progressAnimation 2s ease-in-out infinite;
        }

        @keyframes progressAnimation {
          0% { width: 35%; }
          50% { width: 55%; }
          100% { width: 35%; }
        }

        .status-text {
          margin: 0;
          font-weight: 600;
          font-size: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: #1a7a4a;
        }

        .status-dot {
          display: inline-block;
          width: 10px;
          height: 10px;
          background: #ff6b00;
          border-radius: 50%;
          animation: pulse 1.5s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }

        .time-text {
          font-size: 20px;
          font-weight: 700;
          color: #e65c00;
        }

        /* Payment */
        .payment-card {
          background: linear-gradient(135deg, #f0f7ff, #e8f0fe);
          border-color: #c8d8f0;
        }

        .payment-badge {
          background: #1a7a4a;
          color: white;
          padding: 4px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          display: inline-block;
        }

        /* Offer */
        .offer-card {
          background: linear-gradient(135deg, #fff8e6, #fff3d6);
          border-color: #f0dcc0;
        }

        .offer-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .offer-highlight {
          font-size: 18px;
          font-weight: 700;
          color: #e65c00;
        }

        .offer-condition {
          font-size: 14px;
          color: #7a6058;
        }

        /* Footer */
        .order-footer {
          margin-top: 30px;
          text-align: center;
          padding-top: 25px;
          border-top: 2px dashed #f0e6e0;
        }

        .home-link {
          display: inline-block;
          text-decoration: none;
        }

        .home-btn {
          padding: 14px 40px;
          border: none;
          border-radius: 30px;
          background: linear-gradient(135deg, #ff6b00, #e65c00);
          color: white;
          cursor: pointer;
          font-size: 16px;
          font-weight: 700;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(255, 107, 0, 0.3);
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .home-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(255, 107, 0, 0.4);
        }

        .home-btn:active {
          transform: translateY(0);
        }

        .thank-you-text {
          margin-top: 18px;
          color: #7a6058;
          font-size: 16px;
          font-weight: 500;
        }

        .heart-icon {
          color: #ff4757;
          display: inline-block;
          animation: heartBeat 1.5s ease-in-out infinite;
        }

        @keyframes heartBeat {
          0%, 100% { transform: scale(1); }
          14% { transform: scale(1.15); }
          28% { transform: scale(1); }
          42% { transform: scale(1.15); }
          70% { transform: scale(1); }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .order-container {
            padding: 25px;
          }

          .order-title {
            font-size: 26px;
          }

          .order-id-card {
            flex-direction: column;
            gap: 6px;
            text-align: center;
          }

          .detail-card {
            padding: 14px 16px;
          }

          .home-btn {
            padding: 12px 30px;
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .order-page {
            padding: 15px;
          }

          .order-container {
            padding: 20px;
            border-radius: 20px;
          }

          .order-title {
            font-size: 22px;
          }

          .header-icon {
            font-size: 36px;
          }

          .confirm-btn {
            font-size: 16px;
            padding: 12px;
          }
        }
      `}</style>
    </div>
  );
}

export default Order;
import React from "react";

const Order = (props) => {
  return (
    <div className="card py-2  mb-3 shadow bg-white">
      <div className=" row g-0 align-items-center justify-content-around">
        <div className="col-md-7 p-3">
          <h5 className="mb-3">{props.productName}</h5>

          <p className="mb-1">
            <strong>Quantity:</strong> {props.quantity}
          </p>

          <p className="mb-0">
            <strong>Price:</strong> ₹{props.price}
          </p>
          <p className="mb-0">
            <strong>Rating:</strong> {props.rating}
          </p>
          {props.isPaymentCompleted === false ? (
            <div className="d-flex align-items-center justify-content-start gap-3 ">
              <button
                onClick={() => {
                  props.onBuyItem(
                    props.orderId,
                    props.userId,
                    props.productId,
                    props.quantity,
                  );
                }}
                className="btn btn-sm btn-success"
              >
                {" "}
                <i className="fa fa-bolt me-2"></i>Buy Now
              </button>
              <button
                className="btn btn-sm btn-dander"
                onClick={() => {
                  props.onDeleteItem(props.orderId);
                }}
              >
                <i className="fa-solid fa-trash"></i>
              </button>
            </div>
          ) : (
            ""
          )}
        </div>
        <div className="col-md-4 ">
          <img
            className="img-fluid rounded"
            style={{
              marginRight: "5px",
              width: "300px",
              height: "150px",
              border: "2px solid #eae3e3",
              borderRadius: "20px",
              objectFit: "cover",
            }}
            src={props.image}
            alt={props.productName}
          />
        </div>
      </div>
    </div>
  );
};

export default React.memo(Order);

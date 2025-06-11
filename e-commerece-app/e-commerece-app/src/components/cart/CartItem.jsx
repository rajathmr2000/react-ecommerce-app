const CartItem = ({ item, onRemove }) => {
  return (
    <div className="flex mb-4 border-b pb-4">
      <div className="w-24 h-24 bg-gray-300 rounded mr-4"></div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{item?.product?.title}</h3>
        { item?.product?.size ? <p className="text-sm text-gray-600">Size: {item?.product?.size}</p> : null}
        <p className="text-sm text-gray-600">Quantity: {parseInt(item?.quantity)}</p>
        <p className="text-lg font-bold mt-2">${item?.product?.price}</p>
        <div className="text-right">
          <button onClick={() => onRemove(item.id)} className="text-sm underline text-gray-700">
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
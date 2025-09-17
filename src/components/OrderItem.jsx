import PropTypes from 'prop-types';
import './OrderItem.css';


const OrderItem = ({ id, customer, date, status, items }) => (
  <div>
    <h3>Pedido #{id}</h3>
    <p>Cliente: {customer}</p>
    <p>Fecha: {date.toLocaleDateString()}</p>
    <p>Estado: {status}</p>
    <ul>
      {items.map((item, idx) => (
        <li key={idx}>
          {item.name} - Cantidad: {item.quantity} - Precio: ${item.price}
        </li>
      ))}
    </ul>
  </div>
);

OrderItem.propTypes = {
  id: PropTypes.number.isRequired,
  customer: (props, propName, componentName) => {
    if (typeof props[propName] !== 'string' || props[propName].length < 3) {
      return new Error(`${propName} debe ser un string con al menos 3 caracteres en ${componentName}`);
    }
  },
  date: PropTypes.instanceOf(Date),
  status: PropTypes.oneOf(['pending', 'shipped', 'delivered']),
  items: PropTypes.arrayOf(PropTypes.shape({
    productId: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    quantity: (props, propName, componentName) => {
      if (typeof props[propName] !== 'number' || props[propName] <= 0) {
        return new Error(`${propName} debe ser un número mayor a 0 en ${componentName}`);
      }
    },
    price: PropTypes.number.isRequired,
  })).isRequired
};

OrderItem.defaultProps = {
  status: 'pending',
  date: new Date(),
};

export default OrderItem;

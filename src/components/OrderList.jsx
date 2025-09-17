import PropTypes from 'prop-types';
import OrderItem from './OrderItem';
import './OrderList.css';


const OrderList = ({ orders }) => (
  <div>
    {orders.map(order => (
      <OrderItem key={order.id} {...order} />
    ))}
  </div>
);

OrderList.propTypes = {
  orders: PropTypes.array.isRequired,
};

export default OrderList;

import PropTypes from 'prop-types';
import './OrderStats.css';

const OrderStats = ({ total, pending, shipped, delivered }) => (
  <div>
    <h4>Estadísticas:</h4>
    <p>Total: {total}</p>
    <p>Pending: {pending}</p>
    <p>Shipped: {shipped}</p>
    <p>Delivered: {delivered}</p>
  </div>
);

OrderStats.propTypes = {
  total: PropTypes.number.isRequired,
  pending: PropTypes.number.isRequired,
  shipped: PropTypes.number.isRequired,
  delivered: PropTypes.number.isRequired,
};

export default OrderStats;

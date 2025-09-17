import PropTypes from 'prop-types';
import './OrderFilter.css';

const OrderFilter = ({ filter, onChange }) => (
  <div>
    <label>Filtrar por estado:</label>
    <select value={filter || ''} onChange={(e) => onChange(e.target.value || null)}>
      <option value="">Todos</option>
      <option value="pending">Pending</option>
      <option value="shipped">Shipped</option>
      <option value="delivered">Delivered</option>
    </select>
  </div>
);

OrderFilter.propTypes = {
  filter: PropTypes.oneOf(['pending', 'shipped', 'delivered', null]),
  onChange: PropTypes.func.isRequired,
};

export default OrderFilter;

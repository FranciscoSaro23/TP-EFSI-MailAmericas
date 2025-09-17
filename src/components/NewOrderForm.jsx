import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './NewOrderForm.css';

const NewOrderForm = ({ onAddOrder }) => {
  const [customer, setCustomer] = useState('');
  const [status, setStatus] = useState('pending');
  const [items, setItems] = useState([{ productId: 1, name: '', quantity: 1, price: 0 }]);

  const handleAddItem = () => {
    setItems([...items, { productId: Date.now(), name: '', quantity: 1, price: 0 }]);
  };

  const handleChangeItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (customer.length < 3) {
      alert('El nombre del cliente debe tener al menos 3 caracteres');
      return;
    }

    if (items.some(item => item.quantity <= 0)) {
      alert('Todas las cantidades deben ser mayores a 0');
      return;
    }

    const newOrder = {
      id: Date.now(),
      customer,
      status,
      items,
      date: new Date(),
    };

    onAddOrder(newOrder);
    setCustomer('');
    setItems([{ productId: 1, name: '', quantity: 1, price: 0 }]);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Nuevo Pedido</h3>
      <input
        type="text"
        placeholder="Cliente"
        value={customer}
        onChange={e => setCustomer(e.target.value)}
      />
      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option value="pending">Pending</option>
        <option value="shipped">Shipped</option>
        <option value="delivered">Delivered</option>
      </select>

      <h4>Productos</h4>
      {items.map((item, idx) => (
        <div key={idx}>
          <input
            type="text"
            placeholder="Nombre"
            value={item.name}
            onChange={e => handleChangeItem(idx, 'name', e.target.value)}
          />
          <input
            type="number"
            placeholder="Cantidad"
            value={item.quantity}
            onChange={e => handleChangeItem(idx, 'quantity', Number(e.target.value))}
          />
          <input
            type="number"
            placeholder="Precio"
            value={item.price}
            onChange={e => handleChangeItem(idx, 'price', Number(e.target.value))}
          />
        </div>
      ))}
      <button type="button" onClick={handleAddItem}>Agregar producto</button>
      <button type="submit">Agregar pedido</button>
    </form>
  );
};

NewOrderForm.propTypes = {
  onAddOrder: PropTypes.func.isRequired,
};

export default NewOrderForm;

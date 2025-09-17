import React, { useState } from 'react';
import OrderList from './OrderList';
import OrderFilter from './OrderFilter';
import OrderStats from './OrderStats';
import NewOrderForm from './NewOrderForm';
import './Dashboard.css';


const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState(null);

  const filteredOrders = filter ? orders.filter(o => o.status === filter) : orders;

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
  };

  const addOrder = (newOrder) => setOrders(prev => [...prev, newOrder]);

  return (
    <div>
      <h1>MailAméricas - Gestión de Pedidos</h1>
      <OrderFilter filter={filter} onChange={setFilter} />
      <OrderStats {...stats} />
      <OrderList orders={filteredOrders} />
      <NewOrderForm onAddOrder={addOrder} />
    </div>
  );
};

export default Dashboard;

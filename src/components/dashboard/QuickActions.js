import React from 'react';
import { Card, Row, Col, Button } from 'react-bootstrap';
import { FaPhone, FaWallet, FaHistory, FaCreditCard } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      icon: <FaPhone size={24} />,
      title: 'Buy Airtime',
      description: 'Recharge any network',
      color: 'primary',
      path: '/airtime',
    },
    {
      icon: <FaWallet size={24} />,
      title: 'Fund Wallet',
      description: 'Add money to wallet',
      color: 'success',
      path: '/fund-wallet',
    },
    {
      icon: <FaHistory size={24} />,
      title: 'Transactions',
      description: 'View history',
      color: 'info',
      path: '/transactions',
    },
    {
      icon: <FaCreditCard size={24} />,
      title: 'Pay Bills',
      description: 'Coming soon',
      color: 'warning',
      path: '#',
      disabled: true,
    },
  ];

  return (
    <Card className="shadow-sm h-100">
      <Card.Body>
        <h5 className="mb-3">Quick Actions</h5>
        <Row>
          {actions.map((action, index) => (
            <Col md={6} key={index} className="mb-3">
              <Button
                variant="outline-primary"
                className="w-100 h-100 p-3"
                onClick={() => navigate(action.path)}
                disabled={action.disabled}
              >
                <div className={`text-${action.color} mb-2`}>
                  {action.icon}
                </div>
                <h6>{action.title}</h6>
                <small className="text-muted">{action.description}</small>
              </Button>
            </Col>
          ))}
        </Row>
      </Card.Body>
    </Card>
  );
};

export default QuickActions;
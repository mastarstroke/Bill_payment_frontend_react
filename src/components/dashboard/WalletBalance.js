import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { FaWallet, FaSyncAlt, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const WalletBalance = ({ walletData, onRefresh }) => {
  const navigate = useNavigate();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
    }).format(amount);
  };

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">
            <FaWallet className="me-2 text-primary" />
            Wallet Balance
          </h5>
          <Button variant="link" onClick={onRefresh} className="p-0">
            <FaSyncAlt />
          </Button>
        </div>

        <h2 className="text-primary mb-3">
          {walletData ? formatCurrency(walletData.balance) : '₦0.00'}
        </h2>

        <p className="text-muted mb-3">
          Currency: {walletData?.currency || 'NGN'}
        </p>

        <div className="d-grid gap-2">
          <Button 
            variant="success" 
            onClick={() => navigate('/fund-wallet')}
          >
            <FaArrowUp className="me-2" />
            Fund Wallet
          </Button>
          <Button 
            variant="info" 
            onClick={() => navigate('/airtime')}
          >
            <FaArrowDown className="me-2" />
            Buy Airtime
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default WalletBalance;
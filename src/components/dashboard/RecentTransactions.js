import React from 'react';
import { Card, Table, Badge } from 'react-bootstrap';
import { FaArrowUp, FaArrowDown, FaMobile, FaWallet } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const RecentTransactions = ({ transactions }) => {
  const navigate = useNavigate();

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'DEPOSIT':
        return <FaArrowUp className="text-success" />;
      case 'WITHDRAWAL':
        return <FaArrowDown className="text-danger" />;
      case 'AIRTIME':
        return <FaMobile className="text-primary" />;
      default:
        return <FaWallet className="text-secondary" />;
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      SUCCESS: 'success',
      PENDING: 'warning',
      FAILED: 'danger',
      REVERSED: 'info',
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-NG', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Recent Transactions</h5>
          <button 
            className="btn btn-link"
            onClick={() => navigate('/transactions')}
          >
            View All
          </button>
        </div>

        {transactions.length > 0 ? (
          <Table responsive hover size="sm">
            <tbody>
              {transactions.slice(0, 5).map((transaction) => (
                <tr key={transaction.id} style={{ cursor: 'pointer' }} onClick={() => navigate('/transactions')}>
                  <td className="text-center" style={{ width: '40px' }}>
                    {getTransactionIcon(transaction.transaction_type)}
                  </td>
                  <td>
                    <div>{transaction.transaction_type}</div>
                    <small className="text-muted">{formatDate(transaction.created_at)}</small>
                  </td>
                  <td className="text-end">
                    <div className={transaction.transaction_type === 'DEPOSIT' ? 'text-success' : 'text-danger'}>
                      {transaction.transaction_type === 'DEPOSIT' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </div>
                    <small>{getStatusBadge(transaction.status)}</small>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <p className="text-muted text-center py-3">No recent transactions</p>
        )}
      </Card.Body>
    </Card>
  );
};

export default RecentTransactions;
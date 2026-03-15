import React, { useState, useEffect } from 'react';
import { Container, Card, Table, Badge, Button, Pagination } from 'react-bootstrap';
import { FaArrowUp, FaArrowDown, FaMobile, FaWallet } from 'react-icons/fa';
import paymentService from '../../services/paymentService';

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    count: 0,
    next: null,
    previous: null,
    currentPage: 1,
  });

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async (page = 1) => {
    setLoading(true);
    try {
      const response = await paymentService.getTransactionHistory(page);
      setTransactions(response.results || []);
      setPagination({
        count: response.count || 0,
        next: response.next,
        previous: response.previous,
        currentPage: page,
      });
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
    } finally {
      setLoading(false);
    }
  };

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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-NG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
    }).format(amount);
  };

  const handlePageChange = (page) => {
    fetchTransactions(page);
  };

  const totalPages = Math.ceil(pagination.count / 10);

  return (
    <Container className="py-4">
      <Card className="shadow">
        <Card.Body>
          <h2 className="mb-4">Transaction History</h2>
          
          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Reference</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length > 0 ? (
                    transactions.map((transaction) => (
                      <tr key={transaction.id}>
                        <td>
                          <span className="me-2">
                            {getTransactionIcon(transaction.transaction_type)}
                          </span>
                          {transaction.transaction_type}
                        </td>
                        <td>
                          <small className="text-muted">{transaction.reference}</small>
                        </td>
                        <td className={transaction.transaction_type === 'DEPOSIT' ? 'text-success' : 'text-danger'}>
                          {transaction.transaction_type === 'DEPOSIT' ? '+' : '-'}
                          {formatCurrency(transaction.amount)}
                        </td>
                        <td>{getStatusBadge(transaction.status)}</td>
                        <td>
                          <small>{formatDate(transaction.created_at)}</small>
                        </td>
                        <td>
                          <small>{transaction.description || '-'}</small>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        No transactions found
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>

              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-3">
                  <Pagination>
                    <Pagination.Prev
                      onClick={() => handlePageChange(pagination.currentPage - 1)}
                      disabled={!pagination.previous}
                    />
                    
                    {[...Array(totalPages)].map((_, i) => (
                      <Pagination.Item
                        key={i + 1}
                        active={i + 1 === pagination.currentPage}
                        onClick={() => handlePageChange(i + 1)}
                      >
                        {i + 1}
                      </Pagination.Item>
                    ))}
                    
                    <Pagination.Next
                      onClick={() => handlePageChange(pagination.currentPage + 1)}
                      disabled={!pagination.next}
                    />
                  </Pagination>
                </div>
              )}
            </>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default TransactionHistory;
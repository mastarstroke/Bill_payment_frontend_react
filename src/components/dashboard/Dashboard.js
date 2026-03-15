import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import WalletBalance from './WalletBalance';
import QuickActions from './QuickActions';
import RecentTransactions from './RecentTransactions';
import paymentService from '../../services/paymentService';

const Dashboard = () => {
  const [walletData, setWalletData] = useState(null);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [wallet, transactions] = await Promise.all([
        paymentService.getWalletBalance(),
        paymentService.getTransactionHistory()
      ]);
      
      setWalletData(wallet);
      setRecentTransactions(transactions.results || []);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshWallet = async () => {
    try {
      const balance = await paymentService.refreshWalletBalance();
      setWalletData(prev => ({ ...prev, balance: balance.balance }));
    } catch (error) {
      console.error('Failed to refresh balance:', error);
    }
  };

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">Dashboard</h1>
      
      <Row>
        <Col md={4}>
          <WalletBalance walletData={walletData} onRefresh={refreshWallet} />
        </Col>
        <Col md={8}>
          <QuickActions />
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <RecentTransactions transactions={recentTransactions} />
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
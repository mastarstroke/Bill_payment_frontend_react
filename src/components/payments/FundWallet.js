import React, { useState } from 'react';
import { Form, Button, Card, Container, Alert, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaCreditCard, FaUniversity, FaMobile, FaDollarSign } from 'react-icons/fa';
import paymentService from '../../services/paymentService';

const FundWallet = () => {
  const [formData, setFormData] = useState({
    amount: '',
    funding_method: 'CARD',
    provider_reference: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);
  
  const navigate = useNavigate();

  const fundingMethods = [
    { value: 'CARD', label: 'Card Payment', icon: <FaCreditCard />, color: 'primary' },
    { value: 'BANK_TRANSFER', label: 'Bank Transfer', icon: <FaUniversity />, color: 'success' },
    { value: 'USSD', label: 'USSD', icon: <FaMobile />, color: 'info' },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(null);
    setLoading(true);

    try {
      const response = await paymentService.fundWallet(formData);
      setSuccess(response);
      
      // Reset form
      setFormData({
        amount: '',
        funding_method: 'CARD',
        provider_reference: '',
      });

      // Redirect to dashboard after 3 seconds
      setTimeout(() => navigate('/dashboard'), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fund wallet');
    } finally {
      setLoading(false);
    }
  };

  const quickAmounts = [1000, 5000, 10000, 20000, 50000, 100000];

  return (
    <Container className="py-4">
      <Card className="shadow mx-auto" style={{ maxWidth: '600px' }}>
        <Card.Body>
          <h2 className="text-center mb-4">Fund Your Wallet</h2>
          
          {error && <Alert variant="danger">{error}</Alert>}
          
          {success && (
            <Alert variant="success">
              <Alert.Heading>Success!</Alert.Heading>
              <p>
                Wallet funded successfully!<br />
                Reference: {success.data.reference}<br />
                New Balance: ₦{success.data.new_balance}
              </p>
            </Alert>
          )}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-4">
              <Form.Label>Select Funding Method</Form.Label>
              <Row>
                {fundingMethods.map((method) => (
                  <Col md={4} key={method.value}>
                    <Button
                      variant={formData.funding_method === method.value ? method.color : 'outline-secondary'}
                      className="w-100 mb-2"
                      onClick={() => setFormData({...formData, funding_method: method.value})}
                      style={{ height: '100px' }}
                    >
                      <div className={`text-${formData.funding_method === method.value ? 'white' : method.color}`}>
                        <div style={{ fontSize: '24px' }}>{method.icon}</div>
                        <div className="mt-2">{method.label}</div>
                      </div>
                    </Button>
                  </Col>
                ))}
              </Row>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Amount</Form.Label>
              <div className="input-group">
                <span className="input-group-text">
                  <FaDollarSign />
                </span>
                <Form.Control
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="Enter amount"
                  required
                  min="100"
                  max="1000000"
                  step="100"
                />
              </div>
              <Form.Text className="text-muted">
                Min: ₦100, Max: ₦1,000,000
              </Form.Text>
            </Form.Group>

            <div className="mb-4">
              <label className="mb-2">Quick Amounts</label>
              <Row>
                {quickAmounts.map((amount) => (
                  <Col md={4} key={amount} className="mb-2">
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      className="w-100"
                      onClick={() => setFormData({...formData, amount: amount.toString()})}
                    >
                      ₦{amount.toLocaleString()}
                    </Button>
                  </Col>
                ))}
              </Row>
            </div>

            {formData.funding_method === 'BANK_TRANSFER' && (
              <Form.Group className="mb-3">
                <Form.Label>Bank Transfer Reference (Optional)</Form.Label>
                <Form.Control
                  type="text"
                  name="provider_reference"
                  value={formData.provider_reference}
                  onChange={handleChange}
                  placeholder="Enter bank transfer reference"
                />
                <Form.Text className="text-muted">
                  Enter the reference number from your bank transfer
                </Form.Text>
              </Form.Group>
            )}

            {formData.funding_method === 'CARD' && (
              <Alert variant="info" className="mb-3">
                <Alert.Heading>Demo Card Payment</Alert.Heading>
                <p className="mb-0">
                  This is a demo. In production, you would enter card details here.<br />
                  <small>Test Card: 4242 4242 4242 4242 | Exp: 12/25 | CVV: 123</small>
                </p>
              </Alert>
            )}

            <div className="d-grid gap-2">
              <Button 
                variant="primary" 
                type="submit"
                disabled={loading}
                size="lg"
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Processing...
                  </>
                ) : (
                  'Fund Wallet'
                )}
              </Button>
              
              <Button 
                variant="outline-secondary" 
                onClick={() => navigate('/dashboard')}
              >
                Cancel
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default FundWallet;
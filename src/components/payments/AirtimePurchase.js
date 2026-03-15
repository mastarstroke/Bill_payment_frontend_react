import React, { useState } from 'react';
import { Form, Button, Card, Container, Alert, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaPhone, FaMobile, FaDollarSign } from 'react-icons/fa';
import paymentService from '../../services/paymentService';

const AirtimePurchase = () => {
  const [formData, setFormData] = useState({
    phone_number: '',
    network: 'MTN',
    amount: '',
    is_pin_based: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);
  
  const navigate = useNavigate();

  const networks = [
    { value: 'MTN', label: 'MTN Nigeria', color: '#ffcc00' },
    { value: 'GLO', label: 'Globacom', color: '#00a651' },
    { value: 'AIRTEL', label: 'Airtel Nigeria', color: '#ed1c24' },
    { value: '9MOBILE', label: '9mobile', color: '#00aeef' },
  ];

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(null);
    setLoading(true);

    try {
      const response = await paymentService.purchaseAirtime(formData);
      setSuccess(response);
      
      // Show success message with PIN if it's PIN-based
      if (response.data.pin) {
        alert(`Your recharge PIN is: ${response.data.pin}`);
      }
      
      // Reset form
      setFormData({
        phone_number: '',
        network: 'MTN',
        amount: '',
        is_pin_based: false,
      });

      // Redirect to dashboard after 3 seconds
      setTimeout(() => navigate('/dashboard'), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to purchase airtime');
    } finally {
      setLoading(false);
    }
  };

  const quickAmounts = [100, 200, 500, 1000, 2000, 5000];

  return (
    <Container className="py-4">
      <Card className="shadow mx-auto" style={{ maxWidth: '600px' }}>
        <Card.Body>
          <h2 className="text-center mb-4">Buy Airtime</h2>
          
          {error && <Alert variant="danger">{error}</Alert>}
          
          {success && (
            <Alert variant="success">
              <Alert.Heading>Success!</Alert.Heading>
              <p>
                Airtime purchased successfully!<br />
                Reference: {success.data.reference}<br />
                New Balance: ₦{success.data.new_balance}
              </p>
            </Alert>
          )}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <div className="input-group">
                <span className="input-group-text">
                  <FaPhone />
                </span>
                <Form.Control
                  type="tel"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  placeholder="08012345678"
                  required
                  pattern="[0-9]{11}"
                  title="Please enter a valid 11-digit phone number"
                />
              </div>
              <Form.Text className="text-muted">
                Enter 11-digit phone number (e.g., 08012345678)
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Network Provider</Form.Label>
              <Row>
                {networks.map((network) => (
                  <Col md={6} key={network.value} className="mb-2">
                    <Button
                      variant={formData.network === network.value ? 'primary' : 'outline-primary'}
                      className="w-100"
                      onClick={() => setFormData({...formData, network: network.value})}
                      style={{
                        backgroundColor: formData.network === network.value ? network.color : 'transparent',
                        borderColor: network.color,
                        color: formData.network === network.value ? 'white' : network.color,
                      }}
                    >
                      <FaMobile className="me-2" />
                      {network.label}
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
                  min="50"
                  max="50000"
                  step="50"
                />
              </div>
              <Form.Text className="text-muted">
                Min: ₦50, Max: ₦50,000
              </Form.Text>
            </Form.Group>

            <div className="mb-3">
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
                      ₦{amount}
                    </Button>
                  </Col>
                ))}
              </Row>
            </div>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                name="is_pin_based"
                label="Receive PIN instead of direct recharge (for sharing)"
                checked={formData.is_pin_based}
                onChange={handleChange}
              />
            </Form.Group>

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
                  'Purchase Airtime'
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

export default AirtimePurchase;
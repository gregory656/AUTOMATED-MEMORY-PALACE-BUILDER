import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Button, Form, Card, Alert, Spinner } from 'react-bootstrap';
import { Brain } from 'lucide-react';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { loginWithGoogle, loginWithEmail, signUpWithEmail } = useAuth();

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
    setLoading(false);
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (isRegister) {
        await signUpWithEmail(email, password);
      } else {
        await loginWithEmail(email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
    setLoading(false);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{
      background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)',
      backgroundAttachment: 'fixed'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card style={{
          width: '400px',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '15px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
        }}>
          <Card.Body className="p-4">
            <div className="text-center mb-4">
              <Brain size={48} className="text-light mb-3" />
              <Card.Title className="text-light h4">{isRegister ? 'Create Account' : 'Welcome Back'}</Card.Title>
              <p className="text-muted">Access your Memory Palace</p>
            </div>
            {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleEmailLogin}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit" disabled={loading} className="w-100 mb-3">
              {loading ? <Spinner animation="border" size="sm" /> : (isRegister ? 'Register' : 'Login')}
            </Button>
          </Form>
          <Button variant="outline-danger" onClick={handleGoogleLogin} disabled={loading} className="w-100 mb-3">
            {loading ? <Spinner animation="border" size="sm" /> : 'Login with Google'}
          </Button>
          <div className="text-center">
            <Button variant="link" onClick={() => setIsRegister(!isRegister)}>
              {isRegister ? 'Already have an account? Login' : 'Need an account? Register'}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </motion.div>
    </div>
  );
};

export default LoginPage;

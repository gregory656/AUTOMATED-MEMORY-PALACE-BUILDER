import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSpatialLogic } from '../hooks/useSpatialLogic';
import { db } from '../firebase/config';
import { collection, addDoc, getDocs, query, where, deleteDoc, doc } from 'firebase/firestore';
import { Button, Form, Navbar, Nav, Spinner, Alert, Container, Row, Col } from 'react-bootstrap';
import { Brain, Plus, User, LogOut } from 'lucide-react';
import MemoryCard from './MemoryCard';
import type { Locus } from '../types';

const Dashboard: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const { refreshLoci } = useSpatialLogic();

  const [loci, setLoci] = useState<Locus[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  const fetchLoci = useCallback(async () => {
    if (!currentUser) return;

    setFetching(true);
    try {
      const q = query(collection(db, 'memories'), where('uid', '==', currentUser.uid));
      const querySnapshot = await getDocs(q);
      const lociData: Locus[] = [];
      querySnapshot.forEach((doc) => {
        lociData.push({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt
        } as Locus);
      });
      setLoci(lociData);
    } catch {
      setError('Failed to fetch memories');
    }
    setFetching(false);
  }, [currentUser]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchLoci();
  }, [fetchLoci]);

  const handleSave = async () => {
    if (!title.trim() || !currentUser) return;

    setLoading(true);
    setError('');
    try {
      // Calculate position using spatial logic
      const position = {
        x: Math.random() * 20 - 10, // Random between -10 and 10
        y: Math.random() * 20 - 10,
        z: Math.random() * 20 - 10
      };

      await addDoc(collection(db, 'memories'), {
        uid: currentUser.uid,
        title: title.trim(),
        content: content.trim(),
        position,
        createdAt: new Date(),
      });

      setTitle('');
      setContent('');
      await fetchLoci();
      refreshLoci();
    } catch {
      setError('Failed to save memory');
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'memories', id));
      await fetchLoci();
      refreshLoci();
    } catch {
      setError('Failed to delete memory');
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      setError('Failed to logout');
    }
  };

  return (
    <div className="min-vh-100 text-light">
      {/* Header */}
      <Navbar
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
        }}
        variant="dark"
        expand="lg"
      >
        <Container fluid>
          <Navbar.Brand className="d-flex align-items-center">
            <Brain className="me-2" size={24} />
            Memory Palace
          </Navbar.Brand>
          <Nav className="ms-auto d-flex align-items-center">
            <Navbar.Text className="me-3">
              {currentUser?.photoURL ? (
                <img
                  src={currentUser.photoURL}
                  alt="Profile"
                  style={{ width: 32, height: 32, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)' }}
                />
              ) : (
                <User size={20} className="text-light" />
              )}
              <span className="ms-2">{currentUser?.email}</span>
            </Navbar.Text>
            <Button
              variant="outline-light"
              onClick={handleLogout}
              className="d-flex align-items-center"
            >
              <LogOut size={16} className="me-1" />
              Logout
            </Button>
          </Nav>
        </Container>
      </Navbar>

      <Container fluid className="py-4">
        <Row className="g-4">
          {/* Sidebar */}
          <Col lg={3}>
            <div
              className="p-4 rounded"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '15px',
                minHeight: '400px'
              }}
            >
              <h5 className="mb-4 d-flex align-items-center">
                <Plus size={20} className="me-2" />
                Add Memory
              </h5>

              {error && <Alert variant="danger" className="mb-3">{error}</Alert>}

              <Form>
                <Form.Group className="mb-3">
                  <Form.Label className="text-light">Memory Title</Form.Label>
                  <Form.Control
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter a memorable title"
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      color: 'white'
                    }}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="text-light">Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Describe your memory..."
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      color: 'white',
                      resize: 'none'
                    }}
                  />
                </Form.Group>

                <Button
                  onClick={handleSave}
                  disabled={loading || !title.trim()}
                  className="w-100"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none'
                  }}
                >
                  {loading ? (
                    <>
                      <Spinner animation="border" size="sm" className="me-2" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Plus size={16} className="me-2" />
                      Save Memory
                    </>
                  )}
                </Button>
              </Form>
            </div>
          </Col>

          {/* Main Canvas */}
          <Col lg={9}>
            <div
              className="p-4 rounded position-relative"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '15px',
                minHeight: '600px',
                overflow: 'hidden'
              }}
            >
              <h5 className="mb-4">Your Memory Palace ({loci.length} memories)</h5>

              {fetching ? (
                <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
                  <Spinner animation="border" className="text-light" />
                </div>
              ) : loci.length === 0 ? (
                <div className="text-center py-5">
                  <Brain size={64} className="text-muted mb-3" />
                  <h6 className="text-muted">No memories yet</h6>
                  <p className="text-muted small">Add your first memory to start building your palace!</p>
                </div>
              ) : (
                <div
                  className="position-relative w-100 h-100"
                  style={{ minHeight: '500px' }}
                >
                  {loci.map((locus) => (
                    <MemoryCard
                      key={locus.id}
                      locus={locus}
                      onDelete={handleDelete}
                      style={{
                        position: 'absolute',
                        left: `${50 + (locus.position.x / 15) * 40}%`,
                        top: `${50 + (locus.position.y / 15) * 40}%`,
                        transform: `translate(-50%, -50%) scale(${0.8 + locus.position.z / 30})`,
                        zIndex: Math.floor(locus.position.z + 10)
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Dashboard;
const jwt = require('jsonwebtoken');

const clientAuth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    if (decoded.role !== 'CLIENT') {
      return res.status(403).json({ message: 'Access denied. Client role required.' });
    }

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = clientAuth;
```

---

### **Step 4: Test Backend with Postman/Thunder Client**

**Test Client Registration:**
```
POST http://localhost:5000/api/auth/register

Body (JSON):
{
  "name": "Test Client",
  "email": "client@test.com",
  "password": "client123",
  "role": "CLIENT",
  "company": "Tech Solutions",
  "companyWebsite": "https://techsolutions.com"
}
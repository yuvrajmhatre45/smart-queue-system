# 🏢 Smart Queue System

A professional, real-time queue management system built with React and Vite. Features include dynamic token generation, live queue tracking, customer dashboards, and comprehensive admin analytics.

![Smart Queue System](https://img.shields.io/badge/React-19-blue?logo=react) ![Vite](https://img.shields.io/badge/Vite-5+-purple?logo=vite) ![License](https://img.shields.io/badge/License-MIT-green)

---

## 🎯 Features

### Phase 1 - Core Features ✅
- ✨ **Live Queue Management** - Real-time queue updates
- 👥 **People Ahead Tracking** - Dynamic position calculation
- ⏱️ **Estimated Wait Time** - Intelligent time estimation
- 🏪 **Multiple Branches** - Support for branch management
- 🛎️ **Multiple Services** - Various service type support

### Phase 2 - Professional Features ✅
- 📱 **Customer Dashboard** - Personal queue status interface
- 👨‍💼 **Admin Dashboard** - Comprehensive management interface
- 📞 **Call Next / Skip** - Queue control functionality
- 📊 **Queue History** - Transaction history tracking
- ❌ **Cancel Token** - Self-service cancellation
- 📈 **Queue Statistics** - Advanced analytics & reporting

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or extract the project**
```bash
cd smart-queue-enhanced
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

---

## 📖 Usage Guide

### 👤 Customer Mode

1. **Generate Token**
   - Enter your name
   - Select your branch
   - Choose a service
   - Click "Generate Token"

2. **View Dashboard**
   - See your token number
   - Track people ahead
   - View estimated wait time
   - Monitor live queue updates

3. **Cancel Token (Optional)**
   - Click "Cancel Token" button
   - Token will be removed from queue
   - Redirected to home screen

### 👨‍💼 Admin Mode

1. **Access Admin Panel**
   - Click "Admin" button on home screen

2. **Queue Management**
   - View statistics cards
   - Filter by branch
   - Click "Call Next" to serve next customer
   - Skip or complete service as needed

3. **Monitor Analytics**
   - Check queue history
   - View branch-wise statistics
   - Analyze service distribution
   - Track performance metrics

---

## 🎨 Project Structure

```
smart-queue-enhanced/
├── src/
│   ├── components/
│   │   ├── CustomerDashboard.jsx      # Customer interface
│   │   └── AdminDashboard.jsx         # Admin interface
│   ├── styles/
│   │   ├── CustomerDashboard.css      # Customer styling
│   │   └── AdminDashboard.css         # Admin styling
│   ├── App.jsx                         # Main application
│   ├── App.css                         # Main styling
│   ├── main.jsx                        # Entry point
│   └── index.css                       # Global styles
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── index.html                          # HTML template
├── package.json                        # Dependencies
├── vite.config.js                      # Vite configuration
├── FEATURES.md                         # Feature documentation
├── README.md                           # This file
└── LICENSE                             # MIT License
```

---

## 🎨 Customization

### Change Colors
Edit CSS variables in `src/App.css`:
```css
:root {
  --color-primary: #667eea;
  --color-secondary: #764ba2;
  --color-success: #10b981;
  /* ... more colors ... */
}
```

### Add More Branches
In `src/App.jsx`, update the branches array:
```javascript
const branches = [
  "Virar Branch",
  "Vasai Branch",
  "Nallasopara Branch",
  "Your New Branch" // Add here
];
```

### Add More Services
In `src/App.jsx`, update the services array:
```javascript
const services = [
  "Account Opening",
  "Cash Deposit",
  "Your New Service" // Add here
];
```

### Modify Wait Time Calculation
In `src/App.jsx`, change the `calculateWaitTime` function:
```javascript
const calculateWaitTime = (tokenNum) => {
  const peopleAhead = Math.max(tokenNum - currentServing - 1, 0);
  return peopleAhead * 3; // Change 3 to your desired time per person
};
```

---

## 📱 Responsive Design

The system is fully responsive:
- **Desktop**: Full-featured layout
- **Tablet**: Optimized grid and spacing
- **Mobile**: Single-column layout with touch-friendly buttons

Test responsiveness:
```
- Desktop: 1920px, 1366px
- Tablet: 768px, 1024px
- Mobile: 375px, 414px, 480px
```

---

## 🔄 Data Flow

### Token Generation
```
Customer Input → Validation → Token Created → Queue Updated → Dashboard
```

### Queue Service
```
Admin Call Next → Customer Status Updates → Service Complete → History Saved
```

### Real-time Updates
```
Any Queue Change → All Customers Notified → Dashboard Refreshes
```

---

## 📊 Component Architecture

### App.jsx
- Main application component
- State management for tokens and queue
- Mode switching (Home/Customer/Admin)
- Token generation logic
- Queue management functions

### CustomerDashboard.jsx
- Customer interface
- Real-time status display
- Token information
- Queue live feed
- Action buttons (Cancel, Home)

### AdminDashboard.jsx
- Admin management interface
- Queue statistics
- Branch filtering
- Tab navigation (Queue/History/Statistics)
- Performance metrics

---

## 🛠️ API Reference (For Future Backend Integration)

### Endpoints to be implemented:

```javascript
// Token Management
POST   /api/tokens/generate       // Create new token
GET    /api/tokens/:id            // Get token details
PUT    /api/tokens/:id            // Update token status
DELETE /api/tokens/:id            // Cancel token

// Queue Management
GET    /api/queue/current          // Get current serving token
GET    /api/queue/waiting          // Get waiting tokens
POST   /api/queue/call-next        // Call next customer
POST   /api/queue/complete         // Complete service

// Statistics
GET    /api/stats/overview         // Overall statistics
GET    /api/stats/branch           // Branch-wise stats
GET    /api/stats/service          // Service-wise stats
GET    /api/history               // Queue history

// Branches
GET    /api/branches              // Get all branches
POST   /api/branches              // Create branch

// Services
GET    /api/services              // Get all services
POST   /api/services              // Create service
```

---

## 📈 Performance Tips

1. **Optimize Images**: Compress PNG/JPG files
2. **Code Splitting**: Split large components
3. **Lazy Loading**: Load components on demand
4. **Debouncing**: Debounce search/filter operations
5. **Memoization**: Use React.memo for components
6. **CDN**: Use CDN for static assets in production

---

## 🔐 Security Notes

### Current Implementation
- Client-side state management
- No authentication
- No data persistence

### For Production
- Implement backend authentication
- Add user role verification
- Encrypt sensitive data
- Add rate limiting
- Implement CORS
- Use HTTPS only
- Add input validation on backend

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
npm run build -- --analyze
```

### CSS Not Loading
- Clear browser cache (Ctrl+Shift+Delete)
- Check CSS file imports
- Verify file paths are correct

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the dist folder
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

---

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [CSS Variables Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [Web Accessibility](https://www.w3.org/WAI/)

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the project
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

**Smart Queue System Development Team**
- Created: August 2026
- Version: 1.0.0
- Status: Active Development

---

## 🙋 Support

For questions or issues:
1. Check the [FEATURES.md](./FEATURES.md) documentation
2. Review component code comments
3. Check browser console for errors
4. Verify all dependencies are installed

---

## 🗺️ Roadmap

- [ ] Backend API integration
- [ ] Database persistence
- [ ] User authentication
- [ ] Push notifications
- [ ] SMS/Email alerts
- [ ] QR code tokens
- [ ] Mobile app
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Advanced analytics

---

## 📞 Quick Reference

| Action | Command |
|--------|---------|
| Start Dev | `npm run dev` |
| Build | `npm run build` |
| Preview | `npm run preview` |
| Lint | `npm run lint` |

---

**Made with ❤️ for better queue management**

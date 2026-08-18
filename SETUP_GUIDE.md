# 🚀 Smart Queue System - Setup Guide

Complete step-by-step guide to get the Smart Queue System up and running on your machine.

---

## 📋 Prerequisites

Before you start, ensure you have:

### Required
- **Node.js** v16.0.0 or higher ([Download](https://nodejs.org/))
- **npm** v7.0.0 or higher (comes with Node.js)
- **Git** (optional, for version control)
- **Text Editor** (VS Code, Sublime, etc.)

### Optional
- **Yarn** (alternative to npm)
- **Git Desktop** (for easier version control)

---

## ✅ Step 1: Verify Prerequisites

### Check Node.js Installation
```bash
node --version
# Should output: v16.0.0 or higher
```

### Check npm Installation
```bash
npm --version
# Should output: v7.0.0 or higher
```

If either is missing, install Node.js from [nodejs.org](https://nodejs.org/)

---

## 📦 Step 2: Extract and Navigate

### Option A: Using Command Line
```bash
# Navigate to your projects folder
cd ~/Projects

# Extract the ZIP file
unzip smart-queue-main.zip

# Navigate to the project
cd smart-queue-enhanced
```

### Option B: Using File Manager
1. Right-click the ZIP file
2. Select "Extract All"
3. Open the extracted folder

---

## 🔧 Step 3: Install Dependencies

Navigate to the project folder and run:

```bash
# Install all required packages
npm install
```

This will:
- Create `node_modules` folder
- Download React, Vite, and other packages
- Install ESLint configuration
- Generate `package-lock.json`

**Expected output:**
```
added 300+ packages in 2 minutes
```

**If installation fails:**
```bash
# Clear npm cache and retry
npm cache clean --force
npm install
```

---

## 🎯 Step 4: Start Development Server

### Start the dev server
```bash
npm run dev
```

**Expected output:**
```
  VITE v5.0.0  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Access the application
Open your browser and visit: `http://localhost:5173/`

You should see the Smart Queue System home page.

---

## 🧪 Step 5: Test the Application

### Test Customer Flow
1. Click on **Customer** (or it's already selected)
2. Enter a name: "John Doe"
3. Select a branch: "Virar Branch"
4. Select a service: "Account Opening"
5. Click **Generate Token**
6. You should see the Customer Dashboard with token #101

### Test Admin Flow
1. Click the **Back** button to return to home
2. Click **Admin** button
3. You should see the Admin Dashboard with:
   - Statistics cards (0 Tokens, 0 Completed)
   - Branch filter
   - Tab navigation
   - Queue management controls

### Generate Multiple Tokens
1. Go back to Customer mode
2. Generate 3-4 more tokens (use different details each time)
3. Watch the admin panel update with statistics
4. Test "Call Next" button
5. Test "Complete Service"
6. Check the Statistics tab for history

---

## 💾 Step 6: Build for Production

### Create Production Build
```bash
npm run build
```

**This will:**
- Compile and minify all code
- Optimize images and assets
- Generate output in `dist/` folder
- Report file sizes

### Preview Production Build
```bash
npm run preview
```

Opens the production build locally for testing.

---

## 📝 Step 7: Customization

### Change Project Title
Edit `index.html`:
```html
<title>Smart Queue System - Your Organization</title>
```

### Change Colors
Edit `src/App.css`:
```css
:root {
  --color-primary: #667eea;      /* Change this */
  --color-secondary: #764ba2;    /* Change this */
  /* ... */
}
```

### Add More Branches
Edit `src/App.jsx`:
```javascript
const branches = [
  "Virar Branch",
  "Vasai Branch",
  "Nallasopara Branch",
  "New Branch Name"  // Add here
];
```

### Add More Services
Edit `src/App.jsx`:
```javascript
const services = [
  "Account Opening",
  "Cash Deposit",
  "Your New Service"  // Add here
];
```

---

## 🚀 Step 8: Deployment Options

### Option A: Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

3. **Follow the prompts**
- Connect your GitHub account
- Select the project folder
- Done! Your app is live

### Option B: Netlify

1. **Build the project**
```bash
npm run build
```

2. **Drag and drop the `dist/` folder to Netlify.com**
   - Go to [Netlify](https://netlify.com)
   - Drag the `dist/` folder to deploy

### Option C: GitHub Pages

1. **Update `vite.config.js`**
```javascript
export default {
  base: '/smart-queue/',
  // ... rest of config
}
```

2. **Build and deploy**
```bash
npm run build
# Push dist folder to gh-pages branch
```

---

## 🐛 Troubleshooting

### Problem: "Port 5173 already in use"
```bash
# Use a different port
npm run dev -- --port 3000
```

### Problem: "Module not found" error
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Problem: CSS not loading
1. Hard refresh browser: `Ctrl+Shift+Delete` (or Cmd+Shift+Delete on Mac)
2. Check file paths in import statements
3. Verify CSS files exist in `src/styles/`

### Problem: "npm: command not found"
- Node.js/npm not installed properly
- Reinstall from [nodejs.org](https://nodejs.org/)
- Restart your terminal after installation

### Problem: Slow performance
- Check if anti-virus is interfering
- Clear `node_modules` and reinstall
- Close other heavy applications
- Try different browser

---

## 📊 Project Structure Explanation

```
smart-queue-enhanced/
│
├── src/                          # Source code
│   ├── components/               # React components
│   │   ├── CustomerDashboard.jsx # Customer interface
│   │   └── AdminDashboard.jsx    # Admin interface
│   │
│   ├── styles/                   # CSS stylesheets
│   │   ├── CustomerDashboard.css
│   │   └── AdminDashboard.css
│   │
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # Main styles
│   ├── index.css                 # Global styles
│   └── main.jsx                  # React entry point
│
├── public/                       # Static assets
│   ├── favicon.svg              # Browser icon
│   └── icons.svg                # Icon set
│
├── index.html                    # HTML template
├── package.json                  # Dependencies list
├── vite.config.js               # Vite configuration
├── eslint.config.js             # Code style rules
├── README.md                     # Main documentation
├── FEATURES.md                   # Feature details
└── SETUP_GUIDE.md               # This file
```

---

## 🎓 Common Tasks

### How to add a new feature?
1. Create a new component in `src/components/`
2. Import it in `src/App.jsx`
3. Add styling in `src/styles/`
4. Update state management if needed

### How to change the wait time calculation?
Edit this function in `src/App.jsx`:
```javascript
const calculateWaitTime = (tokenNum) => {
  const peopleAhead = Math.max(tokenNum - currentServing - 1, 0);
  return peopleAhead * 3; // 3 minutes per person
};
```

### How to add a new tab in admin panel?
1. Add new tab button in `AdminDashboard.jsx`
2. Add new state: `const [activeTab, setActiveTab] = useState("queue")`
3. Add content section with conditional rendering

### How to persist data?
Currently uses React state (resets on refresh). For persistence:
- Use `localStorage` for client-side storage
- Connect to backend/database
- Use Firebase Realtime Database

---

## 🔗 Useful Links

- **React Docs**: https://react.dev
- **Vite Guide**: https://vitejs.dev
- **CSS Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS
- **JavaScript**: https://javascript.info
- **Web Design**: https://www.w3.org/

---

## 💡 Tips & Best Practices

### During Development
- Keep the dev server running
- Use browser DevTools (F12) for debugging
- Check console for errors: `Ctrl+Shift+J`
- Use responsive design mode: `Ctrl+Shift+M`

### Code Organization
- Keep components small and focused
- Use meaningful variable names
- Add comments for complex logic
- Follow consistent naming conventions

### Performance
- Don't load unnecessary libraries
- Optimize images before using
- Use CSS variables for consistency
- Minimize state updates

### Security (For Production)
- Never expose API keys
- Validate all user inputs
- Use HTTPS
- Implement proper authentication
- Sanitize user data

---

## 📞 Getting Help

1. **Check Documentation**
   - README.md - Overview and features
   - FEATURES.md - Detailed feature list
   - Code comments in components

2. **Debug in Browser**
   - Open DevTools: F12
   - Check Console tab for errors
   - Use Network tab to check requests

3. **Common Issues**
   - Clear browser cache
   - Restart dev server
   - Reinstall dependencies
   - Check file paths

---

## ✨ Next Steps

Once everything is working:

1. **Customize the branding**
   - Change colors and fonts
   - Update logo and favicon
   - Modify text and messages

2. **Add your data**
   - Update branches list
   - Add your services
   - Configure wait times

3. **Test thoroughly**
   - Test all buttons and flows
   - Test on mobile devices
   - Check browser compatibility

4. **Deploy to production**
   - Choose hosting platform
   - Set up domain
   - Monitor performance

---

## 🎉 Congratulations!

You've successfully set up the Smart Queue System! 

**What to do next:**
- Explore the code
- Customize to your needs
- Add more features
- Deploy and share

---

**Happy coding! 🚀**

For more help, refer to FEATURES.md and README.md

# My Chatbot Application

A modern, interactive chatbot application built with React, TypeScript, and Material-UI. Features user authentication, real-time chat interface, chat history management, and beautiful animations.

## 🚀 Features

- **User Authentication**: Login with static credentials
- **Interactive Chat Interface**: Real-time messaging with animated message bubbles
- **User Profile**: Display user information with logout functionality
- **Chat History**: Sidebar with chat history and clear option
- **Responsive Design**: Works on desktop and mobile devices
- **Beautiful UI**: Material-UI components with custom animations
- **TypeScript**: Full type safety throughout the application

## 🛠️ Tech Stack

- **React 18** - Frontend framework
- **TypeScript** - Type safety
- **Material-UI (MUI)** - UI component library
- **CSS3** - Custom animations and styling

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 14 or higher)
- npm or yarn package manager

## 🚀 Quick Start

### 1. Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

### 2. Start the Development Server

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

### 3. Login with Demo Credentials

Use any of these demo accounts to log in:

| Email | Password |
|-------|----------|
| john@example.com | password123 |
| jane@example.com | password123 |
| admin@example.com | admin123 |

## 🎯 How to Use

### Login
1. Enter your email and password
2. Click "Sign In" or press Enter
3. You'll be redirected to the main chat interface

### Chat Interface
1. **Send Messages**: Type in the input field and press Enter or click the send button
2. **View History**: Use the sidebar to see chat history (currently shows placeholder)
3. **Clear History**: Click "Clear All" in the sidebar to reset chat
4. **User Profile**: Click your avatar in the top-right to view profile and logout

### Features Overview
- **Animated Messages**: Messages slide in with smooth animations
- **Responsive Sidebar**: Toggle sidebar on mobile devices
- **Real-time Chat**: Instant message sending and receiving
- **User Management**: Easy logout and profile viewing

## 📁 Project Structure

```
my-chatbot/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── ChatApp.tsx          # Main chat application
│   │   ├── Login.tsx            # Login component
│   │   ├── MessageBubble.tsx    # Individual message component
│   │   └── UserProfile.tsx      # User profile component
│   ├── types/
│   │   └── User.ts              # TypeScript type definitions
│   ├── App.tsx                  # Main app component
│   ├── index.tsx                # Application entry point
│   └── index.css                # Custom styles and animations
├── package.json
├── tsconfig.json
└── README.md
```

## 🎨 Customization

### Adding New Users
Edit the `STATIC_USERS` array in `src/components/Login.tsx`:

```typescript
const STATIC_USERS = [
  { id: '1', name: 'John Doe', email: 'john@example.com', password: 'password123' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', password: 'password123' },
  { id: '3', name: 'Admin User', email: 'admin@example.com', password: 'admin123' },
  // Add your new user here
  { id: '4', name: 'Your Name', email: 'your@email.com', password: 'yourpassword' },
];
```

### Customizing Bot Responses
Modify the `generateBotResponse` function in `src/components/ChatApp.tsx`:

```typescript
const generateBotResponse = (userInput: string): string => {
  // Add your custom logic here
  const responses = [
    "Your custom response 1",
    "Your custom response 2",
    // Add more responses
  ];
  return responses[Math.floor(Math.random() * responses.length)];
};
```

### Styling
- **Colors**: Modify the theme in `src/index.tsx`
- **Animations**: Edit `src/index.css` for custom animations
- **Layout**: Adjust components in the `src/components/` directory

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deploy to Netlify/Vercel

1. Build the project: `npm run build`
2. Upload the `build` folder to your hosting service
3. Configure your hosting service to serve the `index.html` file for all routes

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (not recommended)

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**: Change the port by setting `PORT=3001 npm start`
2. **Module not found**: Delete `node_modules` and run `npm install` again
3. **TypeScript errors**: Ensure all dependencies are properly installed

### Getting Help

If you encounter any issues:
1. Check the browser console for errors
2. Ensure all dependencies are installed
3. Verify Node.js version compatibility

## 🎉 What's Next?

This chatbot application provides a solid foundation. You can extend it by:

1. **Backend Integration**: Connect to a real API or database
2. **Advanced AI**: Integrate with OpenAI, Dialogflow, or similar services
3. **File Sharing**: Add image and file upload capabilities
4. **Voice Chat**: Implement speech-to-text and text-to-speech
5. **Real-time Features**: Add WebSocket support for live chat
6. **User Management**: Implement proper user registration and authentication
7. **Chat Persistence**: Save chat history to a database

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy Chatting! 🤖💬**


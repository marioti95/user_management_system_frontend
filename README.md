# User Management System

A modern React application built with TypeScript, Redux Toolkit, TanStack Table, TanStack Query, and comprehensive testing setup. This application is designed to be deployed on AWS EC2 using Docker containers.

## 🚀 Technologies Used

- **React 18** with TypeScript
- **Redux Toolkit** for state management
- **TanStack Table** for data tables
- **TanStack Query** for server state management
- **Tailwind CSS** for styling
- **Jest** and **React Testing Library** for testing
- **ESLint** for code linting
- **Webpack** for bundling
- **Docker** for containerization
- **Nginx** for production serving

## 📁 Project Structure

```
user_managment_system/
├── src/
│   ├── components/          # React components
│   │   ├── __tests__/       # Component tests
│   │   ├── UserTable.tsx    # Data table component
│   │   ├── UserForm.tsx     # User form component
│   │   └── UserManagement.tsx # Main management component
│   ├── hooks/               # Custom hooks
│   │   ├── redux.ts         # Redux typed hooks
│   │   └── useUsers.ts      # TanStack Query hooks
│   ├── store/               # Redux store
│   │   ├── index.ts         # Store configuration
│   │   └── slices/          # Redux slices
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Utility functions
│   ├── App.tsx              # Main App component
│   ├── App.css              # Application styles
│   ├── index.tsx            # Application entry point
│   └── setupTests.ts        # Test setup
├── public/                  # Static assets
├── Dockerfile              # Docker configuration
├── docker-compose.yml       # Docker Compose configuration
├── nginx.conf              # Nginx configuration
├── webpack.config.js        # Webpack configuration
├── jest.config.js          # Jest configuration
├── .eslintrc.js            # ESLint configuration
└── tsconfig.json           # TypeScript configuration
```

## 🛠️ Development Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- Docker (for containerization)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd user_managment_system
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm start
   ```

4. **Run tests**

   ```bash
   npm test
   ```

5. **Run linting**

   ```bash
   npm run lint
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## 🧪 Testing

The project includes comprehensive testing setup:

- **Unit Tests**: Component testing with React Testing Library
- **Integration Tests**: Redux store testing
- **E2E Tests**: User interaction testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

### Test Files

- `src/components/__tests__/UserTable.test.tsx` - Table component tests
- `src/components/__tests__/UserForm.test.tsx` - Form component tests

## 🐳 Docker Deployment

### Local Docker Development

1. **Build the Docker image**

   ```bash
   docker build -t user-management-app .
   ```

2. **Run the container**

   ```bash
   docker run -p 3000:80 user-management-app
   ```

3. **Using Docker Compose**
   ```bash
   docker-compose up
   ```

### AWS EC2 Deployment

1. **Prepare EC2 Instance**

   ```bash
   # Update system
   sudo yum update -y

   # Install Docker
   sudo yum install -y docker
   sudo systemctl start docker
   sudo systemctl enable docker
   sudo usermod -a -G docker ec2-user

   # Install Docker Compose
   sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   sudo chmod +x /usr/local/bin/docker-compose
   ```

2. **Deploy Application**

   ```bash
   # Clone repository
   git clone <repository-url>
   cd user_managment_system

   # Build and run
   docker-compose up -d
   ```

3. **Configure Security Group**

   - Open port 3000 for HTTP access
   - Configure firewall rules as needed

4. **Set up Reverse Proxy (Optional)**

   ```bash
   # Install Nginx
   sudo yum install -y nginx

   # Configure Nginx
   sudo nano /etc/nginx/conf.d/user-management.conf
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env` file for environment-specific configurations:

```env
NODE_ENV=production
REACT_APP_API_URL=https://your-api-url.com
```

### Webpack Configuration

The project uses Webpack for bundling with the following features:

- TypeScript compilation
- CSS processing
- Hot module replacement
- Production optimization

### ESLint Configuration

ESLint is configured with:

- TypeScript support
- React hooks rules
- Custom rules for code quality

## 📊 Features

### User Management

- ✅ View users in a sortable table
- ✅ Add new users
- ✅ Edit existing users
- ✅ Delete users
- ✅ Form validation
- ✅ Loading states
- ✅ Error handling

### Technical Features

- ✅ TypeScript for type safety
- ✅ Redux Toolkit for state management
- ✅ TanStack Table for data display
- ✅ TanStack Query for server state
- ✅ Tailwind CSS for modern styling
- ✅ Responsive design with mobile-first approach
- ✅ Comprehensive testing
- ✅ ESLint for code quality
- ✅ Docker containerization
- ✅ Production-ready build

## 🚀 Performance Optimizations

- **Code Splitting**: Lazy loading of components
- **Memoization**: Optimized re-renders
- **Caching**: TanStack Query caching
- **Bundle Optimization**: Webpack production build
- **Static Asset Caching**: Nginx caching headers

## 🔒 Security

- **Input Validation**: Form validation and sanitization
- **XSS Protection**: Content Security Policy headers
- **HTTPS Ready**: SSL/TLS configuration ready
- **Security Headers**: Nginx security headers

## 📈 Monitoring and Logging

- **Health Checks**: Docker health checks
- **Error Boundaries**: React error boundaries
- **Logging**: Console logging for debugging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Run the test suite
6. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Port already in use**

   ```bash
   # Kill process on port 3000
   npx kill-port 3000
   ```

2. **Docker build fails**

   ```bash
   # Clear Docker cache
   docker system prune -a
   ```

3. **Tests failing**
   ```bash
   # Clear Jest cache
   npm test -- --clearCache
   ```

### Support

For support and questions, please open an issue in the repository.

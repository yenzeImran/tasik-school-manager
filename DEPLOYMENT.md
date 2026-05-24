# Deployment Guide - School Hub

## 🚀 Deployment Options

### Option 1: Railway (Recommended)

#### Backend Deployment

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/school-hub.git
git push -u origin main
```

2. **Create Railway Project**
- Go to [railway.app](https://railway.app)
- Create new project → Deploy from GitHub
- Select your repository

3. **Add PostgreSQL Database**
- Add service → PostgreSQL
- Copy `DATABASE_URL`

4. **Configure Environment Variables**
```
DATABASE_URL=postgresql://user:pass@localhost:5432/school_hub
JWT_SECRET=your-super-secret-key
NODE_ENV=production
PORT=3001
```

5. **Set Start Command**
```
npm install && npx drizzle-kit push && npx tsx src/server/index.ts
```

#### Frontend Deployment (Vercel)

1. **Deploy to Vercel**
- Go to [vercel.com](https://vercel.com)
- Connect GitHub repository
- Environment variable:
```
VITE_API_URL=https://your-railway-backend.app
```

2. **Build Command**
```
npm run build
```

3. **Output Directory**
```
dist
```

### Option 2: Render

#### Backend

1. Create new Web Service on render.com
2. Connect GitHub
3. Build command: `npm install && npx drizzle-kit push && npx tsx src/server/index.ts`
4. Set environment variables

#### Database

Use Render PostgreSQL: Create database instance and copy connection URL

### Option 3: Heroku (Legacy)

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Add PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set JWT_SECRET=your-secret

# Deploy
git push heroku main
```

### Option 4: Docker Deployment

#### Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/src ./src

EXPOSE 3001

ENV NODE_ENV=production

CMD ["npx", "tsx", "src/server/index.ts"]
```

#### docker-compose.yml

```yaml
version: '3.8'

services:
  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: school_hub
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: your_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: .
    depends_on:
      - db
    environment:
      DATABASE_URL: postgresql://postgres:your_password@db:5432/school_hub
      JWT_SECRET: your-secret-key
      NODE_ENV: production
    ports:
      - "3001:3001"

volumes:
  postgres_data:
```

**Deploy**
```bash
docker-compose up -d
```

### Option 5: AWS Deployment

#### Using Elastic Beanstalk

1. **Install EB CLI**
```bash
pip install awsebcli
```

2. **Initialize**
```bash
eb init -p node.js-18 school-hub
```

3. **Create environment**
```bash
eb create school-hub-env
```

4. **Set environment variables**
```bash
eb setenv DATABASE_URL=your_db_url JWT_SECRET=your_secret
```

5. **Deploy**
```bash
eb deploy
```

#### Using ECS + RDS

1. Create RDS PostgreSQL instance
2. Create ECS cluster
3. Deploy Docker image to ECR
4. Create ECS service with image
5. Configure load balancer

## 🗄️ Production Database Setup

### PostgreSQL on Railway/Render

The managed database comes pre-configured. Just:
1. Copy connection string
2. Set as `DATABASE_URL` in environment
3. Run migrations: `npx drizzle-kit push`

### Self-Hosted PostgreSQL

```bash
# Install PostgreSQL
sudo apt-get install postgresql

# Create database
createdb school_hub

# Run migrations
npx drizzle-kit push
```

## 🔐 Security Checklist

### Environment Variables
- [ ] Change JWT_SECRET to strong random string
- [ ] Never commit .env file
- [ ] Use different secrets for dev/prod
- [ ] Rotate secrets periodically

### Database Security
- [ ] Use strong PostgreSQL password
- [ ] Enable SSL connections
- [ ] Set up automatic backups
- [ ] Restrict database access by IP

### Application Security
- [ ] Enable HTTPS/SSL
- [ ] Set CORS_ORIGIN correctly
- [ ] Update dependencies regularly
- [ ] Run security audit: `npm audit`
- [ ] Use rate limiting on API
- [ ] Validate all inputs
- [ ] Sanitize database queries (Drizzle does this)

### SSL/TLS Certificate
- Use Let's Encrypt for free SSL
- Most hosting providers handle this automatically
- Enforce HTTPS redirects

## 📊 Performance Optimization

### Frontend
```bash
# Build for production
npm run build

# Analyze bundle
npm install -D webpack-bundle-analyzer
```

### Backend
```javascript
// Add compression middleware
import compression from 'compression';
app.use(compression());

// Add rate limiting
import rateLimit from 'express-rate-limit';
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);
```

### Database
```sql
-- Create indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_students_regno ON students(reg_no);
CREATE INDEX idx_attendance_student ON attendance(student_id);
CREATE INDEX idx_grades_student ON grades(student_id);
CREATE INDEX idx_notifications_parent ON notifications(parent_id);
CREATE INDEX idx_parentstudents ON parent_students(parent_id, student_id);
```

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    services:
      postgres:
        image: postgres:15-alpine
        env:
          POSTGRES_DB: school_hub_test
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5

    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost/school_hub_test
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Railway
        run: |
          npm install -g railway
          railway link ${{ secrets.RAILWAY_PROJECT_ID }}
          railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

## 📈 Monitoring & Logging

### Application Logging
```bash
npm install winston pino
```

```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Error Tracking
- Integrate Sentry
- Setup error alerts
- Monitor API response times

### Database Monitoring
- Monitor query performance
- Setup alerts for slow queries
- Track connection pool usage

## 🔄 Backup & Recovery

### PostgreSQL Backups

```bash
# Daily backup script
#!/bin/bash
BACKUP_DIR="/backups/postgres"
DATE=$(date +%Y%m%d_%H%M%S)

pg_dump school_hub > $BACKUP_DIR/school_hub_$DATE.sql

# Keep only last 30 days
find $BACKUP_DIR -mtime +30 -delete
```

### Restore from Backup
```bash
psql school_hub < school_hub_backup.sql
```

## 🚨 Post-Deployment Checklist

- [ ] Verify database connection
- [ ] Test all API endpoints
- [ ] Check notification system
- [ ] Test QR code functionality
- [ ] Verify parent/teacher login
- [ ] Test bulk import
- [ ] Monitor error logs
- [ ] Check server performance
- [ ] Verify SSL certificate
- [ ] Test email notifications (if added)
- [ ] Load test with sample data
- [ ] Monitor system resources

## 📞 Troubleshooting

### Database Connection Failed
```bash
# Test connection
psql postgresql://user:pass@host:5432/database

# Check environment variable
echo $DATABASE_URL
```

### High Memory Usage
```bash
# Check Node.js process
ps aux | grep node

# Increase memory (if on old server)
node --max-old-space-size=2048 src/server/index.ts
```

### Slow API Responses
```bash
# Enable query logging
SET log_duration = on;
SET log_statement = 'all';

# Check indexes
\d+ table_name
```

### SSL Certificate Issues
```bash
# Verify certificate
openssl s_client -connect yourdomain.com:443

# Check expiration
openssl x509 -in cert.pem -text -noout
```

## 📱 Future Enhancements

1. **Caching**
   - Redis for session management
   - Cache frequently accessed data

2. **Real-time Updates**
   - WebSockets instead of polling
   - Server-Sent Events

3. **Search**
   - Elasticsearch integration
   - Full-text search

4. **Analytics**
   - Google Analytics
   - Custom analytics dashboard

5. **CDN**
   - CloudFront/Cloudflare
   - Static asset caching

## 💰 Cost Estimation (Monthly)

| Service | Railway | Render | AWS | Price |
|---------|---------|--------|-----|-------|
| Database | $15-50 | $7-200 | $30-100 | Varies |
| Backend | $5-50 | $7-100 | $20-200 | Varies |
| Frontend | Free | Free | $3-20 | Varies |
| **Total** | **$20-100** | **$14-300** | **$53-320** | **Varies** |

*Prices vary based on traffic and resource usage*

---

**Choose the deployment option that best fits your needs!** 🚀

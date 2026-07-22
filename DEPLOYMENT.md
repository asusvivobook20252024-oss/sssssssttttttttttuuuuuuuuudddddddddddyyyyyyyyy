# StudyZenith Deployment Guide

## Production Deployment

### Server Requirements
- Ubuntu 20.04+ or similar Linux VPS
- 2GB+ RAM minimum (4GB recommended)
- Node.js 18+, MySQL 8+, Nginx

### Step 1: Server Setup

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs mysql-server nginx

# Install PM2
sudo npm install -g pm2
```

### Step 2: Deploy Code

```bash
git clone <your-repo> /var/www/studyzenith
cd /var/www/studyzenith
npm run install:all
```

### Step 3: Production Environment

```bash
cp .env.example .env
# Edit .env with production values:
# NODE_ENV=production
# DB_PASSWORD=strong_password
# JWT_SECRET=very_long_random_string
# FRONTEND_URL=https://yourdomain.com
# ADMIN_URL=https://admin.yourdomain.com
```

### Step 4: Database

```bash
mysql -u root -p < studyzenith.sql
npm run seed
```

### Step 5: Build Frontend Apps

```bash
cd frontend && npm run build
cd ../admin && npm run build
```

### Step 6: Start with PM2

```bash
pm2 start backend/server.js --name sz-api
pm2 start npm --name sz-frontend -- run start --prefix frontend
pm2 start npm --name sz-admin -- run start --prefix admin
pm2 save
pm2 startup
```

### Step 7: Nginx Configuration

```nginx
# /etc/nginx/sites-available/studyzenith

server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

server {
    listen 443 ssl http2;
    server_name admin.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
    }
}

server {
    listen 443 ssl http2;
    server_name api.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    client_max_body_size 500M;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Step 8: SSL with Certbot

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d admin.yourdomain.com -d api.yourdomain.com
```

### Backup Strategy

```bash
# Daily database backup cron
0 2 * * * mysqldump -u root -p studyzenith > /backups/sz_$(date +\%Y\%m\%d).sql

# Backup uploads folder
0 3 * * * tar -czf /backups/uploads_$(date +\%Y\%m\%d).tar.gz /var/www/studyzenith/uploads
```

---

Designed & Developed by Rajeev Kumar — StudyZenith

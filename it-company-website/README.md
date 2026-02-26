# Professional IT Company Website

This is a modern, high-performance IT company website with a Node.js (Express) backend, MongoDB database, and a glassmorphic Vanilla HTML/CSS/JS frontend.

## Features
- **Frontend**: Modern Dark Theme, vibrant neon accents, glassmorphism UI, smooth scroll animations.
- **Backend**: Node.js & Express API.
- **Database**: MongoDB integrated Contact/Feedback Form.

---

## Local Deployment Guide

### Prerequisites
- **Node.js**: Install from [nodejs.org](https://nodejs.org/)
- **MongoDB**: Install MongoDB locally or use a cloud solution like MongoDB Atlas.

### Steps to Run Locally
1. Open a terminal in the project directory.
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add your MongoDB connection string:
   ```env
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/it-company
   ```
4. Start the server (Using node or nodemon):
   ```bash
   node server.js
   ```
5. Visit `http://localhost:3000` in your web browser.

---

## Ubuntu Server Deployment Guide

This section covers deploying the application on a fresh Ubuntu Server setup using PM2 (for keeping the Node app alive) and Nginx (as a reverse proxy).

### 1. Initial Server Setup
Update your system and install necessary packages:
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install curl git ufw nginx -y
```

### 2. Install Node.js & MongoDB
**Install Node.js (v20):**
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

**Install MongoDB:**
```bash
sudo apt-get install gnupg curl -y
curl -fsSL https://pgp.mongodb.com/server-7.0.asc | sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start and enable the service to run on boot:
sudo systemctl start mongod
sudo systemctl enable mongod
```

### 3. Setup Project & PM2
Navigate to the desired deployment directory and clone/copy your code here. Assuming `/var/www/it-company-website`:
```bash
mkdir -p /var/www/it-company-website
cd /var/www/it-company-website

# (Copy your files or clone repo here)

# Install node modules
npm install

# Set up environment variables
nano .env  # Add PORT=3000 and MONGO_URI
```

Install PM2 globally and start the application:
```bash
sudo npm install -g pm2
pm2 start server.js --name "it-website"
pm2 startup
pm2 save
```

### 4. Configure Nginx
Create an Nginx configuration file to point traffic from Port 80 to Port 3000:
```bash
sudo nano /etc/nginx/sites-available/it-website
```

Paste the following configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com; # Replace with your IP or Domain

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site, test the syntax, and restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/it-website /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 5. Secure with SSL (Optional but Highly Recommended)
If utilizing a domain name, use Certbot to provision free SSL certificates via Let's Encrypt:
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```
Follow the wizard prompts, and your site will be fully secured online!

# 🎯 Quick Start Guide - Deploy in 30 Minutes

**Right now, your website is 100% complete and ready to deploy.**

---

## ⚡ 30-Minute Deployment Path

### Step 1: Choose Your Platform (2 minutes)

Pick ONE:

- **Vercel** (Easiest - ⭐ Recommended)
- **Docker** (Flexible)
- **VPS** (Full control)

### Step 2: Prepare (5 minutes)

1. Push to GitHub (if not already done)
2. Generate NextAuth secret:
   ```bash
   openssl rand -base64 32
   ```
3. Have database URL ready (PostgreSQL URL for production)

### Step 3: Deploy (10-15 minutes)

Follow steps for your chosen platform below.

### Step 4: Verify (5 minutes)

- Visit your live site
- Click through pages
- Test on mobile
- Check console for errors

---

## 🚀 VERCEL DEPLOYMENT (⭐ RECOMMENDED - 5 MIN)

### Prerequisites

- GitHub account with code pushed
- Vercel account (free at vercel.com)

### Steps

1. **Connect Repository**
   - Go to vercel.com
   - Click "Add New Project"
   - Select your GitHub repo
   - Click "Import"

2. **Configure Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add these variables:
     ```
     DATABASE_URL=<your-postgresql-url>
     NEXTAUTH_SECRET=<generated-above>
     NEXTAUTH_URL=https://your-domain.vercel.app
     ```

3. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Get live URL

4. **Custom Domain (Optional)**
   - Go to Settings → Domains
   - Add your custom domain
   - Update DNS records as shown
   - Done!

**Result:** Live website in ~5 minutes with automatic deployments.

---

## 🐳 DOCKER DEPLOYMENT (15 MIN)

### Prerequisites

- Docker installed
- Docker Hub account (or private registry)

### Steps

1. **Build Image**

   ```bash
   docker build -t oriva:latest .
   docker tag oriva:latest username/oriva:latest
   docker push username/oriva:latest
   ```

2. **Create Environment File**

   ```bash
   cp .env.example .env.production
   # Edit .env.production with production values
   ```

3. **Run Container**

   ```bash
   docker run -d \
     -p 3000:3000 \
     --env-file .env.production \
     --name oriva \
     username/oriva:latest
   ```

4. **Set Up Reverse Proxy (Nginx)**

   ```
   server {
     server_name yourdomain.com;
     listen 80;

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

5. **Enable SSL (Let's Encrypt)**
   ```bash
   certbot --nginx -d yourdomain.com
   ```

**Result:** Live website in ~15 minutes on your server.

---

## 💻 VPS DEPLOYMENT (30 MIN)

### Prerequisites

- VPS (DigitalOcean, Linode, AWS, etc.)
- SSH access to server
- Domain name

### Steps

1. **Update Server**

   ```bash
   ssh root@your-server
   apt update && apt upgrade -y
   ```

2. **Install Dependencies**

   ```bash
   # Node.js
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   apt install -y nodejs

   # PM2 (process manager)
   npm install -g pm2

   # PostgreSQL
   apt install -y postgresql postgresql-contrib
   ```

3. **Create Database**

   ```bash
   sudo -u postgres psql
   CREATE DATABASE oriva;
   CREATE USER oriva WITH PASSWORD 'your-secure-password';
   GRANT ALL PRIVILEGES ON DATABASE oriva TO oriva;
   \q
   ```

4. **Clone & Setup Application**

   ```bash
   cd /home
   git clone <your-repo-url> oriva
   cd oriva
   npm install
   npm run build
   ```

5. **Set Environment Variables**

   ```bash
   cat > .env.production << EOF
   DATABASE_URL="postgresql://oriva:password@localhost:5432/oriva"
   NEXTAUTH_SECRET="your-secret-here"
   NEXTAUTH_URL="https://yourdomain.com"
   EOF
   ```

6. **Run with PM2**

   ```bash
   pm2 start npm --name "oriva" -- start
   pm2 save
   pm2 startup
   ```

7. **Setup Nginx**

   ```bash
   apt install -y nginx
   sudo tee /etc/nginx/sites-available/default > /dev/null << EOF
   server {
     server_name yourdomain.com;
     listen 80;

     location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade \$http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host \$host;
     }
   }
   EOF
   ```

8. **Enable SSL**

   ```bash
   apt install -y certbot python3-certbot-nginx
   certbot --nginx -d yourdomain.com
   ```

9. **Verify**
   ```bash
   systemctl restart nginx
   pm2 status
   ```

**Result:** Live website in ~30 minutes on your VPS.

---

## ✅ Verify Your Deployment

After deploying, check:

### 1. Homepage Loads

- [ ] Visit your domain
- [ ] Hero section displays
- [ ] Categories visible
- [ ] Products showing

### 2. Products Page Works

- [ ] Click "Products" nav item
- [ ] Page loads with products
- [ ] Filters work
- [ ] Sorting works
- [ ] Grid is responsive

### 3. Product Detail Works

- [ ] Click on a product
- [ ] Full details load
- [ ] Images show
- [ ] Colors selectable
- [ ] Add to cart works

### 4. Responsive Design

- [ ] Desktop: Full layout
- [ ] Tablet: 2-3 column grid
- [ ] Mobile (320px): 1 column, buttons stack
- [ ] All text readable
- [ ] No horizontal scrolling

### 5. No Errors

- [ ] Open browser console (F12)
- [ ] No red errors
- [ ] No warnings
- [ ] Performance good

---

## 🔍 Monitor After Deployment

### First 24 Hours

- Check error logs regularly
- Monitor response times
- Test all main workflows
- Be ready to roll back if needed

### Week 1

- Monitor database performance
- Check API response times
- Gather user feedback
- Fix any issues

### Ongoing

- Set up error tracking (Sentry)
- Monitor database backups
- Plan feature updates
- Keep dependencies updated

---

## 🆘 Troubleshooting

### Page shows 500 error

1. Check database connection
2. Verify environment variables
3. Check server logs
4. Verify migrations ran

### Images not loading

1. Check image paths
2. Verify public folder deployed
3. Check Tailwind CSS loaded
4. Clear browser cache

### Products not showing

1. Verify database seeded: `node scripts/seed.js`
2. Check API: `GET /api/products`
3. Verify database connection
4. Check console for errors

### Deployment fails

1. Check Node.js version matches (18+)
2. Verify npm install succeeded
3. Check build logs for errors
4. Try clean install: `rm -rf node_modules && npm install`

---

## 📞 Documentation

If you get stuck, these files have more info:

- **DEPLOYMENT_GUIDE.md** - Detailed deployment instructions
- **FINAL_CHECKLIST.md** - Pre-deployment verification list
- **REDESIGN_COMPLETE.md** - Technical implementation details
- **PROJECT_SUMMARY.md** - Project overview

---

## 🎉 You're All Set!

Your website is ready. Choose a platform and deploy now!

**Vercel?** → 5 minutes  
**Docker?** → 15 minutes  
**VPS?** → 30 minutes

**Next Step:** Pick your platform above and follow the steps.

**Questions?** Check the detailed guides or troubleshooting section above.

---

**Created:** March 7, 2025  
**Status:** Ready for Deployment ✅

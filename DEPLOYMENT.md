# Server Deployment Guide

> Maintenance reference for the Contabo VPS hosting TenderGyan, Kadinnova, and Arvillium.

---

## Server Details

| Item | Value |
|------|-------|
| Provider | Contabo VPS |
| OS | Ubuntu 22.04 / 24.04 |
| Public IP | 62.72.41.251 |
| SSH access | `ssh root@62.72.41.251` |

---

## Deployed Websites

| Website | Domain | Direct URL | Tech Stack | Files on Server |
|---------|--------|------------|------------|-----------------|
| TenderGyan | tendergyan.com, tendergyan.ai | http://tendergyan.com | Static HTML + Flask (Python) | `/root/website` (static), Flask app at port `5000` |
| Kadinnova | kadinnova.com | http://kadinnova.com | Static HTML | `/root/kadinnova` |
| Arvillium | *(no domain yet)* | http://62.72.41.251:8080 | Next.js (Node.js) | `/var/www/arviws` |

---

## Deployment Architecture

```
Internet
   │
   ▼
Nginx (port 80 / 8080)
   ├── tendergyan.com / 62.72.41.251  ──► Static files at /root/website
   │                                  ──► /app/* proxied to Flask (port 5000)
   ├── kadinnova.com                  ──► Static files at /root/kadinnova
   └── :8080                          ──► Proxy to Next.js (port 3000)
                                              managed by PM2
```

---

## Installed Software

| Software | Purpose | Check version |
|----------|---------|---------------|
| Nginx | Web server / reverse proxy | `nginx -v` |
| Node.js 20 LTS | Runs Next.js (Arvillium) | `node -v` |
| npm | Package manager | `npm -v` |
| PM2 | Process manager for Next.js | `pm2 -v` |
| Git | Code deployment | `git -v` |
| Python / Flask | TenderGyan backend | `python3 -v` |

---

## Nginx

### Config file locations

| File | Controls |
|------|----------|
| `/etc/nginx/conf.d/tg.conf` | TenderGyan + Kadinnova |
| `/etc/nginx/sites-enabled/arviws` | Arvillium |
| `/etc/nginx/nginx.conf` | Global Nginx settings |

### Editing a config

```bash
sudo nano /etc/nginx/conf.d/tg.conf        # TenderGyan / Kadinnova
sudo nano /etc/nginx/sites-enabled/arviws  # Arvillium
```

### After any config change — always test before restarting

```bash
sudo nginx -t                  # test config — must say "test is successful"
sudo systemctl restart nginx   # apply changes
sudo systemctl status nginx    # confirm it's running
```

---

## PM2 — Process Manager (Arvillium only)

PM2 keeps the Next.js app alive and restarts it automatically on server reboot.

### Common commands

```bash
pm2 list                        # see all running apps + status
pm2 restart arviws              # restart Arvillium
pm2 stop arviws                 # stop Arvillium
pm2 start arviws                # start Arvillium
pm2 logs arviws --lines 50      # view recent logs
pm2 monit                       # live CPU / memory monitor
```

---

## Deploying Code Changes — Arvillium

When you change code locally (`/mnt/d/RND/arviws` on your Windows machine), follow these steps:

### Step 1 — Push files to server (run on your local machine)

```bash
rsync -avz --exclude node_modules --exclude .next \
  /mnt/d/RND/arviws/ root@62.72.41.251:/var/www/arviws/
```

### Step 2 — Build and restart (run on the server)

```bash
ssh root@62.72.41.251
cd /var/www/arviws

npm install          # only needed if you changed package.json
npm run build        # always required after any code change
pm2 restart arviws
```

### Step 3 — Verify

```bash
curl http://localhost:3000       # should return HTML
pm2 list                        # status should be "online", restarts should not be climbing
```

---

## Adding a Domain for Arvillium (when ready)

1. Point your domain's DNS **A record** to `62.72.41.251`
2. Edit the Nginx config:

```bash
sudo nano /etc/nginx/sites-enabled/arviws
```

Replace contents with:

```nginx
server {
    listen 80;
    server_name arvillium.com www.arvillium.com;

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

3. Test and restart Nginx:

```bash
sudo nginx -t && sudo systemctl restart nginx
```

4. Install SSL (free, auto-renews):

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d arvillium.com -d www.arvillium.com
```

---

## Troubleshooting

| Symptom | Likely cause | Fix |
|---------|-------------|-----|
| `502 Bad Gateway` | Next.js app not running | `pm2 restart arviws`, check `pm2 logs arviws` |
| `pm2 list` shows high restart count | App crashing — usually missing build | `npm run build` then `pm2 restart arviws` |
| Nginx won't restart | Config syntax error | `sudo nginx -t` to find the line |
| Site not loading after code change | Forgot to build | `npm run build && pm2 restart arviws` |
| Changes not reflected on site | Old PM2 process | `pm2 restart arviws` |
| Server reboot — Arvillium down | PM2 startup not set | `pm2 startup` then `pm2 save` |

---

## Quick Reference — SSH & Common Tasks

```bash
# SSH into server
ssh root@62.72.41.251

# Check all running services
pm2 list
sudo systemctl status nginx

# Restart everything
pm2 restart arviws
sudo systemctl restart nginx

# View Nginx error log
sudo tail -f /var/log/nginx/error.log

# View Nginx access log
sudo tail -f /var/log/nginx/access.log

# Check disk space
df -h

# Check memory
free -h
```

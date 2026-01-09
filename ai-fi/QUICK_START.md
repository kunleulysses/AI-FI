# AI-Fi Quick Start: 1-Week Launch Plan

Choose your deployment path and get to market in 1 week.

## Deployment Options Comparison

| Factor | VPS (Option A) | GCP Cloud (Option B) |
|--------|----------------|----------------------|
| **Setup Time** | 4-6 hours | 6-8 hours |
| **Cost** | $10-30/mo | $20-30/mo |
| **Scalability** | Manual | Automatic |
| **Maintenance** | You manage | Google manages |
| **Best For** | Getting started fast | Long-term growth |

## Recommended Path: Start with VPS, Migrate Later

**Week 1: VPS Launch** → Get first customers
**Month 3+: GCP Migration** → Scale up

## Weekend Launch Schedule

### **Friday Evening (2-3 hours)**
```bash
# 1. Set up database
# See: DEPLOYMENT_VPS.md Step 1-3
sudo apt install postgresql
# Create database & schema

# 2. Install dependencies
cd /opt/featherweight/FlappyJournal
npm install pg bcrypt jsonwebtoken
```

### **Saturday Morning (3-4 hours)**
```bash
# 3. Update backend with database
# Connect profile API to PostgreSQL
# Wire up auth system

# 4. Set up nginx + SSL
sudo apt install nginx certbot
sudo certbot --nginx -d yourdomain.com
```

### **Saturday Afternoon (2-3 hours)**
```bash
# 5. Deploy frontend
cd client/ai-fi
npm run build

# 6. Set up PM2
pm2 start server/index.cjs --name ai-fi
pm2 save
```

### **Sunday (3-4 hours)**
```bash
# 7. Add Stripe integration
npm install stripe
# Configure payment endpoints

# 8. Testing
# - Create test account
# - Process test payment
# - Verify all flows

# 9. Launch! 🚀
```

## Post-Launch Checklist

**Week 1:**
- [ ] Get 1 paying customer
- [ ] Set up customer support email
- [ ] Create simple docs/FAQ

**Week 2-4:**
- [ ] Wire up 2-3 core AI engines
- [ ] Add analytics (PostHog/GA)
- [ ] Get to 5 customers

**Month 2:**
- [ ] Full AI engine integration
- [ ] Customer feedback iteration
- [ ] Prepare for scaling

**Month 3+:**
- [ ] Migrate to GCP Cloud Run (if needed)
- [ ] Hire first support person
- [ ] Scale to $10k MRR

## Critical Files to Update

1. **`ai-fi/api/profile-router.cjs`** - Replace in-memory storage with PostgreSQL
2. **`ai-fi/api/router.cjs`** - Add auth middleware
3. **`server/index.cjs`** - Add Stripe webhook endpoint
4. **`.env`** - Add all production secrets

## Need Help?

1. **Database Issues:** Check PostgreSQL logs with `sudo journalctl -u postgresql`
2. **Nginx Issues:** Test config with `sudo nginx -t`
3. **SSL Issues:** Check certbot logs `sudo certbot certificates`
4. **Backend Issues:** Check PM2 logs `pm2 logs ai-fi`

## Key Metrics to Track

- **Signups:** How many trial starts
- **Conversions:** Trial → Paid %
- **Churn:** Monthly cancellation rate
- **MRR:** Monthly recurring revenue

Track these from Day 1 - they determine your valuation!

## When to Switch to GCP Cloud

Switch when you hit:
- 50+ customers
- $25k+ MRR
- Need auto-scaling
- Want managed infrastructure

Use `DEPLOYMENT_GCP.md` for migration guide.

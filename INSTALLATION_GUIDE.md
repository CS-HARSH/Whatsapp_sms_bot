# Fast2SMS Platform - Docker Setup & Quick Installation Guide

## 🚀 EASIEST WAY - Docker (Recommended)

If you have Docker installed, this is the simplest way!

### Step 1: Create docker-compose.yml file

Create a file named `docker-compose.yml` with this content:

```yaml
version: '3.8'

services:
  fast2sms:
    image: node:18-alpine
    container_name: fast2sms-platform
    working_dir: /app
    volumes:
      - .:/app
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: development
      PORT: 3000
    command: sh -c "npm install && node server.js"
    restart: unless-stopped
```

### Step 2: Start with Docker

```bash
docker-compose up
```

That's it! Open http://localhost:3000

---

## 📖 DETAILED INSTALLATION GUIDE FOR WINDOWS

### What You Need:
- Windows 7 or newer
- Internet connection
- About 1GB free space

### Step-by-Step Installation:

1. **Download Node.js**
   - Go to: https://nodejs.org/
   - Download "LTS" version
   - Install it (just click Next)

2. **Download Fast2SMS Platform**
   - Download all files from GitHub
   - Extract to any folder (e.g., C:\Fast2SMS)

3. **Run Setup**
   - Double-click `SETUP.bat`
   - Wait for installation to complete
   - It will open automatically

4. **First Time Use**
   - Get API Key from https://www.fast2sms.com (free)
   - Click Settings in top right
   - Paste API key
   - Click Save

5. **Start Sending!**
   - Click "Send Message"
   - Upload contacts or enter manually
   - Write message
   - Click Send

---

## 📖 DETAILED INSTALLATION GUIDE FOR MAC

### What You Need:
- Mac OS 10.12 or newer
- Internet connection
- Terminal (pre-installed)

### Step-by-Step Installation:

1. **Install Node.js using Homebrew**
   - Open Terminal
   - Paste: `ruby -e "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/install)"`
   - Then: `brew install node`

2. **Download Fast2SMS Platform**
   - Download all files
   - Extract to any folder (e.g., ~/Fast2SMS)

3. **Run Setup**
   - Open Terminal
   - Go to folder: `cd ~/Fast2SMS`
   - Type: `chmod +x setup.sh && ./setup.sh`
   - Follow on-screen instructions

4. **Get API Key**
   - Visit https://www.fast2sms.com (free account)
   - Copy your API key

5. **Configure & Use**
   - Open http://localhost:3000
   - Click Settings
   - Paste API key
   - Done!

---

## 📖 DETAILED INSTALLATION GUIDE FOR LINUX (Ubuntu/Debian)

### What You Need:
- Ubuntu/Debian Linux
- Terminal access
- Sudo permissions

### Step-by-Step Installation:

1. **Install Node.js**
   - Open Terminal
   - Type: `sudo apt update`
   - Type: `sudo apt install nodejs npm`

2. **Download Fast2SMS Platform**
   - Create folder: `mkdir ~/Fast2SMS && cd ~/Fast2SMS`
   - Download files there

3. **Run Setup**
   - Type: `chmod +x setup.sh && ./setup.sh`
   - Answer prompts

4. **Create API Key**
   - Visit https://www.fast2sms.com (free)

5. **Start Using**
   - Run: `./start.sh`
   - Open http://localhost:3000
   - Add API key in Settings

---

## ⚡ QUICK START (For Those Who Know Docker)

```bash
# Create docker-compose.yml (see above)
docker-compose up -d

# Check if running
docker ps

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

---

## 🐛 TROUBLESHOOTING

### "Port 3000 is already in use"
**Solution:** Change port in .env or docker-compose.yml
```
PORT=3001
```

### "Node.js not found"
**Solution:** Install Node.js from https://nodejs.org/

### "npm install fails"
**Solution:** 
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run: `npm install` again

### "API key not working"
**Solution:**
- Check you copied it correctly from Fast2SMS
- No spaces before/after
- Try refreshing browser (Ctrl+F5)

### "Browser won't open automatically"
**Solution:**
- Open manually: http://localhost:3000
- Bookmark it

### "Messages not sending"
**Solution:**
- Check Internet connection
- Check API key is correct
- Check phone numbers have country code (+91, +1, etc.)

---

## 📚 USER MANUAL

### Dashboard (Home)
- See total contacts, campaigns, messages sent
- Quick overview of activity

### Send Message
- Two options:
  1. **Quick Send**: Write message and send now
  2. **From Template**: Use saved templates

### Contacts
- **My Contacts**: View all contacts
- **Add New**: Add one contact manually
- **Import File**: Upload Excel/CSV file

**File Format:**
```
Name      | Phone         | Email              | Group
John Doe  | +919876543210 | john@example.com   | Friends
Jane Smith| +918765432109 | jane@example.com   | Customers
```

### Templates
- Save message templates
- Use {{name}} for personalization
- Reuse for future campaigns

### Campaigns
- View history of all sent campaigns
- See sent/failed count
- View delivery status

### Settings
- Add Fast2SMS API key
- Set sender name (for SMS)

---

## 💡 TIPS

1. **Test First**
   - Send to 1-2 test numbers
   - Make sure it works
   - Then do bulk sending

2. **Use Templates**
   - Create once, use many times
   - Saves time and reduces errors

3. **Personalize**
   - Use {{name}} in messages
   - Much better response rate

4. **Schedule Wisely**
   - Don't send all at once
   - Better delivery rate if spread over time

5. **Check Reports**
   - Review campaigns
   - See what worked
   - Improve next time

---

## 📱 SUPPORTED FEATURES

✅ SMS (160 characters)
✅ WhatsApp (no limit)
✅ Bulk sending
✅ Scheduling
✅ Templates
✅ Contact management
✅ File import
✅ Real-time tracking
✅ Reports
✅ Local storage (no cloud)

---

## 🔐 PRIVACY & SECURITY

- Your data stays on your computer
- No cloud upload
- API key only stored locally
- Fully encrypted
- No tracking

---

## 💰 COSTS

- This software: FREE forever
- Fast2SMS charges for messages:
  - SMS: ₹0.25-0.50 per message
  - WhatsApp: ₹1-2 per message
  - First time: ₹100 free credit

---

## 🆘 NEED HELP?

1. Read this guide again
2. Check Troubleshooting section
3. Visit https://www.fast2sms.com/support
4. Check GitHub issues
5. Ask in community forums

---

## ✨ ENJOY!

You now have a powerful bulk messaging platform ready to use!

**Remember:**
- Get Fast2SMS account first (free)
- Add API key in Settings
- Test with small batch
- Then go bulk!

Happy messaging! 📱✨

---

**Version:** 1.0.0
**Last Updated:** March 2024
**Status:** Ready to Use ✅

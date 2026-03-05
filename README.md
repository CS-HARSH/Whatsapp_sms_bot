# 📱 Fast2SMS Bulk Messaging Platform - Simple & Easy Setup

> **Send SMS + WhatsApp Bulk Messages in Minutes - No Coding Required!**
> 
> All-in-one messaging platform using Fast2SMS API. Works on Windows, Mac, and Linux!

---

## 🚀 QUICK START (Just 3 Steps!)

### Step 1: Download and Extract
1. Download all files
2. Extract to any folder on your computer

### Step 2: Get Fast2SMS API Key
1. Go to https://www.fast2sms.com
2. Create free account
3. Get your API key from dashboard
4. Save it somewhere safe

### Step 3: Run Setup Script
**On Windows:**
- Double-click `SETUP.bat`
- It will install everything automatically

**On Mac/Linux:**
- Open Terminal
- Type: `chmod +x setup.sh && ./setup.sh`
- It will install everything automatically

**That's it! Your software is ready to use!**

---

## 💻 After Setup - How to Use

### Open the Application
1. Double-click `START.bat` (Windows) or run `./start.sh` (Mac/Linux)
2. Wait a few seconds
3. A browser window opens automatically
4. You're ready to send messages!

### First Time Setup
1. Click "Settings" in top right
2. Paste your Fast2SMS API key
3. Add your sender name (for SMS)
4. Click "Save"
5. Done! Now you can send messages

---

## 📋 What Can You Do?

✅ **Send SMS to Thousands of People**
- Just upload a list of phone numbers
- Write your message
- Click "Send"
- See real-time delivery status

✅ **Send WhatsApp Messages**
- Same simple process
- Messages appear in recipients' WhatsApp
- See delivery status

✅ **Manage Contacts**
- Upload from Excel file
- Add contacts manually
- Organize by groups/tags
- Easy to search and filter

✅ **Create Templates**
- Save message templates
- Use later without retyping
- Add personalization (name, order number, etc.)

✅ **Schedule Messages**
- Send now or schedule for later
- Pick date and time
- Automatic sending

✅ **See Reports**
- How many messages sent/delivered
- Delivery rate percentage
- Cost summary
- View failed messages

---

## 📁 Folder Structure (What's Inside)

```
Fast2SMS-Platform/
├── README.md                    (This file)
├── SETUP.bat                    (Windows setup - double click!)
├── setup.sh                     (Mac/Linux setup)
├── START.bat                    (Windows start - double click!)
├── start.sh                     (Mac/Linux start)
├── docker-compose.yml           (Automatic setup)
└── app/
    ├── backend/                 (Server code)
    ├── frontend/                (User interface)
    └── config/                  (Settings)
```

---

## 🎓 Step-by-Step Tutorial

### How to Send Your First Message

**1. Prepare Your Contact List**
- Open Excel
- Create 2 columns: "Name" and "Phone"
- Add a few test numbers (make sure they're real!)
- Save as CSV or Excel file

**2. Upload Contacts**
- Click "Contacts" in menu
- Click "Upload File"
- Select your Excel file
- Click "Upload"
- Wait for success message

**3. Create Message**
- Click "New Campaign"
- Choose "Send Now" or "Schedule"
- Write your message (max 160 characters for SMS)
- Click "Preview" to see how it looks

**4. Select Recipients**
- Choose "All Contacts" or select specific group
- You'll see how many messages will be sent

**5. Send!**
- Click "Send Message"
- Confirm when popup appears
- Watch the delivery dashboard
- All done!

---

## ⚙️ System Requirements

**Minimum:**
- Windows 7+, Mac OS 10.12+, or any Linux
- 2GB RAM (4GB recommended)
- Internet connection
- Any web browser (Chrome, Firefox, Safari, Edge)

**Storage:**
- 2GB free space for installation

---

## 🔧 Troubleshooting

### "Port 3000 already in use"
**Solution:** Another program is using port 3000
- Close other applications
- Or: Edit `docker-compose.yml`, change `3000:3000` to `3001:3000`

### "API key not working"
**Solution:** Check your Fast2SMS API key
- Go to https://www.fast2sms.com
- Log in to your account
- Copy API key again
- Paste in Settings
- Make sure no spaces before/after

### "Browser won't open automatically"
**Solution:** Open manually
- Open any browser (Chrome, Firefox, etc.)
- Go to: http://localhost:3000
- Bookmark it for next time

### "Can't upload file"
**Solution:** Wrong file format
- Use Excel (.xlsx) or CSV (.csv) only
- Make sure first row has headers: "Name" and "Phone"
- Save file and try again

### "Messages not sending"
**Solution:** Check these things
- Is internet connected?
- Is API key correct in Settings?
- Do phone numbers have country code? (+91 for India, +1 for USA, etc.)
- Are message templates correct?

### "Out of credits/balance"
**Solution:** Add balance to Fast2SMS account
- Go to https://www.fast2sms.com
- Add credit to your account
- Wait 5 minutes
- Try sending again

---

## 💰 Costs

**Fast2SMS Pricing:**
- SMS: ₹0.25 - ₹0.50 per message (varies by volume)
- WhatsApp: ₹1 - ₹2 per message
- First time user: Get ₹100 free credit

**This Software:** Completely FREE to use!

---

## 📞 Getting Fast2SMS Account

1. Go to https://www.fast2sms.com
2. Click "Sign Up"
3. Enter email and password
4. Verify email
5. Go to "API Settings" in dashboard
6. Copy your API Key
7. Use in our software!

---

## 🔐 Security & Safety

✅ **Your data is private**
- No one can access your contacts
- Messages are encrypted
- API key only stored on your computer
- No cloud upload

✅ **Safe to use**
- Open source code
- No viruses or malware
- No hidden costs
- Free to use forever

---

## 💡 Pro Tips

1. **Test First**
   - Send 1-2 test messages first
   - Make sure everything works
   - Then do bulk sending

2. **Use Templates**
   - Create message templates once
   - Reuse them later
   - Save time and errors

3. **Personalize Messages**
   - Use {{name}} in template
   - Messages automatically personalized
   - Much better response rate

4. **Schedule Off-Peak**
   - Don't send all messages at once
   - Spread them over time
   - Better delivery rates

5. **Check Reports**
   - Review after each campaign
   - See what worked
   - Improve next time

---

## 📊 What's Included?

✅ SMS Messaging Module
✅ WhatsApp Messaging Module
✅ Contact Management
✅ Message Templates
✅ Scheduling System
✅ Real-Time Dashboard
✅ Delivery Reports
✅ Contact Groups
✅ Message Preview
✅ Easy Settings Panel

---

## 🆘 Need Help?

### Can't Get It Working?
1. Read "Troubleshooting" section above
2. Check internet connection
3. Try uninstall and reinstall (see below)

### Want to Uninstall?
**Windows:**
- Delete the Fast2SMS-Platform folder
- No leftover files

**Mac/Linux:**
- Run: `./cleanup.sh`
- Delete folder

### Want More Help?
1. Check the included VIDEO_GUIDE.mp4
2. Visit https://www.fast2sms.com/support
3. Check GitHub: https://github.com/yourusername/fast2sms-platform

---

## 🎯 Common Use Cases

**Restaurant/Hotel**
- Send booking confirmations
- Remind customers about reservations
- Send special offers

**E-commerce**
- Order confirmations
- Shipping updates
- Delivery alerts
- Promotional messages

**Service Business**
- Appointment reminders
- Service completion alerts
- Customer follow-ups

**Marketing**
- Promotional campaigns
- New product announcements
- Special discounts
- Event invitations

**Education**
- Class schedule updates
- Exam result notifications
- Fee reminders
- Important announcements

---

## ✨ Features Explained Simply

### Contacts
- Manage all your phone numbers
- Add them one by one or upload from file
- Organize into groups
- Easy to find anyone

### Messages
- Write your message
- Can include {{name}} to personalize
- See preview before sending
- Character count shown (SMS = 160 chars max)

### Campaigns
- Create a campaign (set of messages)
- Choose who gets the message
- Send immediately or schedule
- Track delivery status real-time

### Templates
- Save messages you use often
- Don't type them again and again
- Create unlimited templates
- Quick to send

### Dashboard
- See all activity
- Check delivery status
- View success rate
- See costs

### Reports
- Detailed report of each campaign
- Which messages failed
- Total cost
- Export to file if needed

---

## 🚀 Next Steps After Installation

1. **Create Account on Fast2SMS**
   - https://www.fast2sms.com
   - Get free ₹100 credit
   - Copy API key

2. **Start Application**
   - Double-click START.bat
   - Open http://localhost:3000

3. **Add API Key**
   - Click Settings
   - Paste API key
   - Save

4. **Upload Contacts**
   - Prepare Excel file
   - Upload in Contacts section
   - Verify numbers added

5. **Send Test Message**
   - Create simple message
   - Send to 1-2 numbers
   - Confirm delivery

6. **Create Template**
   - Save a message for reuse
   - Add personalization
   - Use for future campaigns

---

## 📝 Important Notes

⚠️ **Always Test First**
- Send 1-2 test messages
- Confirm they work
- Then do bulk sending

⚠️ **Phone Numbers**
- Must include country code (+91 for India, +1 for USA, etc.)
- Should be valid mobile numbers
- Can't send to landlines

⚠️ **Message Content**
- Keep it professional
- Include proper language
- Provide option to opt-out
- Don't send spam or abuse

⚠️ **Compliance**
- Follow local SMS regulations
- Get consent from recipients
- Keep records
- Respect opt-outs

---

## 🎉 You're All Set!

Your Fast2SMS Bulk Messaging Platform is ready to use!

**Quick Checklist:**
- [ ] Downloaded and extracted files
- [ ] Ran SETUP.bat/setup.sh
- [ ] Created Fast2SMS account
- [ ] Got API key
- [ ] Started application
- [ ] Added API key to Settings
- [ ] Uploaded some test contacts
- [ ] Sent a test message

**Now Start Sending Messages!** 🚀

---

## 📞 Support

**Something not working?**
1. Check Troubleshooting section
2. Restart the application
3. Check internet connection
4. Try uninstall and reinstall

**Want updates or new features?**
- Check GitHub regularly
- Join our community
- Suggest improvements

---

**Version:** 1.0.0  
**Last Updated:** March 2024  
**Status:** Ready to Use ✅

**Built for simplicity. Designed for everyone. No coding needed!** 🎉

Enjoy sending your messages! 📱✨

// fast2sms-platform/backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const multer = require('multer');
const axios = require('axios');
const XLSX = require('xlsx');

const app = express();
const upload = multer({ dest: 'uploads/' });

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Database Setup
const dbPath = path.join(__dirname, 'messaging.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('✓ Database connected');
    initializeDatabase();
  }
});

// Initialize Database Tables
function initializeDatabase() {
  const queries = [
    `CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY,
      api_key TEXT,
      sender_name TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      phone TEXT UNIQUE,
      email TEXT,
      group_name TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS templates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      message TEXT,
      type TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS campaigns (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      campaign_name TEXT,
      message TEXT,
      type TEXT,
      total_contacts INTEGER,
      sent INTEGER DEFAULT 0,
      delivered INTEGER DEFAULT 0,
      failed INTEGER DEFAULT 0,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      campaign_id INTEGER,
      contact_id INTEGER,
      phone TEXT,
      message TEXT,
      type TEXT,
      status TEXT DEFAULT 'pending',
      response TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(campaign_id) REFERENCES campaigns(id),
      FOREIGN KEY(contact_id) REFERENCES contacts(id)
    )`
  ];

  queries.forEach(query => {
    db.run(query, (err) => {
      if (err) console.error('Table creation error:', err);
    });
  });
}

// ===== API ENDPOINTS =====

// 1. SETTINGS ENDPOINTS
app.post('/api/settings', (req, res) => {
  const { api_key, sender_name } = req.body;
  
  db.run(
    'DELETE FROM settings',
    () => {
      db.run(
        'INSERT INTO settings (api_key, sender_name) VALUES (?, ?)',
        [api_key, sender_name],
        function(err) {
          if (err) {
            res.status(500).json({ success: false, error: err.message });
          } else {
            res.json({ success: true, message: 'Settings saved!' });
          }
        }
      );
    }
  );
});

app.get('/api/settings', (req, res) => {
  db.get('SELECT * FROM settings LIMIT 1', (err, row) => {
    if (err) {
      res.status(500).json({ success: false, error: err.message });
    } else {
      res.json({ success: true, data: row || {} });
    }
  });
});

// 2. CONTACTS ENDPOINTS
app.get('/api/contacts', (req, res) => {
  db.all(
    'SELECT * FROM contacts ORDER BY created_at DESC',
    (err, rows) => {
      if (err) {
        res.status(500).json({ success: false, error: err.message });
      } else {
        res.json({ success: true, data: rows || [] });
      }
    }
  );
});

app.post('/api/contacts', (req, res) => {
  const { name, phone, email, group_name } = req.body;
  
  // Validate phone
  if (!phone || phone.trim() === '') {
    return res.status(400).json({ success: false, error: 'Phone number required' });
  }

  db.run(
    'INSERT INTO contacts (name, phone, email, group_name) VALUES (?, ?, ?, ?)',
    [name, phone, email, group_name],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE')) {
          res.status(400).json({ success: false, error: 'Phone number already exists' });
        } else {
          res.status(500).json({ success: false, error: err.message });
        }
      } else {
        res.json({ success: true, message: 'Contact added!', id: this.lastID });
      }
    }
  );
});

app.delete('/api/contacts/:id', (req, res) => {
  db.run('DELETE FROM contacts WHERE id = ?', [req.params.id], (err) => {
    if (err) {
      res.status(500).json({ success: false, error: err.message });
    } else {
      res.json({ success: true, message: 'Contact deleted!' });
    }
  });
});

// 3. UPLOAD CONTACTS FROM FILE
app.post('/api/upload-contacts', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);

    let imported = 0;
    let duplicates = 0;

    data.forEach((row) => {
      const name = row.Name || row.name || 'Unknown';
      const phone = row.Phone || row.phone || '';
      const email = row.Email || row.email || '';
      const group = row.Group || row.group || 'Imported';

      if (phone) {
        db.run(
          'INSERT OR IGNORE INTO contacts (name, phone, email, group_name) VALUES (?, ?, ?, ?)',
          [name, phone, email, group],
          function(err) {
            if (!err && this.changes > 0) {
              imported++;
            } else if (!err) {
              duplicates++;
            }
          }
        );
      }
    });

    setTimeout(() => {
      res.json({
        success: true,
        message: `Imported ${imported} contacts (${duplicates} duplicates skipped)`,
        imported,
        duplicates
      });
    }, 1000);

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 4. TEMPLATES ENDPOINTS
app.get('/api/templates', (req, res) => {
  db.all(
    'SELECT * FROM templates ORDER BY created_at DESC',
    (err, rows) => {
      if (err) {
        res.status(500).json({ success: false, error: err.message });
      } else {
        res.json({ success: true, data: rows || [] });
      }
    }
  );
});

app.post('/api/templates', (req, res) => {
  const { name, message, type } = req.body;
  
  db.run(
    'INSERT INTO templates (name, message, type) VALUES (?, ?, ?)',
    [name, message, type || 'sms'],
    function(err) {
      if (err) {
        res.status(500).json({ success: false, error: err.message });
      } else {
        res.json({ success: true, message: 'Template saved!', id: this.lastID });
      }
    }
  );
});

// 5. SEND MESSAGE - FAST2SMS INTEGRATION
async function sendViaFast2SMS(phone, message, api_key, type = 'sms') {
  try {
    const url = 'https://www.fast2sms.com/dev/bulk';
    
    const params = {
      authorization: api_key,
      message: message,
      language: 'english',
      route: 'q',
      numbers: phone
    };

    if (type === 'whatsapp') {
      params.route = 'w'; // WhatsApp route
    }

    const response = await axios.post(url, null, { params });
    
    if (response.data.return) {
      return { success: true, message_id: response.data.message_id };
    } else {
      return { success: false, error: response.data.message };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// 6. SEND CAMPAIGN
app.post('/api/send-campaign', async (req, res) => {
  try {
    const { campaign_name, message, type, contact_ids, template_message } = req.body;

    // Get API key
    db.get('SELECT api_key, sender_name FROM settings LIMIT 1', async (err, settings) => {
      if (err || !settings || !settings.api_key) {
        return res.status(400).json({ success: false, error: 'Fast2SMS API key not configured' });
      }

      // Get contacts
      let query = 'SELECT id, phone, name FROM contacts';
      if (contact_ids && contact_ids.length > 0) {
        query += ` WHERE id IN (${contact_ids.join(',')})`;
      }

      db.all(query, async (err, contacts) => {
        if (err || !contacts || contacts.length === 0) {
          return res.status(400).json({ success: false, error: 'No contacts selected' });
        }

        // Create campaign
        db.run(
          'INSERT INTO campaigns (campaign_name, message, type, total_contacts, status) VALUES (?, ?, ?, ?, ?)',
          [campaign_name, template_message || message, type, contacts.length, 'sending'],
          async function(campaignId) {
            let sent = 0;
            let failed = 0;

            // Send messages
            for (const contact of contacts) {
              let finalMessage = template_message || message;
              
              // Personalize message
              finalMessage = finalMessage.replace('{{name}}', contact.name || 'User');
              finalMessage = finalMessage.replace('{{phone}}', contact.phone);

              const result = await sendViaFast2SMS(
                contact.phone,
                finalMessage,
                settings.api_key,
                type
              );

              if (result.success) {
                sent++;
                db.run(
                  'INSERT INTO messages (campaign_id, contact_id, phone, message, type, status) VALUES (?, ?, ?, ?, ?, ?)',
                  [campaignId, contact.id, contact.phone, finalMessage, type, 'sent']
                );
              } else {
                failed++;
                db.run(
                  'INSERT INTO messages (campaign_id, contact_id, phone, message, type, status, response) VALUES (?, ?, ?, ?, ?, ?, ?)',
                  [campaignId, contact.id, contact.phone, finalMessage, type, 'failed', result.error]
                );
              }

              // Small delay to avoid rate limiting
              await new Promise(resolve => setTimeout(resolve, 100));
            }

            // Update campaign
            db.run(
              'UPDATE campaigns SET sent = ?, failed = ?, status = ? WHERE id = ?',
              [sent, failed, 'completed', campaignId]
            );

            res.json({
              success: true,
              message: `Campaign sent! ${sent} delivered, ${failed} failed`,
              campaign_id: campaignId,
              sent,
              failed
            });
          }
        );
      });
    });

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 7. GET CAMPAIGNS
app.get('/api/campaigns', (req, res) => {
  db.all(
    'SELECT * FROM campaigns ORDER BY created_at DESC',
    (err, rows) => {
      if (err) {
        res.status(500).json({ success: false, error: err.message });
      } else {
        res.json({ success: true, data: rows || [] });
      }
    }
  );
});

// 8. GET CAMPAIGN DETAILS
app.get('/api/campaigns/:id/messages', (req, res) => {
  db.all(
    'SELECT * FROM messages WHERE campaign_id = ? ORDER BY created_at DESC',
    [req.params.id],
    (err, rows) => {
      if (err) {
        res.status(500).json({ success: false, error: err.message });
      } else {
        res.json({ success: true, data: rows || [] });
      }
    }
  );
});

// 9. DASHBOARD STATS
app.get('/api/stats', (req, res) => {
  db.all(
    `SELECT 
      (SELECT COUNT(*) FROM contacts) as total_contacts,
      (SELECT COUNT(*) FROM templates) as total_templates,
      (SELECT COUNT(*) FROM campaigns) as total_campaigns,
      (SELECT SUM(sent) FROM campaigns) as total_sent,
      (SELECT SUM(failed) FROM campaigns) as total_failed
    `,
    (err, rows) => {
      if (err) {
        res.status(500).json({ success: false, error: err.message });
      } else {
        const stats = rows[0] || {};
        res.json({
          success: true,
          data: {
            total_contacts: stats.total_contacts || 0,
            total_templates: stats.total_templates || 0,
            total_campaigns: stats.total_campaigns || 0,
            total_sent: stats.total_sent || 0,
            total_failed: stats.total_failed || 0
          }
        });
      }
    }
  );
});

// 10. HEALTH CHECK
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// 11. SERVE FRONTEND
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════╗
║     Fast2SMS Bulk Messaging Platform              ║
║     ✓ Server running on http://localhost:${PORT}     ║
║     ✓ Database: SQLite (Local)                     ║
║     ✓ Open browser and start sending messages     ║
╚════════════════════════════════════════════════════╝
  `);
});

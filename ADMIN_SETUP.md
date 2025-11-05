# Admin Panel Setup Guide

## 🎉 Your Admin Panel is Ready!

Your website now includes a complete admin panel with the following features:
- Gallery management (upload and organize images)
- Settings management (contact info, business hours, logo, SMTP)
- Service inquiries management
- Secure authentication

---

## 🔐 Step 1: Create Your Admin Account

You need to create your first admin user in Supabase:

### Option A: Using Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard: https://supabase.com/dashboard
2. Click on **Authentication** in the left sidebar
3. Click on **Users** tab
4. Click **Add User** button (or **Invite User**)
5. Enter your email and password
6. Click **Create User**

### Option B: Using SQL (Advanced)

Run this SQL in your Supabase SQL Editor:

```sql
-- Insert a new admin user (Supabase will handle password hashing)
-- You'll still need to create the user via Supabase Auth UI
```

**IMPORTANT**: Use the Supabase Dashboard method above. The password will be securely hashed by Supabase.

---

## 🌐 Step 2: Access Your Admin Panel

### Admin URL:
```
https://your-domain.com/admin
```

For example:
- `https://prolineautomotors.com/admin`
- During development: `http://localhost:5173/admin`

### Login Credentials:
- **Email**: The email you used in Step 1
- **Password**: The password you set in Step 1

---

## 📸 Step 3: Upload Gallery Images

### How to Add Images:

1. **Log into Admin Panel** at `/admin`
2. Click on **Gallery** tab
3. Click **Add Image** button
4. Fill in the form:
   - **Title**: Name of the work (e.g., "2023 BMW M3 Ceramic Coating")
   - **Category**: Choose the service type
   - **Image URL**: Paste image URL from Pexels or your hosting
   - **Description**: Optional description
   - **Featured**: Check to mark as featured work

### Where to Get Images:

**Option 1: Pexels (Free Stock Photos)**
1. Go to https://images.pexels.com
2. Search for car detailing, auto painting, etc.
3. Right-click on image → Copy image address
4. Paste URL in admin panel

**Option 2: Upload Your Own Images**
1. Upload to your web hosting via cPanel File Manager
2. Put in `public_html/images/` folder
3. Use URL: `https://yourdomain.com/images/yourfile.jpg`

**Option 3: Use Image Hosting Services**
- Imgur: https://imgur.com
- ImgBB: https://imgbb.com
- Cloudinary: https://cloudinary.com

### Example Image URLs from Pexels:
```
https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg
https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg
https://images.pexels.com/photos/3807386/pexels-photo-3807386.jpeg
```

---

## ⚙️ Step 4: Configure Settings

### Business Information:
1. Go to **Settings** tab in admin panel
2. Update:
   - Business Name
   - Tagline
   - Phone Number
   - Email
   - Address
   - Business Hours

### Logo Setup:
1. Upload your logo to your hosting
2. Copy the logo URL
3. Paste in **Logo URL** field
4. Leave empty to use default wrench icon

---

## 📧 Step 5: Setup Email Notifications (SMTP)

To receive email notifications when customers submit inquiries:

### For Gmail Users:

1. **Enable 2-Step Verification**:
   - Go to https://myaccount.google.com/security
   - Turn on 2-Step Verification

2. **Create App Password**:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Name it "Pro Line Website"
   - Copy the 16-character password

3. **Configure in Admin Panel**:
   ```
   SMTP Host: smtp.gmail.com
   SMTP Port: 587
   SMTP Username: your-email@gmail.com
   SMTP Password: [16-character app password from step 2]
   Admin Email: your-email@gmail.com
   ```

### For Other Email Providers:

**Outlook/Hotmail:**
```
Host: smtp-mail.outlook.com
Port: 587
```

**Yahoo:**
```
Host: smtp.mail.yahoo.com
Port: 587
```

**Custom Domain (cPanel):**
```
Host: mail.yourdomain.com
Port: 587
Username: your-email@yourdomain.com
Password: Your email password
```

---

## 📊 Step 6: Manage Inquiries

1. Go to **Inquiries** tab
2. View all customer inquiries
3. Click on any inquiry to see details
4. Use "Reply via Email" or "Call Customer" buttons
5. Delete old inquiries when done

---

## 🔒 Security Best Practices

### Strong Password:
- Use at least 12 characters
- Mix uppercase, lowercase, numbers, symbols
- Don't reuse passwords from other sites

### Keep Login Private:
- Never share admin credentials
- Don't save password in public browsers
- Always sign out when finished

### Regular Maintenance:
- Check inquiries regularly
- Update business info when needed
- Remove old gallery images

---

## 🎨 Public Gallery Page

Your customers can view your work at:
```
https://your-domain.com/gallery
```

Features:
- Filter by category (Detailing, Painting, Ceramic Coating, etc.)
- Click images to view full size
- Responsive design for mobile
- Automatic featured work display

---

## 🚀 Publishing to cPanel

1. **Build your website**:
   ```bash
   npm run build
   ```

2. **Upload to cPanel**:
   - Log into WHC.ca cPanel
   - Go to File Manager
   - Navigate to `public_html`
   - Upload all files from `dist` folder

3. **Test your site**:
   - Visit: `https://yourdomain.com`
   - Visit admin: `https://yourdomain.com/admin`
   - Test gallery: `https://yourdomain.com/gallery`

---

## 🔄 Making Future Changes

### To Update Content:

1. **Log into Admin Panel**
2. **Make Changes**:
   - Add/remove gallery images
   - Update phone, email, hours
   - Change logo
   - Configure SMTP

3. **Changes are INSTANT** - no rebuild needed!

### To Update Design/Code:

1. **Edit files on your computer**
2. **Rebuild**:
   ```bash
   npm run build
   ```
3. **Upload new `dist` files to cPanel**

---

## 📞 Need Help?

If you need to make code changes:
- Contact me for updates
- Keep a backup of your project files
- Never edit database directly

For Supabase issues:
- Check: https://supabase.com/docs
- Dashboard: https://supabase.com/dashboard

For cPanel/hosting issues:
- Contact WHC.ca support
- Help: https://www.whc.ca/support

---

## ✅ Quick Checklist

- [ ] Created admin account in Supabase
- [ ] Logged into admin panel at `/admin`
- [ ] Added at least 3-5 gallery images
- [ ] Updated business information
- [ ] Configured business hours
- [ ] Set up SMTP email (optional but recommended)
- [ ] Tested contact form submission
- [ ] Tested gallery page
- [ ] Changed default password to something secure
- [ ] Uploaded website to cPanel
- [ ] Tested live website

---

## 🎯 Admin Panel Features Summary

| Feature | Description | Access |
|---------|-------------|--------|
| **Gallery Manager** | Add, edit, delete portfolio images | Admin → Gallery |
| **Settings Manager** | Update business info, hours, logo, SMTP | Admin → Settings |
| **Inquiries Manager** | View & respond to customer inquiries | Admin → Inquiries |
| **Public Gallery** | Customer-facing portfolio page | `/gallery` |
| **Secure Login** | Protected admin access | `/admin` |

---

Congratulations! Your professional automotive website with admin panel is ready! 🎉

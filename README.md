# Techperp website (Flask)

A shop website built with Flask, with visitor analytics that work on Vercel.

## Run it on your computer
```
pip install -r requirements.txt
python app.py
```
Then open http://127.0.0.1:5000

## Put it on Vercel
1. Push this folder to a new GitHub repository (or run `vercel` inside the folder).
2. In Vercel: Add New > Project > import the repository. Vercel detects `app.py` as a Flask app, so leave Build Command and Output Directory empty. Deploy.
3. Your site is live.

## Turn on real analytics for every visitor
Without this step the admin page only shows visits made on the same phone or computer.
1. In your Vercel project open **Storage** > **Create Database** > pick **Upstash Redis** (free plan is enough) > connect it to the project. Vercel adds the connection variables for you.
2. Open **Settings > Environment Variables** and add `ADMIN_PASSWORD` with the password you want. (If you skip this, the password is `techprep1234`.)
3. Redeploy the project (Deployments > the latest one > Redeploy).

## Admin dashboard
Open `yourdomain.com/#admin` or tap **Admin** at the very bottom of the page. Password: `techprep1234` (or whatever you set as `ADMIN_PASSWORD`).
The dashboard shows visits, visitors, product views, WhatsApp leads, ad taps, lead rate, best days and hours, top products, ad performance, traffic sources, devices, scroll depth, searches, reviews and live activity. It can export everything as CSV.

To change the password on the login screen too, replace `HASH` at the top of `static/js/admin.js` with the SHA-256 of the new password (any online SHA-256 tool, or run `python -c "import hashlib;print(hashlib.sha256(b'NEWPASSWORD').hexdigest())"`).
Important: the browser login screen is only a door. Visitor data itself is protected by the server password (`ADMIN_PASSWORD`) once storage is connected.

## Edit your details
Open `static/js/data.js` to change the WhatsApp number, address, Instagram and the product list. Ad pictures are in `static/ads/`, product pictures in `static/img/`, videos in `static/vid/`. The top video is `static/vid/hero.mp4`. The page itself is `templates/index.html`, and the server code is `app.py`.

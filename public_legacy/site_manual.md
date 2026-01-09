# AI-Fi Systems: Access & Maintenance Manual

Follow this guide to access the `aifi.systems` server, update the website, and run demos.

## 1. Connecting to the Server (SSH)
The server is hosted on Google Cloud Platform. You access it via the command line.

**Command:**
```bash
gcloud compute ssh instance-20251118-222949 --zone us-central1-a
```
*Note: This logs you in as `macpro` or your default GCP user.*

---

## 2. Website File Structure
The website files are located in the `public` directory of the `FlappyJournal` application.

*   **Web Root:** `/opt/featherweight/FlappyJournal/public/`
*   **Main Landing Page:** `/opt/featherweight/FlappyJournal/public/index.html`
*   **Demo Directory:** `/opt/featherweight/FlappyJournal/public/demo/`
*   **Assets (Images/Logos):** `/opt/featherweight/FlappyJournal/public/assets/`

### Key Files:
*   `index.html`: The main "Autonomous OS" landing page.
*   `demo/blackridge_audit.html`: The BlackRidge investor audit.
*   `demo/alpha_hunter.py`: The terminal-based financial analysis demo.
*   `assets/logo.png`: The main AI-Fi logo.

---

## 3. How to Make Changes

### Option A: Quick Edits (Directly on Server)
For small text changes or tweaks.

1.  SSH into the server (Step 1).
2.  Use `nano` (easy) or `vim` (advanced) to edit.
    ```bash
    # Example: Edit the landing page
    sudo nano /opt/featherweight/FlappyJournal/public/index.html
    ```
3.  Ctl+O to Save, Ctrl+X to Exit.
4.  Effect is immediate (refresh browser).

### Option B: Professional Upload (Recommended)
For larger changes, new images, or complex redesigns.

1.  **Work Locally:** Edit files on your local machine.
2.  **Zip It:** Compress your changes into a file (e.g., `update.zip`).
3.  **Upload:** Use `gcloud scp` to transfer the zip.
    ```bash
    gcloud compute scp update.zip instance-20251118-222949:~/ --zone us-central1-a
    ```
4.  **Extract:** SSH in and unzip to the web root.
    ```bash
    # Connect
    gcloud compute ssh instance-20251118-222949 --zone us-central1-a

    # Unzip to Web Root (Overwrite)
    sudo python3 -c "import zipfile; zipfile.ZipFile('update.zip').extractall('/opt/featherweight/FlappyJournal/public/')"
    ```

---

## 4. Running the Investor Demos

### Demo 1: The Diagnostic Audit (Browser)
*   **URL:** [https://aifi.systems/demo/blackridge_audit.html](https://aifi.systems/demo/blackridge_audit.html)
*   **Use Case:** Show the "Problem" (Security, Speed, Growth Gaps).

### Demo 2: The Alpha Hunter (Terminal)
*   **Use Case:** Show the "Solution/Upside" (AI finding money).
*   **Instructions:**
    1.  SSH into the server.
    2.  Run the Python script:
        ```bash
        python3 alpha_hunter.py
        ```
    3.  Watch the "Buy Signal" reveal.

---

## 5. Troubleshooting Services
If the site goes down, restart the web server (Nginx).

**Restart Nginx:**
```bash
sudo systemctl restart nginx
```

**Check Status:**
```bash
sudo systemctl status nginx
```

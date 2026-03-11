# MarketFlow - Supermarket Management System

This is a production-ready Supermarket Management System built with Next.js and Firebase.

## Features
- **Inventory Control**: Real-time stock tracking and replenishment alerts.
- **Wholesale Procurement**: Track bulk purchases from manufacturers and suppliers.
- **SME Fiscal Audit**: Automated tax tiering and liability calculations based on modern SME laws.
- **Admin Portal**: Comprehensive dashboard for managing staff, orders, and expenses.

## GitHub Connection & Deployment

To connect this project to GitHub and enable automated deployments:

1. **Create a GitHub Repository**: Go to [GitHub](https://github.com/new) and create a new repository.
2. **Push your code**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git branch -M main
   git push -u origin main
   ```
3. **Connect to Firebase App Hosting**:
   - Go to the [Firebase Console](https://console.firebase.google.com/).
   - Select your project: `marketflow-54f31`.
   - Navigate to **App Hosting** in the left sidebar.
   - Click **Get Started** and select **Connect to GitHub**.
   - Follow the prompts to authorize Firebase and select your repository.
   - Firebase will automatically detect the Next.js framework and set up the build pipeline.

## System Configuration
The system uses **Firestore** for data persistence. Ensure you have enabled:
- **Cloud Firestore** in the Firebase Console.
- **Authentication** (Email/Password) if you plan to move beyond the demo session logic.

© 2025 MarketFlow Supermarket Management.

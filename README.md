# 3D E-Commerce Platform with AR

A modern, interactive e-commerce platform featuring 3D product visualization, augmented reality (AR) viewing, real-time customization, and a complete shopping experience.

![3D E-Commerce Platform](https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80)

## ✨ Features

- **🎨 3D Product Visualization** - Interactive 3D models with 360° rotation and zoom
- **📱 AR View** - View products in your space using mobile AR (iOS & Android)
- **🎨 Real-time Customization** - Change product colors and see updates instantly
- **🔐 User Authentication** - Secure login/signup with email
- **🛒 Shopping Cart** - Add, update, and manage cart items
- **❤️ Wishlist** - Save favorite products for later
- **📦 Order Management** - Track order history and status
- **🎯 Multi-Category Store** - Fashion, electronics, furniture, and accessories
- **📤 Custom Model Upload** - Upload your own 3D models (.glb format)
- **🌙 Beautiful UI** - Modern design with smooth animations and glass-morphism effects

## 🚀 Tech Stack

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **3D Graphics**: Three.js + React Three Fiber
- **AR**: Google Model Viewer
- **Styling**: Tailwind CSS + shadcn/ui
- **Backend**: Supabase (Database, Auth, Storage)
- **State Management**: React Query + Context API
- **Routing**: React Router v6

## 📋 Prerequisites

- Node.js 18+ and npm
- Modern web browser with WebGL support
- Mobile device with AR support (for AR features)

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd <project-name>
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
VITE_SUPABASE_PROJECT_ID=your_project_id
```

4. **Run the development server**
```bash
npm run dev
```

Visit `http://localhost:8080` to see your app.

## 📦 Deployment

### Deploy to Vercel

1. **Install Vercel CLI** (optional)
```bash
npm i -g vercel
```

2. **Deploy**
```bash
vercel
```

Or connect your GitHub repository to Vercel:
- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Import your GitHub repository
- Add environment variables
- Click "Deploy"

### Deploy to Netlify

1. **Install Netlify CLI** (optional)
```bash
npm i -g netlify-cli
```

2. **Deploy**
```bash
netlify deploy --prod
```

Or use Netlify's web interface:
- Go to [netlify.com](https://netlify.com)
- Click "Add new site" → "Import an existing project"
- Connect your GitHub repository
- Build command: `npm run build`
- Publish directory: `dist`
- Add environment variables
- Click "Deploy"

### Environment Variables for Deployment

Make sure to add these environment variables in your deployment platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_PROJECT_ID`

## 🏗️ Build for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

## 📱 Using AR Features

1. Open the app on a mobile device (iOS 12+ or Android 8+)
2. Navigate to any product detail page
3. Click "View in AR"
4. Point your camera at a flat surface
5. The product will appear in your space!

## 🎨 Customization

### Adding New Products

Edit `src/data/products.ts` to add new products with 3D models.

### Uploading Custom Models

1. Go to any product page
2. Click "Upload Custom Model"
3. Select a `.glb` file
4. The model will replace the current product model

### Styling

- Global styles: `src/index.css`
- Theme configuration: `tailwind.config.ts`
- Design system tokens: CSS variables in `src/index.css`

## 🗃️ Database Schema

The app uses Supabase with the following tables:
- `cart_items` - Shopping cart data
- `wishlist` - User wishlists
- `orders` - Order records
- `order_items` - Order line items

## 🔒 Security

- Row Level Security (RLS) enabled on all tables
- User authentication required for cart, wishlist, and orders
- Secure file uploads to Supabase Storage

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

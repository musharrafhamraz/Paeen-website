# Paeen Youth Alliance Website

A modern, responsive website for the Paeen Youth Alliance - a youth-led organization dedicated to empowering young people in the Paeen community through leadership development, community engagement, and innovative projects.

## Features

### 🏠 **Homepage**
- Hero section with compelling call-to-action
- Mission and values showcase
- Upcoming events preview
- Recent projects and impact highlights
- Social media integration
- Professional footer with contact information

### 📖 **About Us**
- Detailed mission and vision statements
- Organization history and timeline
- Core values and principles
- Team member profiles with contact information
- Call-to-action for involvement

### 💼 **Projects/Our Work**
- Comprehensive project showcase
- Impact statistics and metrics
- Detailed project descriptions with challenges and solutions
- Future plans and expansion goals
- Donation and support options

### 📅 **Events**
- Interactive events calendar
- Event search and filtering
- Detailed event information
- Registration and RSVP functionality
- Newsletter signup

### 🤝 **Get Involved**
- Multiple ways to contribute (volunteer, member, donate)
- Volunteer opportunities with detailed descriptions
- Membership benefits and application form
- Donation tiers with benefits
- Contact information and FAQ

### 📞 **Contact**
- Contact form with validation
- Multiple contact methods (email, phone, location)
- Office hours and availability
- FAQ section
- Map integration (placeholder)

### 📝 **Blog**
- Featured articles and latest posts
- Search and category filtering
- Author information and read times
- Newsletter subscription
- Social sharing capabilities

## Technology Stack

- **Framework**: Next.js 15.4.6
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Deployment**: Vercel-ready

## Key Features

### 🎨 **Design & UX**
- Modern, clean design with purple/pink gradient theme
- Fully responsive for all devices
- Smooth animations and transitions
- Accessible navigation and content
- Professional branding throughout

### 🔧 **Functionality**
- Firebase integration for data management
- Form handling and validation
- Search and filtering capabilities
- Interactive components
- SEO-optimized structure

### 📱 **Mobile-First**
- Optimized for mobile devices
- Touch-friendly navigation
- Responsive images and layouts
- Fast loading times

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd paeen-youth-alliance
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file with your Firebase configuration:
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── about/             # About Us page
│   ├── blog/              # Blog page
│   ├── contact/           # Contact page
│   ├── dashboard/         # Admin dashboard (existing)
│   ├── events/            # Events page
│   ├── get-involved/      # Get Involved page
│   ├── login/             # Login page (existing)
│   ├── projects/          # Projects page
│   ├── register/          # Register page (existing)
│   ├── globals.css        # Global styles
│   ├── layout.js          # Root layout
│   └── page.js            # Homepage
├── contexts/              # React contexts
│   └── AuthContext.js     # Authentication context
└── lib/                   # Utility libraries
    ├── excelExport.js     # Excel export functionality
    ├── firebase.js        # Firebase configuration
    ├── firebaseServices.js # Firebase service functions
    ├── localStorageService.js # Local storage utilities
    └── models.js          # Data models
```

## Deployment

The website is ready for deployment on Vercel:

1. Connect your repository to Vercel
2. Set up environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, contact:
- Email: info@paeenyouthalliance.org
- Phone: +1 (555) 123-4567
- Address: Paeen Community Center, 123 Community Street, Paeen

---

**Paeen Youth Alliance** - Empowering young leaders to create positive change in our community.


# School Management System

A modern web application built with Next.js 15, Tailwind CSS v4, and shadcn/ui for managing school data. This system allows you to add schools with detailed information including images, and display them in an elegant e-commerce style layout.

## 🚀 Features

- **Add Schools**: Complete form with validation for school registration
- **View Schools**: E-commerce style grid layout to browse schools
- **Image Upload**: Store and display school images
- **Responsive Design**: Optimized for both mobile and desktop
- **Form Validation**: Real-time validation using react-hook-form
- **MySQL Integration**: Robust database storage with proper schema
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS v4

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18
- **Styling**: Tailwind CSS v4, shadcn/ui
- **Database**: MySQL
- **Form Handling**: react-hook-form
- **Image Storage**: Local file system with organized folder structure

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js 18+ installed
- MySQL server running
- npm or yarn package manager

## ⚡ Quick Start

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd school-management-system

# Install dependencies
npm install
```

### 2. Database Setup

Create a MySQL database and run the following SQL:

```sql
CREATE DATABASE IF NOT EXISTS school_management;
USE school_management;

CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  contact BIGINT NOT NULL,
  image TEXT,
  email_id TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=school_management

# Application URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 4. Create Required Directories

```bash
# Create the schoolImages directory for storing uploaded images
mkdir -p public/schoolImages
```

### 5. Run the Application

```bash
# Start the development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your application.

```

## 🎯 Usage

### Adding a New School

1. Navigate to `/addSchool` or click "Add School" in the navigation
2. Fill out the form with school details:
   - **School Name**: Required, minimum 2 characters
   - **Address**: Required, minimum 10 characters
   - **City**: Required, minimum 2 characters
   - **State**: Required, minimum 2 characters
   - **Contact**: Required, 10-digit Indian mobile format
   - **Email**: Required, valid email format
   - **Image**: Required, image files only (max 5MB)

### Viewing Schools

1. Navigate to `/showSchools` or click "View Schools"
2. Browse schools in an attractive grid layout
3. Each school card displays:
   - School image
   - School name
   - Complete address
   - City and state
   - Contact information

## 🔧 API Endpoints

### POST /api/schools
Add a new school to the database.

**Request**: Multipart form data with school details and image file
**Response**: Success message or error details

### GET /api/schools
Retrieve all schools from the database.

**Response**: Array of school objects with all details

## 📱 Responsive Design

The application is fully responsive with:

- **Mobile (320px+)**: Single column layout, stacked form fields
- **Tablet (768px+)**: Two-column grid for schools, side-by-side form fields
- **Desktop (1024px+)**: Three to four-column grid, optimized form layout
- **Large screens (1280px+)**: Four-column grid with maximum content width

## ✅ Form Validation

### Client-side Validation
- Real-time validation using react-hook-form
- Email format validation
- Phone number format (Indian mobile numbers)
- Required field validation
- File type and size validation

### Server-side Validation
- Additional validation on API endpoints
- SQL injection protection with prepared statements
- File upload security checks

## 🖼️ Image Handling

- Images are stored in `/public/schoolImages/`
- Automatic filename generation with timestamps
- File type validation (images only)
- Size limitation (5MB maximum)
- Fallback display for missing images

## 🎨 UI Components

Built with shadcn/ui components for:
- Form inputs and validation
- Buttons and interactive elements
- Layout and navigation
- Loading states and error messages
- Responsive grid layouts

## 🔒 Security Features

- **SQL Injection Protection**: Using prepared statements
- **File Upload Security**: Type and size validation
- **Input Sanitization**: Server-side validation
- **Error Handling**: Proper error messages without exposing system details

## 🚀 Deployment

### Production Build

```bash
npm run build
npm start
```

### Environment Variables for Production

Update your `.env.local` for production:

```env
DB_HOST=your_production_db_host
DB_USER=your_production_db_user
DB_PASSWORD=your_production_db_password
DB_NAME=school_management
NEXT_PUBLIC_BASE_URL=https://your-domain.com
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🆘 Troubleshooting

### Common Issues

**Database Connection Error**
- Verify MySQL server is running
- Check database credentials in `.env`
- Ensure database and table exist

**Image Upload Issues**
- Check if `public/schoolImages/` directory exists
- Verify file permissions for the upload directory
- Ensure file size is under 5MB

**Form Validation Errors**
- Check email format (valid email required)
- Contact number must be 10 digits starting with 6-9
- All fields except image description are required

**Module Not Found Errors**
- Run `npm install` to ensure all dependencies are installed
- Clear node_modules and reinstall if needed: `rm -rf node_modules && npm install`

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section above
- Verify all setup steps have been completed

## 🎯 Future Enhancements

- School detail pages with complete information
- School categories and tags)
- Advanced image optimization
- School location mapping integration

---

**Built with ❤️ using Next.js 15, Tailwind CSS v4, and shadcn/ui**

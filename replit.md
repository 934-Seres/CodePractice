# Marketplace & Job Portal Platform

## Overview
A full-stack web application combining a marketplace for product listings with a comprehensive job portal. Built with React and Express.js for learning web development fundamentals.

## Project Architecture
- **Frontend**: React with Vite, TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js REST API
- **Storage**: In-memory storage (MemStorage) for development
- **State Management**: TanStack Query for API state
- **Routing**: Wouter for frontend routing
- **Forms**: React Hook Form with Zod validation

## Core Features (Phase 1)
### Marketplace
- Product listings with images, descriptions, and prices
- Product search and filtering
- User profiles for sellers
- Product categories

### Job Portal
- Job posting system for recruiters
- Job search with filters (location, type, salary)
- Application system for job seekers
- User profiles for recruiters and job seekers

## User Types
1. **Sellers**: Post and manage products
2. **Buyers**: Browse and search products
3. **Recruiters**: Post jobs and manage applications
4. **Job Seekers**: Search jobs and submit applications

## Technical Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Database**: In-memory storage (scalable to PostgreSQL)
- **Validation**: Zod schemas
- **API**: RESTful endpoints
- **Styling**: shadcn/ui + Tailwind CSS

## Future Enhancements
- Real database integration (PostgreSQL)
- File upload for product images and resumes
- Messaging system between users
- Payment integration for marketplace
- Advanced filtering and search
- Email notifications
- User authentication and authorization
- Admin dashboard

## User Preferences
- Learning-focused approach with explanations
- Scalable architecture for future growth
- Clean, professional UI/UX design
- Step-by-step development process

## Recent Changes
- Initial project setup and architecture planning
- Created comprehensive data schema for products and jobs
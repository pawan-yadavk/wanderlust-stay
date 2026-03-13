# Wanderlust – Airbnb Inspired Travel Listing Platform

## Project Overview

Wanderlust is a full-stack web application inspired by Airbnb.
It allows users to explore travel destinations, create listings, upload property images, and share reviews.
The platform is designed with a clean UI and scalable backend structure using the MVC architecture.

This project is currently under active development and new features are continuously being added to improve the user experience.

## Key Features

* User Authentication (Sign Up / Login / Logout)
* Secure user session management
* Create, edit, and delete property listings
* Upload listing images using **Cloudinary**
* Location display using **Map integration**
* Add and manage user reviews
* Responsive and user-friendly UI
* Dynamic pages using **EJS templates**
* MVC architecture for scalable project structure
* Middleware for authentication and validation

## Technologies Used

Frontend:

* HTML
* CSS
* JavaScript
* EJS Templates
* Bootstrap

Backend:

* Node.js
* Express.js

Database:

* MongoDB
* Mongoose

Third-Party Services:

* Cloudinary (Image Storage)
* Map API (Location display)

## Project Structure

models/
→ Contains database schemas such as User, Listing, and Review.

controllers/
→ Contains business logic and controller functions.

routes/
→ Defines routes for listings, users, authentication, and reviews.

views/
→ EJS templates for UI pages.

middleware/
→ Custom middleware for authentication and validation.

public/
→ Static assets like CSS, JS, and images.

## Installation and Setup

1. Clone the repository
   git clone https://github.com/your-username/wanderlust.git

2. Move into the project folder
   cd wanderlust

3. Install dependencies
   npm install

4. Create a .env file and add your environment variables
   (CLOUDINARY keys, database URL, etc.)

5. Start the server
   node app.js

6. Open in browser
   http://localhost:3000

## Future Improvements

* Online booking system
* Payment integration
* Advanced property search filters
* User profile dashboard
* Favorite listings feature
* Real-time notifications
* Improved UI and animations

## Author

Pawan Kumar
Computer Science Student
Sagar Institute of Research and Technology, Bhopal

YouTube Channel: Code & College Vlog

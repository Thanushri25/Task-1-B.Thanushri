# Tan Coffee - Full Stack Coffee Shop Website

## Description

Tan Coffee is a responsive full-stack coffee shop website built using HTML, CSS, JavaScript, Node.js, and Express.js.

The application provides an attractive user interface where users can explore popular coffee products, learn about the café, and submit contact messages through a contact form. The frontend communicates with a backend API that validates and processes user-submitted data.

This project demonstrates modern web development concepts including responsive design, API integration, client-server communication, form handling, and RESTful backend development.

## Features

- Responsive coffee shop landing page
- Interactive navigation menu
- Hero section with call-to-action button
- Coffee menu showcase
- About café section
- Contact form with backend integration
- Form validation using Express.js
- REST API endpoints
- Mobile and desktop friendly design

## Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript (ES6)

### Backend

- Node.js
- Express.js
- CORS Middleware

## Project Structure

```text
DECODELAB/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── images/
│
└── README.md
```

## How to Run

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Start the Backend Server

```bash
node server.js
```

Server will run on:

```text
http://localhost:5000
```

### 3. Run the Frontend

Open the index.html file in your browser.

### 4. Test the Contact Form

Fill in the contact form and submit it. The frontend sends the data to the Express.js backend API for processing.

## API Endpoints

### Get Coffee Menu

```http
GET /menu
```

### Submit Contact Form

```http
POST /contact
```

## Website Preview

### Home Page

![Home](images/coffee_home.png)

### About Section

![About](images/about.png)

### Menu

![Projects](images/menu.png)

### Contact

![Contact](images/contact.png)

## Author

B.Thanushri
DecodeLabs Full Stack Development Project

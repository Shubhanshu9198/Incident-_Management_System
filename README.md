# Incident Management System

A simple full-stack application for managing incidents, built with Node.js, Express, MongoDB, and React.

## Features

- User registration and JWT-based authentication.
- Auto-fetch City and Country from Pincode during registration.
- Create, view, and edit personal incidents.
- Auto-generation of unique Incident IDs (e.g., FW123452024).
- Role-based access: Users can only see and edit their own incidents.
- Closed incidents cannot be edited.
- Simple, clean user interface.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: React.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JSON Web Tokens (JWT)

## Prerequisites

- [Node.js](https://nodejs.org/) (v14+ recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally.



## How to Run Locally

###  Clone the Repository

git clone <repository-url>
cd incident-management-system
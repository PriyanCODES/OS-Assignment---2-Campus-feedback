# Campus Feedback Website

A simple and secure Campus Feedback webpage developed as part of the OS, Application & Cloud Security assignment.

## Technologies Used
- HTML – Webpage structure
- CSS – Styling and layout
- JavaScript – Form validation and functionality
- AWS Amplify – Website hosting

## Features
- Student name and email input fields
- Feedback submission form
- Required field validation
- Email format validation
- Minimum and maximum feedback length (10–500 characters)
- Live character counter
- XSS protection using `textContent`
- Success and validation messages

## Security Features
- Prevents empty form submissions.
- Checks email format before submission.
- Displays user input safely as plain text.
- Prevents the execution of the XSS test payload.

## Project Structure
- `index.html` – Webpage structure
- `style.css` – Website styling
- `script.js` – Validation and functionality

## Deployment
Hosted using AWS Amplify Hosting.

## Purpose
This project demonstrates basic web application security practices, input validation and safe handling of user input.

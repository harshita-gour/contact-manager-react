# Contact List Website

This is a simple Contact List Website created using Node.js, Express, MySQL, HTML, CSS, and JavaScript.

## Features

* Connects frontend with backend
* Retrieves contact data from MySQL database
* Displays contacts on the webpage
* Uses Node.js server

## Technologies Used

* HTML
* CSS
* JavaScript
* Node.js
* Express.js
* MySQL

## Database

Database name:

```sql
contactdb
```

Table name:

```sql
contacts
```

## SQL Code

```sql
CREATE DATABASE contactdb;

USE contactdb;

CREATE TABLE contacts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    phone VARCHAR(20)
);

INSERT INTO contacts(name, phone)
VALUES
('Harshita', '9876543210'),
('Rahul', '9123456780'),
('Anjali', '9988776655');
```

## How to Run

Install packages:

```bash
npm install
```

Run server:

```bash
node server.js
```

Open:

```text
http://localhost:5000
```

## Project Concept

This project shows how a website can retrieve data from a database using Node.js and display it on the frontend.

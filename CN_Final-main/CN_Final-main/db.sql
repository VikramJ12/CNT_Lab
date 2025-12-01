CREATE DATABASE bookstore;
USE bookstore;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(100),
  role ENUM('admin', 'customer') DEFAULT 'customer'
);

CREATE TABLE books (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255),
  author VARCHAR(255),
  price DECIMAL(10,2),
  description TEXT,
  image TEXT
);

INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@bookstore.com', 'admin123', 'admin'),
('John Doe', 'john@example.com', '123456', 'customer');


INSERT INTO books (title, author, price, description, image) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', 299.99, 'A classic novel set in the Roaring Twenties.', 'https://books.google.co.in/books/publisher/content?id=WpD_DAAAQBAJ&pg=PP1&img=1&zoom=3&hl=en&bul=1&sig=ACfU3U2smY1XG0tjSZpqcsPWGRs18i-NFg&w=1280'),
('To Kill a Mockingbird', 'Harper Lee', 249.50, 'A novel about racial injustice in the Deep South.', 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fen.wikipedia.org%2Fwiki%2FTo_Kill_a_Mockingbird&psig=AOvVaw0mw8Toqo6rO14ar7JXSxls&ust=1760602549342000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCNDQ297hpZADFQAAAAAdAAAAABAE'),
('1984', 'George Orwell', 199.00, 'A dystopian tale of totalitarianism.', 'https://www.google.com/imgres?q=1984%20novel&imgurl=https%3A%2F%2Fm.media-amazon.com%2Fimages%2FI%2F61HkdyBpKOL._UF1000%2C1000_QL80_.jpg&imgrefurl=https%3A%2F%2Fwww.amazon.in%2FNineteen-Eighty-Four-Penguin-Essentials%2Fdp%2F0141036141&docid=Iaztkk-2USjToM&tbnid=uk_pssdjVErB1M&vet=12ahUKEwiO0cDr4aWQAxWW3TgGHQiBFSsQM3oECBYQAA..i&w=614&h=1000&hcb=2&ved=2ahUKEwiO0cDr4aWQAxWW3TgGHQiBFSsQM3oECBYQAA');

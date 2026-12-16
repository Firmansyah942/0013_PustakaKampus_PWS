const sequelize = require('../config/database');
const User = require('./User');
const Category = require('./Category');
const Book = require('./Book');
const Loan = require('./Loan');
const Review = require('./Review');

// Relasi 1: Category (1) <-> (N) Book
Category.hasMany(Book, { foreignKey: 'category_id', as: 'books' });
Book.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

// Relasi 2: User (1) <-> (N) Loan
User.hasMany(Loan, { foreignKey: 'user_id', as: 'loans' });
Loan.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Relasi 3: Book (1) <-> (N) Loan
Book.hasMany(Loan, { foreignKey: 'book_id', as: 'loans' });
Loan.belongsTo(Book, { foreignKey: 'book_id', as: 'book' });

// Relasi 4: User (1) <-> (N) Review & Book (1) <-> (N) Review
User.hasMany(Review, { foreignKey: 'user_id', as: 'reviews' });
Review.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

Book.hasMany(Review, { foreignKey: 'book_id', as: 'reviews' });
Review.belongsTo(Book, { foreignKey: 'book_id', as: 'book' });

module.exports = {
  sequelize,
  User,
  Category,
  Book,
  Loan,
  Review,
};

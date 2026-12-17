MARGIN — Your Personal Reading List
A quiet space for every book you want to remember.

MARGIN is a personal reading list application built with React and Vite. It allows readers to discover books, save their favourites, and manage their personal reading collection through a clean, elegant glassmorphism-inspired interface.

✨ Features
Book discovery: Search for books using a real book API.
Personal reading list: Add books to your collection.
Remove books: Remove books you no longer want to keep.
Persistent storage: Saved books remain available after refreshing the application.
Loading state: Displays a loading animation while data is being fetched.
Error state: Clearly communicates when a data request fails and provides a retry action.
Empty state: Welcomes new users, explains the purpose of the reading list, and encourages them to discover their first book.
Responsive design: Works across desktop and mobile screen sizes.
Reviewer demo controls: Allows reviewers to preview the loading, error, and empty states without modifying source code.
🛠️ Tech Stack
React
Vite
JavaScript
CSS
Book API
Persistent storage
🚀 Getting Started
Prerequisites
Node.js
npm
Installation

Clone the repository:

bash
git clone YOUR_GITHUB_REPOSITORY_URL


Navigate into the project:

bash
cd YOUR_PROJECT_FOLDER


Install dependencies:

bash
npm install


Start the development server:

bash
npm run dev


Open the localhost URL displayed in your terminal.

🧪 Testing the Application States

All three states can be demonstrated using the reviewer controls available in the application.

1. Empty State

How to access:

Open the application.
Make sure your reading list contains no saved books.
Alternatively, remove all saved books.

Expected behaviour:

The application displays an empty reading list screen that explains the purpose of the feature and encourages the user to discover and add their first book.

2. Loading State

How to access:

Use the Loading option in the reviewer controls.

Expected behaviour:

The application displays a loading animation and loading message while data is being fetched.

3. Error State

How to access:

Use the Error option in the reviewer controls.

Expected behaviour:

The application displays a clear error message explaining that the book data could not be loaded and provides a retry action.

Important

The reviewer controls are provided to make the three states accessible without editing application code.

The application also handles loading and errors during its normal data-fetching workflow.


🎨 Design Philosophy

MARGIN uses a dark editorial aesthetic with glassmorphism elements, warm gold accents, subtle animations, and elegant typography.

The goal is to make managing a reading list feel like maintaining a personal literary journal rather than using an ordinary book catalogue.

👩‍💻 Author

Created as a personal reading list application project.

MARGIN — Make room for stories.
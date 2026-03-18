# Mini Instagram Web

A mini Instagram-like frontend built with Vue 3, TypeScript, Pinia, Tailwind CSS, and Vite.  
This project demonstrates core frontend skills including component-based architecture, state management, API integration, infinite scrolling, modals, and form handling.

---

## 🛠 Tech Stack

- **Frontend:** Vue 3 + Composition API + TypeScript  
- **State Management:** Pinia  
- **Routing:** Vue Router 5  
- **Styling:** Tailwind CSS  
- **Build Tool:** Vite  
- **API:** Mini Instagram API (with API key protection)  
- **UI Components:** Headless UI, Heroicons  
- **Toast Notifications:** vue3-toastify  
- **Utilities:** @vueuse/core (infinite scroll, reactive utilities)  

---

## 🚀 Features

- **Home Feed**
  - Infinite scroll with cursor-based pagination
  - Display posts with image, author, caption and timestamp
  - Skeleton loading and loading indicators
  - Likes, comments, and share icons (UI only)

- **Post Detail Modal**
  - Instagram-style modal layout
  - Left: Post image
  - Right: Author, caption, comments  
  - Scrollable comments
  - Skeleton loading while image or comments are loading

- **Create Post**
  - Image upload with preview and validation (File type: jpg, png, webp and File size: max 1MB)
  - Author name and caption inputs with live validation
  - Max caption length enforced (2200 characters)
  - Share button with loading spinner
  - Form validation messages

- **API Integration**
  - Axios client with interceptor for consistent error handling
  - Uses API key stored in environment variables (`VITE_API_KEY`)
  - Error handling with toast notifications

- **Utilities**
  - Date formatting like Instagram (`1 day ago`, `Feb 5`, `Feb 5, 2025`)

---

## ⚙️ Setup & Installation

1. Clone the repository:

```bash
git clone <repo-url>
cd mini-instagram
```

2. Clone the repository:

```bash
npm install
# or
yarn install
```

3. Create .env in the root directory:

```bash
VITE_API_BASE_URL=https://mini-instagram-api.mistcloud.workers.dev
VITE_API_KEY=YOUR_API_KEY_HERE
```

4. Start the dev server:

```bash
npm run dev
# or
yarn dev
```
5. Open http://localhost:5173 in your browser.

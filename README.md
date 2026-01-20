# Y-Venture Technical Test

A production-ready frontend technical test showcasing modern React and Next.js development practices. Built with Next.js 16 (App Router), Redux Toolkit, TypeScript, and Tailwind CSS.

## 🚀 Features

### Todos Page (`/todos`)

-   ✅ Add new todo tasks
-   ✅ Mark tasks as completed/incomplete
-   ✅ Delete tasks
-   ✅ Filter todos (All, Completed, Pending)
-   ✅ Local storage persistence
-   ✅ Task statistics dashboard

### Posts Page (`/posts`)

-   📝 Fetch and display posts from JSONPlaceholder API
-   🔍 Search posts by ID
-   💬 View comments for specific posts (with async loading)
-   📊 Loading, error, and empty states
-   🎯 Responsive design with Tailwind CSS

## 🛠 Tech Stack

### Frontend Framework

-   **Next.js 16** - React framework with App Router
-   **React 19** - Modern UI library
-   **TypeScript 5** - Type-safe development

### State Management & Data

-   **Redux Toolkit** - Predictable state management
-   **react-redux** - React bindings for Redux
-   **Axios** - Promise-based HTTP client
-   **localStorage** - Client-side persistence

### Styling

-   **Tailwind CSS 4** - Utility-first CSS framework
-   **PostCSS 4** - CSS processing

### Development

-   **ESLint 9** - Code quality linting
-   **Next.js built-in TypeScript** - Type checking

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with Redux provider
│   ├── page.tsx                # Home page
│   ├── providers.tsx           # Redux provider wrapper
│   ├── todos/
│   │   └── page.tsx           # Todos page with CRUD operations
│   └── posts/
│       └── page.tsx           # Posts page with API integration
├── store/
│   ├── store.ts               # Redux store configuration
│   └── hooks.ts               # Typed Redux hooks
├── features/
│   ├── todos/
│   │   └── todosSlice.ts      # Todos state management
│   └── posts/
│       └── postsSlice.ts      # Posts state management
└── components/
    ├── Loader.tsx             # Loading spinner component
    ├── ErrorState.tsx         # Error display component
    └── EmptyState.tsx         # Empty state component
```

## 🚀 Getting Started

### Prerequisites

-   Node.js 18+ (LTS recommended)
-   pnpm 8.0+ (or npm/yarn)

### Installation

1. **Clone the repository**

    ```bash
    git clone <repository-url>
    cd y-venture-test
    ```

2. **Install dependencies**

    ```bash
    pnpm install
    ```

3. **Run development server**

    ```bash
    pnpm dev
    ```

4. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
pnpm build
pnpm start
```

## 📖 Usage Guide

### Todos Page

1. **Navigate** to `/todos` from the home page
2. **Add a task** using the input field
3. **Mark complete** by clicking the checkbox
4. **Delete tasks** with the delete button
5. **Filter results** using the filter buttons (All, Completed, Pending)
6. **Persistence** - Your todos are automatically saved to localStorage

### Posts Page

1. **Navigate** to `/posts` from the home page
2. **View** all available posts (100 from JSONPlaceholder)
3. **Search** by entering a post ID (1-100) and clicking Search
4. **View comments** by searching for a post - comments load asynchronously
5. **Clear search** to return to viewing all posts

**API Endpoints Used:**

-   `https://jsonplaceholder.typicode.com/posts` - Get all posts
-   `https://jsonplaceholder.typicode.com/comments?postId={id}` - Get comments for a post

## 🏗 Architecture Notes

### Redux Setup

The Redux store uses **Redux Toolkit** for simplified configuration:

-   **Slices**: Feature-based reducers (todos, posts)
-   **Typed Hooks**: Custom hooks with TypeScript support (`useAppDispatch`, `useAppSelector`)
-   **Async Thunks**: For API calls (posts fetching)
-   **localStorage Sync**: Client-side state persistence for todos

### Client-Side Considerations

-   ✅ Uses `'use client'` directive where necessary
-   ✅ Hydration-safe localStorage sync
-   ✅ Proper async state handling
-   ✅ Error boundaries and loading states

### Component Design

-   **Reusable Components**: Loader, ErrorState, EmptyState
-   **Server Components**: Layout and page structure
-   **Client Components**: Interactive features only
-   **Composition**: Clean separation of concerns

## 🧪 Testing

To add unit tests with Jest:

```bash
pnpm add -D jest @testing-library/react @testing-library/jest-dom
```

Example test file: `src/features/todos/todosSlice.test.ts`

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**

    ```bash
    git push origin main
    ```

2. **Connect to Vercel**
    - Go to [vercel.com](https://vercel.com)
    - Import your repository
    - Deploy (no environment variables needed)

### Other Platforms

-   **Netlify**: Build command: `pnpm build`, Publish: `.next`
-   **Docker**: Create Dockerfile for containerized deployment
-   **Traditional Hosting**: Build locally and upload output

## 📋 Code Quality

### TypeScript

-   ✅ Strict mode enabled
-   ✅ Full type coverage
-   ✅ No `any` types used

### ESLint

Run linter:

```bash
pnpm lint
```

### Best Practices Applied

-   ✅ Component composition
-   ✅ Custom hooks
-   ✅ Proper error handling
-   ✅ Loading states
-   ✅ Empty states
-   ✅ Responsive design

## 🎯 Key Implementation Details

### localStorage Persistence

Todos are hydrated from localStorage on client mount:

```typescript
useEffect(() => {
    const stored = localStorage.getItem(TODOS_STORAGE_KEY)
    if (stored) {
        dispatch(initializeFromStorage(JSON.parse(stored)))
    }
    setHydrated(true)
}, [dispatch])
```

### Async API Calls

Posts use Redux Thunks with proper loading/error states:

```typescript
export const fetchPosts = createAsyncThunk('posts/fetchPosts', async (_, { rejectWithValue }) => {
    try {
        const response = await axios.get(url)
        return response.data
    } catch (error) {
        return rejectWithValue('Failed to fetch')
    }
})
```

### Filter Logic

Todos filter implementation:

```typescript
const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed
    if (filter === 'pending') return !todo.completed
    return true
})
```

## 📝 Notes for Reviewers

### What's Included

-   ✅ Complete Next.js 16 App Router setup
-   ✅ Redux Toolkit with proper TypeScript typing
-   ✅ Two fully functional pages with distinct features
-   ✅ Reusable UI components (Loader, ErrorState, EmptyState)
-   ✅ localStorage persistence with hydration safety
-   ✅ API integration with error handling
-   ✅ Responsive Tailwind CSS design
-   ✅ Production-ready code structure

## 📄 License

This project is provided as-is for evaluation purposes.

---

**Built with ❤️ for Y-Venture**

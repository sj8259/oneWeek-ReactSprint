# Counter & Theme Color Changer

Interactive React application demonstrating **useState** and **event handling**. Users can interact with a counter, change theme colors, and toggle UI elements in real-time.

## Key Features

✅ **Interactive Counter** - Increment, decrement, and reset functionality  
✅ **Dynamic Color Changer** - Switch between 6 theme colors  
✅ **Toggle Text Visibility** - Show/hide content with button click  
✅ **Real-time UI Updates** - All changes update instantly using React state  

## Getting Started

1. **Install dependencies**
```bash
npm install
```

2. **Run dev server**
```bash
npm run dev
```

Open the local URL (usually `http://localhost:5173`)

## Project Structure

```
src/
├── components/
│   ├── Counter.jsx         # Counter with +/- buttons
│   ├── ColorChanger.jsx    # Theme color selector
│   └── ToggleText.jsx      # Show/hide text toggle
├── App.jsx                 # Main app container
├── main.jsx                # React entry point
└── index.css               # Styles
```

## What I Learned

- **useState Hook** - Managing state in functional components
- **Event Handlers** - onClick events to trigger state changes
- **Conditional Rendering** - Show/hide elements based on state
- **Dynamic Styling** - Update styles using state values
- **Component Composition** - Building reusable interactive components

## Next Steps

- Add more interactive features (color picker, animations)
- Persist state using localStorage
- Add keyboard shortcuts for counter

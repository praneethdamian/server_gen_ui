# Example JSON Schema

This document shows example JSON schemas that the backend API returns and the mobile app consumes.

## Complete Screen Layout Example

```json
{
  "success": true,
  "data": {
    "metadata": {
      "screenId": "home",
      "name": "Home Screen",
      "description": "Main landing screen for the app",
      "version": 1,
      "published": true,
      "createdAt": "2026-02-13T10:00:00.000Z",
      "updatedAt": "2026-02-13T15:30:00.000Z"
    },
    "components": [
      {
        "id": "hero-1708689600000",
        "type": "Hero",
        "props": {
          "title": "Welcome to Our App",
          "subtitle": "Build amazing experiences with server-driven UI",
          "imageUrl": "https://images.unsplash.com/photo-1557821552-17105176677c",
          "className": "bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg",
          "ctaText": "Get Started",
          "ctaLink": "/onboarding"
        }
      },
      {
        "id": "spacer-1708689610000",
        "type": "Spacer",
        "props": {
          "height": 24,
          "className": ""
        }
      },
      {
        "id": "text-1708689620000",
        "type": "Text",
        "props": {
          "content": "Featured Content",
          "variant": "h2",
          "className": "text-2xl font-bold text-gray-800 px-4",
          "align": "left"
        }
      },
      {
        "id": "container-1708689630000",
        "type": "Container",
        "props": {
          "direction": "column",
          "gap": 16,
          "padding": 16,
          "className": "bg-gray-50 rounded-lg"
        }
      },
      {
        "id": "card-1708689640000",
        "type": "Card",
        "props": {
          "title": "Featured Article",
          "description": "Discover the latest trends in mobile development and server-driven UI patterns.",
          "imageUrl": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
          "className": "bg-white shadow-lg rounded-xl p-4",
          "footer": "Read More →"
        }
      },
      {
        "id": "card-1708689650000",
        "type": "Card",
        "props": {
          "title": "New Features",
          "description": "Check out the latest updates and improvements to our platform.",
          "imageUrl": "https://images.unsplash.com/photo-1551650975-87deedd944c3",
          "className": "bg-white shadow-lg rounded-xl p-4"
        }
      },
      {
        "id": "spacer-1708689660000",
        "type": "Spacer",
        "props": {
          "height": 32
        }
      },
      {
        "id": "button-1708689670000",
        "type": "Button",
        "props": {
          "label": "Explore More",
          "variant": "primary",
          "size": "lg",
          "className": "bg-blue-600 text-white px-8 py-3 rounded-full shadow-md hover:bg-blue-700",
          "onPress": "navigate_explore"
        }
      }
    ],
    "globalStyles": {
      "backgroundColor": "#FFFFFF",
      "padding": 0,
      "className": "min-h-screen"
    }
  }
}
```

## Individual Component Examples

### Hero Component
```json
{
  "id": "hero-1",
  "type": "Hero",
  "props": {
    "title": "Welcome",
    "subtitle": "Get started with SDUI",
    "imageUrl": "https://example.com/image.jpg",
    "className": "bg-blue-500 text-white p-8",
    "ctaText": "Learn More",
    "ctaLink": "/learn"
  }
}
```

### Button Component
```json
{
  "id": "button-1",
  "type": "Button",
  "props": {
    "label": "Click Me",
    "variant": "primary",
    "size": "md",
    "className": "bg-blue-500 text-white rounded-lg",
    "onPress": "handle_click",
    "disabled": false
  }
}
```

**Variants:** `primary`, `secondary`, `outline`, `ghost`  
**Sizes:** `sm`, `md`, `lg`

### Card Component
```json
{
  "id": "card-1",
  "type": "Card",
  "props": {
    "title": "Card Title",
    "description": "Card description text goes here",
    "imageUrl": "https://example.com/card-image.jpg",
    "className": "bg-white rounded-lg shadow-md p-4",
    "footer": "Card footer text"
  }
}
```

### Text Component
```json
{
  "id": "text-1",
  "type": "Text",
  "props": {
    "content": "This is some text content",
    "variant": "body",
    "className": "text-gray-800 font-medium",
    "align": "center"
  }
}
```

**Variants:** `h1`, `h2`, `h3`, `body`, `caption`  
**Align:** `left`, `center`, `right`

### Image Component
```json
{
  "id": "image-1",
  "type": "Image",
  "props": {
    "url": "https://example.com/photo.jpg",
    "alt": "Description of image",
    "aspectRatio": "16/9",
    "className": "w-full rounded-lg"
  }
}
```

### Container Component
```json
{
  "id": "container-1",
  "type": "Container",
  "props": {
    "direction": "column",
    "gap": 16,
    "padding": 20,
    "className": "bg-gray-100 rounded-lg"
  },
  "children": [
    {
      "id": "child-1",
      "type": "Text",
      "props": {
        "content": "Child component 1"
      }
    },
    {
      "id": "child-2",
      "type": "Text",
      "props": {
        "content": "Child component 2"
      }
    }
  ]
}
```

**Direction:** `row`, `column`

### Spacer Component
```json
{
  "id": "spacer-1",
  "type": "Spacer",
  "props": {
    "height": 24,
    "width": 0,
    "className": ""
  }
}
```

## Tailwind Class Examples

### Common Styling Patterns

**Background Colors:**
```
bg-blue-500, bg-gray-100, bg-white, bg-black, bg-red-500
```

**Text Colors:**
```
text-white, text-gray-800, text-blue-500
```

**Padding/Margin:**
```
p-4, px-8, py-2, m-4, mx-auto, my-8
```

**Typography:**
```
text-xl, text-2xl, font-bold, font-medium
```

**Border Radius:**
```
rounded, rounded-lg, rounded-xl, rounded-full
```

**Shadows:**
```
shadow-sm, shadow-md, shadow-lg
```

**Layout:**
```
flex, flex-row, flex-col, items-center, justify-center, justify-between
```

### Combined Example
```json
{
  "className": "bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-blue-600"
}
```

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": {
    // Screen layout data
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Screen not found"
}
```

## Create Screen Request

```json
POST /api/screens

{
  "screenId": "home",
  "name": "Home Screen",
  "description": "Main landing screen",
  "components": [
    // Array of components
  ],
  "globalStyles": {
    "backgroundColor": "#FFFFFF",
    "padding": 0
  }
}
```

## Update Screen Request

```json
PUT /api/screens/home

{
  "metadata": {
    "name": "Updated Home Screen",
    "description": "Updated description"
  },
  "components": [
    // Updated array of components
  ]
}
```

## Publish Screen Request

```json
PATCH /api/screens/home/publish

{
  "published": true
}
```

## Notes

- All `id` fields should be unique within a screen
- `className` supports standard Tailwind utility classes
- Component types are validated against the Zod schemas in `@sdui/schema`
- Timestamps are in ISO 8601 format
- Images should use HTTPS URLs
- The `onPress` field in buttons is an action identifier (string)

## Mobile Consumption

The mobile app:
1. Fetches this JSON from `GET /api/screens/{screenId}`
2. Validates against Zod schemas
3. Maps `type` to components via `ComponentRegistry`
4. Passes `props` directly to components
5. Parses `className` to React Native styles

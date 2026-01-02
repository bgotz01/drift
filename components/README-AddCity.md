# AddCity Component

A React component that allows users to add cities they've visited to their travel history.

## Features

- **City Autocomplete**: Uses the existing `CityAutocomplete` component for city selection
- **Visit Date**: Optional month/year picker for when the city was visited
- **First Year Visiting**: Optional year input for when they first visited the city
- **Validation**: Prevents duplicate cities and validates required fields
- **Status Feedback**: Shows loading, success, and error states
- **Authentication**: Requires user to be logged in

## Usage

### Basic Usage

```tsx
import AddCity from './components/AddCity';

function MyPage() {
    return (
        <div>
            <AddCity />
        </div>
    );
}
```

### With Callback

```tsx
import AddCity from './components/AddCity';

function MyPage() {
    const handleCityAdded = (cityName: string) => {
        console.log('City added:', cityName);
        // Refresh other components, show notifications, etc.
    };

    return (
        <div>
            <AddCity onCityAdded={handleCityAdded} />
        </div>
    );
}
```

### With Custom Styling

```tsx
import AddCity from './components/AddCity';

function MyPage() {
    return (
        <div>
            <AddCity className="my-custom-class shadow-lg" />
        </div>
    );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onCityAdded` | `(city: string) => void` | `undefined` | Callback function called when a city is successfully added |
| `className` | `string` | `''` | Additional CSS classes to apply to the component |

## API Integration

The component integrates with the `/api/user/visited-cities` endpoint:

- **POST**: Adds a new visited city
- **Validation**: Prevents duplicate cities per user
- **Authentication**: Requires valid session

## Database Schema

The component uses the `VisitedCity` model:

```prisma
model VisitedCity {
  id        String   @id @default(cuid())
  city      String   // Full city display name
  visitDate String?  // Optional month/year (e.g., "2024-03")
  firstYear Int?     // Optional first year visiting (e.g., 2023)
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  @@unique([userId, city])
}
```

## Companion Components

- **VisitedCitiesList**: Displays the list of cities a user has visited
- **CityManager**: Combines AddCity and VisitedCitiesList in one component

## States

- **Idle**: Default state, ready for input
- **Saving**: Submitting data to the server
- **Success**: City successfully added (auto-clears after 3 seconds)
- **Error**: Error occurred (auto-clears after 5 seconds)

## Dependencies

- `next-auth/react` for session management
- `CityAutocomplete` component for city selection
- Tailwind CSS for styling
# Live Match Center

A real-time football match tracking application built with Next.js 14, featuring live scores, match statistics, timeline events, and chat functionality.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** (Strict mode)
- **TanStack Query** (Server state management)
- **Zustand** (Client state management)
- **Socket.IO** (Real-time updates)
- **Tailwind CSS** (Styling)
- **React Hook Form + Zod** (Form validation)

## Architecture Approach

### State Management

- **TanStack Query**: Handles all server data fetching, caching, and synchronization for matches, stats, and timeline
- **Zustand**: Manages client-side UI state (user info, match filters)
- **Socket.IO**: Provides real-time updates that invalidate React Query cache

### API Integration

- **Next.js API Proxy**: Routes all external API calls through `/api/proxy/[...path]` to avoid CORS issues
- **Centralized API Client**: Single `apiClient` utility with error handling and type safety
- **Endpoints File**: Centralized endpoint definitions for maintainability

### Component Structure

- **Feature-based organization**: Components grouped by domain (match, chat, shared)
- **Composition pattern**: Small, focused components composed into larger features
- **Custom hooks**: Reusable logic extracted into hooks (useSocket, useUser, useMatches, useMatch)

### Real-time Updates

- Socket.IO client connects on app load
- Listens for `score_update`, `match_event`, `chat_message`, `typing_indicator`
- Updates trigger React Query cache invalidation for seamless UI updates
- Automatic reconnection with visual feedback

## Key Features

1. **Match Dashboard**: Grid view with live/upcoming/completed filters, real-time score updates
2. **Match Detail**: Live timeline with pagination (20 events per page), animated statistics bars, team badges
3. **Live Chat**: Real-time messaging with typing indicators, username persistence
4. **Error Handling**: Error boundaries, loading states, connection status indicators

## Trade-offs & Decisions

### 1. API Proxy vs Direct Calls

**Choice**: Next.js API proxy  
**Why**: Avoids CORS issues, keeps API keys server-side, enables request transformation  
**Trade-off**: Extra network hop, but negligible latency impact

### 2. Socket.IO Transport Strategy

**Choice**: Polling first, then upgrade to WebSocket  
**Why**: Better compatibility with restrictive networks/firewalls  
**Trade-off**: Slightly higher initial latency, but more reliable connections

### 3. Timeline Pagination

**Choice**: Client-side pagination (load 20 at a time)  
**Why**: Simple implementation, events array is manageable size  
**Trade-off**: All events loaded upfront, but acceptable for typical match event counts (<100)

### 4. State Management Split

**Choice**: React Query for server state, Zustand for UI state  
**Why**: Leverages each library's strengths (caching vs reactivity)  
**Trade-off**: Two state systems to learn, but clear separation of concerns

### 5. Form Validation

**Choice**: React Hook Form + Zod  
**Why**: Type-safe validation, excellent DX, minimal re-renders  
**Trade-off**: Additional bundle size, but worth it for form UX

### 6. Styling Approach

**Choice**: Tailwind CSS with utility classes  
**Why**: Fast development, consistent design system, small bundle  
**Trade-off**: Verbose className strings, but improved with component composition

### 7. TypeScript Strict Mode

**Choice**: Enabled strict mode  
**Why**: Catches bugs early, better IDE support, self-documenting code  
**Trade-off**: More upfront typing work, but pays off in maintenance

## Known Limitations

1. **Socket.IO Server**: Currently not accessible - app works via REST API but lacks real-time updates
2. **Chat Persistence**: Messages not persisted, lost on refresh (Socket.IO only)
3. **Optimistic Updates**: Not implemented - waits for server confirmation
4. **Offline Support**: No service worker or offline caching
5. **Mobile Optimization**: Responsive but not PWA-ready

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run production server
npm start
```

## Environment Variables

```env
NEXT_PUBLIC_API_BASE_URL=https://profootball.srv883830.hstgr.cloud
NEXT_PUBLIC_SOCKET_URL=https://profootball.srv883830.hstgr.cloud
```

## Project Structure

```
app/
├── api/                    # Next.js API routes (proxy)
├── components/
│   ├── chat/              # Chat components
│   ├── match/             # Match-related components
│   ├── shared/            # Reusable components
│   └── ui/                # Base UI components
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities (apiClient, socket, utils)
├── providers/             # Context providers
├── store/                 # Zustand stores
└── types/                 # TypeScript types
```

## Future Improvements

- Implement optimistic updates for better UX
- Add message persistence (database integration)
- Implement virtual scrolling for large event lists
- Add PWA support with offline mode
- Implement user authentication
- Add match predictions/betting features
- Implement push notifications

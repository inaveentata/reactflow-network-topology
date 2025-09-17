# React Flow Network Topology Visualizer

A modern network topology visualization application built with React Flow, featuring intelligent pathfinding, expandable network segments, and dynamic node management.

## 🚀 Features

### Core Functionality
- **Interactive Network Topology**: Visualize complex network infrastructures with drag-and-drop nodes
- **Intelligent Edge Routing**: Smart pathfinding that automatically routes connections around obstacles
- **Expandable Network Segments**: Detailed sub-topology views showing internal network structure
- **Dynamic Node Management**: Real-time status updates with color-coded health indicators
- **Responsive Layout**: Auto-layout using ELK (Eclipse Layout Kernel) for optimal node positioning

### Advanced Components
- **Smart Edges**: A* pathfinding algorithm for intelligent connection routing
- **Custom Nodes**: Specialized network device representations (routers, switches, etc.)
- **Expandable Edges**: Detailed network segment visualization with grid-based sub-nodes
- **Connection Lines**: Dynamic connection indicators with status-based styling

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development with full IntelliSense
- **React Flow** - Powerful node-based editor and interactive diagrams
- **Vite** - Fast build tool with HMR (Hot Module Replacement)
- **ELK Layout** - Automatic graph layout algorithms
- **Tailwind CSS** - Utility-first CSS framework

## 📁 Project Structure

```
src/
├── components/
│   └── flow-ui/
│       ├── CustomEdges/           # Edge components with pathfinding
│       │   ├── SmartEdge.tsx      # Intelligent edge routing
│       │   ├── CustomEdge.tsx     # Status-based edge styling
│       │   └── functions/         # Pathfinding algorithms
│       ├── ExpandableEdge/        # Modular expandable edge components
│       │   ├── index.tsx          # Main expandable edge component
│       │   ├── GridNodes.tsx      # Grid node rendering
│       │   ├── Connections.tsx    # Connection path rendering
│       │   ├── utils.ts           # Grid calculations and positioning
│       │   ├── connections.ts     # Connection path generation
│       │   ├── types.ts           # TypeScript definitions
│       │   └── config.ts          # Configuration constants
│       ├── CustomNode.tsx         # Network device nodes
│       ├── CustomHandle.tsx       # Connection handles
│       └── CustomConnectionLine.tsx
├── hooks/
│   └── useElkLayout.ts           # Auto-layout hook
├── mock-data/                    # Sample network data
│   ├── nodes.ts                  # Node definitions
│   └── edges.ts                  # Edge definitions
└── utils/
    └── layout.ts                 # Layout utilities
```

## 🎯 Key Components

### SmartEdge
Intelligent edge routing with A* pathfinding algorithm that automatically navigates around obstacles:
- **Pathfinding**: Avoids node collisions with smart routing
- **Dynamic Updates**: Recalculates paths when nodes move
- **Configurable**: Customizable grid resolution and padding

### ExpandableEdge
Advanced network segment visualization showing internal topology:
- **Grid-based Layout**: Dynamic grid generation based on network complexity
- **Status Indicators**: Color-coded nodes showing health status
- **Interactive Connections**: Curved and horizontal connection paths
- **Responsive Positioning**: Maintains alignment when parent nodes move

### Custom Nodes
Specialized network device representations:
- **Status-based Styling**: Visual indicators for healthy, problematic, and idle states
- **Device Information**: IP addresses, locations, and device types
- **Interactive Handles**: Connection points for network links

## 🚦 Node Status System

- **🟢 Healthy**: Operational devices with normal status
- **🔴 Problematic**: Devices with issues requiring attention  
- **⚫ Idle**: Inactive or standby devices

## 🎨 Styling & Theming

The application uses a modern design system with:
- **Color-coded Status**: Consistent visual language for device states
- **Responsive Design**: Adapts to different screen sizes
- **Dark/Light Mode**: Theme support for different environments
- **Custom Styling**: Tailored appearance for network visualization

## 🔧 Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

### Development Scripts
- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler check

## 🧪 Testing & Quality

- **TypeScript**: Full type safety with strict mode enabled
- **ESLint**: Code quality and consistency checks
- **Hot Module Replacement**: Instant updates during development
- **Build Optimization**: Vite's optimized production builds

## 📈 Performance Features

- **Lazy Loading**: Components loaded on demand
- **Optimized Rendering**: Efficient React Flow rendering
- **Smart Caching**: Intelligent caching of layout calculations
- **Memory Management**: Proper cleanup of event listeners and subscriptions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


## 🙏 Acknowledgments

- **React Flow** - For the excellent node-based editor framework
- **ELK** - For automatic layout algorithms
- **Vite** - For the fast and modern build tooling

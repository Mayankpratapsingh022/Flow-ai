# FlowBoard - Whiteboarding Tool

A powerful whiteboarding tool built with React Flow for creating diagrams, flowcharts, and visual content. Features animated nodes, drawing capabilities, and multiple export formats.

## Features

### 🎨 Drawing Tools
- **Select Tool**: Select and move nodes and edges
- **Hand Tool**: Pan around the canvas
- **Pen Tool**: Freehand drawing with customizable colors and stroke width
- **Text Tool**: Add editable text nodes
- **Shape Tools**: Rectangle, Circle, and Triangle shapes
- **Animated Nodes**: Create animated nodes with various effects

### 🎭 Animated Nodes
- **Pulse Animation**: Gentle pulsing effect
- **Bounce Animation**: Bouncing motion
- **Shake Animation**: Shaking effect
- **Glow Animation**: Glowing with shadow effects
- **Rotate Animation**: Continuous rotation

### 📤 Export Options
- **PNG Export**: High-quality image export
- **PDF Export**: Multi-page PDF with automatic page breaks
- **GIF Export**: Animated GIF with multiple frames

### 🛠️ Additional Features
- **Real-time Editing**: Double-click any node to edit its content
- **Responsive Design**: Works on desktop and mobile devices
- **Touch Support**: Full touch support for drawing and interaction
- **Undo/Redo**: History management (UI ready)
- **Save/Load**: Project persistence (UI ready)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd flow
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Basic Drawing
1. Select the **Pen Tool** from the toolbar
2. Click and drag on the canvas to draw
3. Use different colors and stroke widths for variety

### Adding Nodes
1. Select a tool (Text, Rectangle, Circle, Triangle, or Animated)
2. Click anywhere on the canvas to place the node
3. Double-click the node to edit its content

### Creating Connections
1. Hover over a node to see connection handles
2. Drag from one handle to another to create connections
3. Connections are automatically created between compatible nodes

### Exporting Your Work
1. Click the **Export** button in the toolbar
2. Choose your preferred format (PNG, PDF, or GIF)
3. Click **Export** to download your whiteboard

### Animated Nodes
1. Select the **Animated** tool
2. Click on the canvas to place an animated node
3. The node will automatically animate with a pulse effect
4. Double-click to edit the content

## Customization

### Node Styling
- Double-click any node to edit its content
- Text nodes support multi-line text
- Shape nodes can be resized and styled
- Animated nodes support different animation types

### Drawing Customization
- The pen tool supports different colors and stroke widths
- Drawing paths are preserved and can be exported
- Touch devices are fully supported

## Technical Details

### Built With
- **Next.js 15**: React framework
- **React Flow**: Node-based editor
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Lucide React**: Icons
- **html2canvas**: Canvas rendering for exports
- **jsPDF**: PDF generation
- **gif.js**: GIF animation creation

### Architecture
- **Component-based**: Modular React components
- **Type-safe**: Full TypeScript support
- **Responsive**: Mobile-first design
- **Accessible**: Keyboard and screen reader support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Roadmap

- [ ] Collaborative editing
- [ ] More animation types
- [ ] Custom node templates
- [ ] Plugin system
- [ ] Cloud storage integration
- [ ] Advanced drawing tools (eraser, shapes)
- [ ] Layer management
- [ ] Grid and snap-to-grid
- [ ] Keyboard shortcuts
- [ ] Theme customization
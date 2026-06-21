# FML Cargo Load Configurator — GitHub README.md

Here's a complete `README.md` file for your GitHub repository:

---

```markdown
# 🚚 FML Cargo Load Configurator

<div align="center">

**A multi-truck load planning tool for freight logistics, with South African regulatory compliance and cargo rotation optimization.**

[![Version](https://img.shields.io/badge/version-3.1-blue.svg)](https://github.com/yourusername/fml-cargo-configurator)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Demo](#demo)
- [Quick Start](#quick-start)
- [How It Works](#how-it-works)
- [Truck Fleet Specifications](#truck-fleet-specifications)
- [Regulatory Compliance](#regulatory-compliance)
- [File Formats](#file-formats)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Project Structure](#project-structure)
- [Development](#development)
- [License](#license)

---

## Overview

**FML Cargo Load Configurator** is a single-file HTML application that helps freight logistics staff:

- **Select the right trucks** for any shipment
- **Optimize cargo distribution** across multiple vehicles
- **Rotate cargo** (swap L×W) to maximize space utilization
- **Ensure regulatory compliance** with South African axle load limits
- **Export load plans** for dispatch and driver instructions

**Built for:** Logistics dispatchers, freight planners, and warehouse operations teams who need to quickly determine which trucks are needed for incoming cargo.

---

## Features

### 🚛 Multi-Truck Fleet Planning
- Automatically distributes cargo across **multiple trucks** when a single truck isn't enough
- Supports 5 truck types: 8-9T, 10-14T, 24-26T, 34T, and 56T Superlink
- Shows **utilization percentage** for each truck

### 🔄 Cargo Rotation
- Click the **↻ button** next to any item to swap Length and Width
- The algorithm **automatically tries both orientations** to find the best fit
- Rotated items are visually marked with a purple badge

### 📦 Data Management
- **Import CSV** files with cargo data
- **Paste from Excel** (copy cells directly)
- **Add custom items** manually
- **Reset to default** dataset
- **Auto-save** selections to browser localStorage

### 📄 Export & Share
- **Export** complete fleet plan as a text file
- **Copy** load plan summary to clipboard
- **Share** load plans with dispatch teams

### 🏛️ Regulatory Compliance (South Africa)
- Respects **axle load limits**: single 9T, tandem 18T, tridem 24T
- Displays legal weight limits for each truck
- Shows compliance status in exported plans

### 📱 Responsive Design
- Works on **desktop, tablet, and mobile** devices
- Touch-friendly interface for warehouse use

---

## Demo

### Main Interface

```
┌─────────────────────────────────────────────────────────────┐
│  🚚 FML Load Configurator       ⚡ Fleet Planner  v3.1    │
├─────────────────────────────────────────────────────────────┤
│  [📦 All] [🗑️ Clear] [🚚 Plan Fleet] [⚡ By Weight]      │
│  [📤 CSV] [🔄 Reset]  0 items   ↻ Click to rotate items   │
├──────────────┬──────────────────────────────────────────────┤
│ 📦 Cargo     │ 📋 Fleet Load Plan (with rotation)          │
│              │                                              │
│ ☑ BA9999     │ ┌──────────────────────────────────────────┐ │
│   TEST1      │ │ 🚛 Truck 1: 34T  Tridem + steer  94%   │ │
│   4.5×2.2m   │ │ Weight: 29.8T / 31.7T   Items: 3        │ │
│   12.5T  ↻   │ │ [████████████████████████████░░░░] 94%   │ │
│              │ │ BA9999(12.5T) BA9998(8.2T) BA9997(4.8T) │ │
│ ☑ BA9998     │ │ [▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬]      │ │
│   TEST2      │ │ 0m                              13.5m    │ │
│   3.2×1.8m   │ └──────────────────────────────────────────┘ │
│   8.2T   ↻   │                                              │
│              │ ┌──────────────────────────────────────────┐ │
│ ☑ BA9997     │ │ 🚛 Truck 2: 34T  Tridem + steer  65%   │ │
│   TEST3      │ │ Weight: 20.7T / 31.7T   Items: 2        │ │
│   2.1×1.5m   │ │ [████████████████████░░░░░░░░░░░░] 65%   │ │
│   4.8T   ↻   │ │ BA10000(8.2T) BA10001(12.5T)            │ │
│              │ └──────────────────────────────────────────┘ │
│  Items: 3    │                                              │
│  Total: 25.5T│  [📄 Export] [📋 Copy] [✕ Clear]           │
├──────────────┴──────────────────────────────────────────────┤
│ FML Freight Solutions — Multi-Truck Configurator v3.1      │
│ Data: 52 items · SA limits: single 9T, tandem 18T, tridem 24T │
└─────────────────────────────────────────────────────────────┘
```

---

## Quick Start

### Option 1: Direct Download (Easiest)

1. **Download** `FML-Cargo-Configurator.html` from this repository
2. **Double-click** the file to open in your web browser
3. **Start using** immediately — no installation required!

### Option 2: Clone Repository

```bash
git clone https://github.com/yourusername/fml-cargo-configurator.git
cd fml-cargo-configurator
open FML-Cargo-Configurator.html
```

### Option 3: Host Online (Free)

Drag and drop the HTML file to:
- **[Netlify](https://app.netlify.com/)** — drag and drop deployment
- **[GitHub Pages](https://pages.github.com/)** — public hosting
- **[Vercel](https://vercel.com/)** — one-click deployment

---

## How It Works

### 1. Select Cargo
- Check the boxes next to items you want to ship
- Use the **↻ button** to rotate items (swap L and W)
- Search by BA Order or Model name

### 2. Plan Fleet
- Click **"Plan Fleet"** to automatically distribute cargo across trucks
- Click **"By Weight"** for density-based optimization
- The system tries **every truck type** and **both orientations** for each item

### 3. Review Results
- Each truck card shows:
  - Truck type and utilization percentage
  - Weight, length, and area usage
  - Items loaded (rotated items marked with ↻)
  - Visual truck bed representation

### 4. Export
- Click **"Export"** for a complete text file
- Click **"Copy"** for a quick summary

---

## Truck Fleet Specifications

| Truck Type | Max Legal Weight | Bed Length | Bed Width | Axle Configuration |
|------------|------------------|------------|-----------|-------------------|
| **8-9T** | 9,000 kg | 4.2m | 2.1m | Single axle |
| **10-14T** | 18,000 kg | 6.0m | 2.3m | Tandem axles |
| **24-26T** | 24,000 kg | 7.8m | 2.4m | Tridem axles |
| **34T** | 31,700 kg | 13.5m | 2.5m | Tridem + steering |
| **56T Superlink** | 56,000 kg | 18.0m | 2.5m | Multi-axle (GCM) |

---

## Regulatory Compliance

The tool implements **South African National Road Traffic Act (Act 93 of 1996)** axle limits:

| Axle Type | Legal Limit |
|-----------|-------------|
| Single axle (non-steering) | 9,000 kg |
| Tandem axle unit (2 axles) | 18,000 kg |
| Tridem axle unit (3 axles) | 24,000 kg |
| Steering axle | 7,700 kg |
| Gross Combination Mass (GCM) | 56,000 kg |

**All load plans include a regulatory compliance summary** in exported files.

---

## File Formats

### CSV Import Format

Your CSV file should have these headers (order doesn't matter):

```csv
BA Order,Model,L,W,H,T
BA3073,DE88GC,2.3,1.12,1.62,1.358
BA3074,DE88GC,2.3,1.12,1.62,1.358
```

**Accepted header variations:**
- `BA Order`, `BAOrder`, `Order` → BA Order
- `Model` → Model
- `L`, `Length` → Length (meters)
- `W`, `Width` → Width (meters)
- `H`, `Height` → Height (meters)
- `T`, `Weight`, `Tons` → Weight (tons)

### Export Format

Exported files include:
- Complete fleet plan with all trucks
- Items loaded on each truck
- Weight, length, and area utilization
- Rotation status (↻ for rotated items)
- Regulatory compliance summary
- Date/time stamp

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + 1` | Run "Plan Fleet" |
| `Ctrl + 2` | Run "By Weight" |
| `Ctrl + A` | Select all items |
| `Escape` | Clear all selections |

---

## Project Structure

```
fml-cargo-configurator/
│
├── FML-Cargo-Configurator.html    # Complete single-file application
├── README.md                       # This file
└── LICENSE                         # MIT License
```

**This is a single-file application** — all HTML, CSS, and JavaScript are in one file.

---

## Development

### Adding New Truck Types

Edit the `TRUCKS` array in the `<script>` section:

```javascript
const TRUCKS = [
    { 
        name: 'New Truck', 
        maxWeight: 20, 
        bedLength: 8.0, 
        bedWidth: 2.5, 
        bedHeight: 2.7,
        axles: 'tridem',
        maxLegalWeight: 24,
        description: 'Description of new truck',
        color: '#yourColor'
    },
    // ...
];
```

### Customizing Default Cargo Data

Edit the `DEFAULT_CARGO_ITEMS` array:

```javascript
const DEFAULT_CARGO_ITEMS = [
    { baOrder: 'BA0001', model: 'CUSTOM', L: 2.5, W: 1.5, H: 1.8, T: 3.2, rotated: false },
    // ...
];
```

### Adding New Features

1. Open `FML-Cargo-Configurator.html` in your editor
2. Add new functions in the `<script>` section
3. Add new UI elements in the HTML body

---

## Browser Compatibility

| Browser | Support |
|---------|---------|
| Google Chrome | ✅ Fully supported |
| Mozilla Firefox | ✅ Fully supported |
| Microsoft Edge | ✅ Fully supported |
| Safari | ✅ Fully supported |
| Mobile browsers | ✅ Fully supported |

---

## Contributing

Contributions are welcome! Here's how:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** changes: `git commit -m 'Add amazing feature'`
4. **Push** to branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

### Development Guidelines

- Keep the **single-file structure** (all code in one HTML file)
- Use **semantic HTML** and **progressive enhancement**
- Test on **mobile and desktop** browsers
- Add **comments** for complex logic

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- **South African National Road Traffic Act (Act 93 of 1996)** — Regulatory framework
- **FML Freight Solutions** — Real-world logistics use case
- **All contributors** — Testing and feedback

---

## Contact

- **Issues**: [GitHub Issues](https://github.com/yourusername/fml-cargo-configurator/issues)
- **Email**: your.email@example.com

---

<div align="center">

**Made with ❤️ for logistics professionals**

[⬆ Back to Top](#fml-cargo-load-configurator)

</div>
```

---

## How to Use This README

1. **Save** this content as `README.md` in your GitHub repository
2. **Replace** `yourusername` with your GitHub username
3. **Replace** `your.email@example.com` with your email address
4. **Add** a `LICENSE` file (MIT recommended)
5. **Commit** and push to GitHub

The README will automatically display on your GitHub repository page!
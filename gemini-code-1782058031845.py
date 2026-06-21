import os
from pathlib import Path

# Define the root directory name
ROOT_DIR = "fml-cargo-configurator"

# A structured representation of directories and files to create.
# Empty dictionaries represent directories; lists contain file names inside a folder.
PROJECT_STRUCTURE = {
    # Base structure
    "": [
        "index.html",
        ".gitignore",
        "package.json",
        "package-lock.json",
        "tsconfig.json",
        "tsconfig.node.json",
        "vite.config.ts",
        "jest.config.js",
        ".eslintrc.js",
        ".prettierrc"
    ],
    "src": ["index.tsx", "App.tsx"],
    "src/types": ["index.ts", "cargo.ts", "truck.ts", "loadPlan.ts"],
    "src/components/Layout": ["Header.tsx", "Footer.tsx", "Sidebar.tsx"],
    "src/components/CargoList": ["CargoList.tsx", "CargoItem.tsx", "CargoFilter.tsx", "CargoSummary.tsx"],
    "src/components/LoadPlan": [
        "LoadPlanViewer.tsx", "TruckSelector.tsx", "TruckVisualizer.tsx", 
        "UtilizationBars.tsx", "ItemList.tsx", "SkippedItems.tsx"
    ],
    "src/components/Controls": ["ActionButtons.tsx", "ExportButtons.tsx", "ModeSelector.tsx"],
    "src/components/Common": ["Badge.tsx", "ProgressBar.tsx", "Spinner.tsx", "Modal.tsx"],
    "src/data": ["trucks.ts", "cargoItems.ts", "sampleLoads.ts"],
    "src/utils": ["loadOptimizer.ts", "calculators.ts", "formatters.ts", "validators.ts", "export.ts"],
    "src/hooks": ["useCargoSelection.ts", "useLoadPlan.ts", "useTruckFilter.ts", "useLocalStorage.ts"],
    "src/context": ["CargoContext.tsx", "TruckContext.tsx", "LoadPlanContext.tsx"],
    "src/services": ["api.ts", "firebase.ts", "storage.ts"],
    "src/styles": ["global.css", "themes.css", "components.css"],
    "src/assets/images": ["logo.svg", "favicon.ico"],
    "src/assets/images/truck-icons": ["8-9t.svg", "10-14t.svg", "24-26t.svg", "34t.svg", "superlink.svg"],
    "src/assets/fonts": [],
    "public": ["index.html", "manifest.json", "robots.txt", "sitemap.xml"],
    "config": ["webpack.config.js", "vite.config.ts", "tailwind.config.js", "postcss.config.js"],
    "config/env": [".env.development", ".env.production", ".env.test"],
    "tests/unit": ["calculators.test.ts", "optimizers.test.ts", "formatters.test.ts"],
    "tests/integration": ["loadPlan.test.ts", "export.test.ts"],
    "tests/e2e": ["loadPlan.spec.ts", "navigation.spec.ts"],
    "docs": ["README.md", "API.md", "USER_GUIDE.md", "DEPLOYMENT.md", "CHANGELOG.md"],
    "scripts": ["build.sh", "deploy.sh", "test.sh"],
    ".husky": ["pre-commit"],
    "docker": ["Dockerfile", "docker-compose.yml", ".dockerignore"]
}


def generate_scaffold():
    root_path = Path(ROOT_DIR)
    
    print(f"🚀 Initializing project scaffold in: {root_path.resolve()}")
    
    # Track metrics for output info
    dir_count = 0
    file_count = 0

    for rel_dir, files in PROJECT_STRUCTURE.items():
        # Combine root directory with relative path
        target_dir = root_path / rel_dir if rel_dir else root_path
        
        # Safe directory creation
        if not target_dir.exists():
            target_dir.mkdir(parents=True, exist_ok=True)
            dir_count += 1
            
        # Create empty placeholder files
        for filename in files:
            file_path = target_dir / filename
            if not file_path.exists():
                file_path.touch()
                file_count += 1
                
    print("\n✨ Done! Scaffold generation complete.")
    print(f"📊 Created {dir_count} directories and {file_count} empty files.")


if __name__ == "__main__":
    generate_scaffold()
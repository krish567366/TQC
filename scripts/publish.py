#!/usr/bin/env python3
"""
TQC Publication Script
Automates the publication process for the Topological Quantum Compiler
"""

import subprocess
import sys
import os
from pathlib import Path

def run_command(cmd, description):
    """Run a shell command with error handling."""
    print(f"\n🚀 {description}...")
    try:
        result = subprocess.run(cmd, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ Success: {description}")
        if result.stdout:
            print(f"Output: {result.stdout}")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed: {description}")
        print(f"Error: {e.stderr}")
        return False

def check_prerequisites():
    """Check if all required tools are installed."""
    print("🔍 Checking prerequisites...")
    
    tools = [
        ("python", "Python interpreter"),
        ("git", "Git version control"),
        ("pip", "Python package manager"),
        ("mkdocs", "Documentation generator")
    ]
    
    all_good = True
    for tool, description in tools:
        try:
            subprocess.run([tool, "--version"], capture_output=True, check=True)
            print(f"✅ {description} is available")
        except (subprocess.CalledProcessError, FileNotFoundError):
            print(f"❌ {description} is not available")
            all_good = False
    
    return all_good

def build_package():
    """Build the TQC package."""
    commands = [
        ("python -m pip install --upgrade build twine", "Installing build tools"),
        ("python -m build", "Building package"),
        ("python -m twine check dist/*", "Validating package")
    ]
    
    for cmd, desc in commands:
        if not run_command(cmd, desc):
            return False
    return True

def run_tests():
    """Run the test suite."""
    return run_command("python -m pytest tests/ -v", "Running tests")

def build_docs():
    """Build and serve documentation."""
    commands = [
        ("mkdocs build", "Building documentation"),
        ("mkdocs serve --dev-addr=127.0.0.1:8002", "Starting docs server")
    ]
    
    for cmd, desc in commands:
        if "serve" in cmd:
            print(f"\n🚀 {desc}...")
            print("📖 Documentation will be available at http://127.0.0.1:8002")
            print("Press Ctrl+C to stop the server")
            try:
                subprocess.run(cmd, shell=True)
            except KeyboardInterrupt:
                print("\n✅ Documentation server stopped")
        else:
            if not run_command(cmd, desc):
                return False
    return True

def prepare_release():
    """Prepare GitHub release."""
    print("\n📦 Preparing GitHub release...")
    
    # Check if we're in a git repository
    if not Path(".git").exists():
        print("❌ Not in a git repository. Please run from TQC root directory.")
        return False
    
    commands = [
        ("git add .", "Staging all changes"),
        ("git status", "Checking git status"),
    ]
    
    for cmd, desc in commands:
        if not run_command(cmd, desc):
            return False
    
    print("\n📝 Ready to commit and tag release")
    print("Next steps:")
    print("1. git commit -m 'Prepare v0.1.0 release'")
    print("2. git tag v0.1.0")
    print("3. git push origin main --tags")
    
    return True

def publish_to_pypi():
    """Publish package to PyPI."""
    print("\n🐍 Publishing to PyPI...")
    print("⚠️  Make sure you have PyPI credentials configured!")
    
    response = input("Publish to TEST PyPI first? (y/n): ")
    if response.lower() == 'y':
        if not run_command("python -m twine upload --repository testpypi dist/*", 
                          "Uploading to Test PyPI"):
            return False
        
        print("✅ Test upload successful!")
        print("🔗 Check: https://test.pypi.org/project/topological-quantum-compiler/")
        
        response = input("Proceed with production PyPI? (y/n): ")
        if response.lower() != 'y':
            return True
    
    return run_command("python -m twine upload dist/*", "Uploading to PyPI")

def main():
    """Main publication workflow."""
    print("🎯 TQC Publication Script")
    print("=" * 50)
    
    # Change to TQC directory
    if Path("TQC").exists():
        os.chdir("TQC")
    elif not Path("pyproject.toml").exists():
        print("❌ Please run from TQC directory or parent directory")
        sys.exit(1)
    
    # Check prerequisites
    if not check_prerequisites():
        print("\n❌ Please install missing prerequisites")
        sys.exit(1)
    
    print("\n📋 Publication Options:")
    print("1. Run tests")
    print("2. Build package")
    print("3. Build documentation") 
    print("4. Prepare GitHub release")
    print("5. Publish to PyPI")
    print("6. Full publication workflow")
    print("0. Exit")
    
    while True:
        choice = input("\nSelect option (0-6): ")
        
        if choice == "0":
            print("👋 Goodbye!")
            break
        elif choice == "1":
            run_tests()
        elif choice == "2":
            build_package()
        elif choice == "3":
            build_docs()
        elif choice == "4":
            prepare_release()
        elif choice == "5":
            publish_to_pypi()
        elif choice == "6":
            print("\n🚀 Starting full publication workflow...")
            if (run_tests() and 
                build_package() and 
                prepare_release()):
                print("\n✅ Publication preparation complete!")
                print("\n📋 Next steps:")
                print("1. Review and commit changes")
                print("2. Create GitHub release")
                print("3. Publish to PyPI")
                print("4. Deploy documentation")
                print("5. Submit research paper")
                print("6. File patent application")
            else:
                print("❌ Publication workflow failed")
        else:
            print("❌ Invalid choice")

if __name__ == "__main__":
    main()

# API Reference

The TQC API is organized into several key modules, each handling different aspects of topological quantum compilation.

## Overview

TQC provides a clean, well-documented Python API for topological quantum compilation:

```python
import tqc

# Main components
compiler = tqc.TopologicalCompiler(tqc.FibonacciAnyons())
braid = tqc.BraidWord([tqc.BraidGenerator(0, tqc.BraidDirection.OVER)], 2) 
simulator = tqc.AnyonicSimulator(tqc.FibonacciAnyons())
optimizer = tqc.BraidOptimizer(tqc.FibonacciAnyons())
```

## Core Modules

### Compiler Module
::: tqc.compiler

The main compilation engine that translates quantum circuits to braid sequences.

Key Classes:
- `TopologicalCompiler` - Main compiler class
- `CompilationResult` - Results of compilation process

### Anyons Module  
::: tqc.anyons

Anyon types and their mathematical properties.

Key Classes:
- `AnyonType` - Abstract base class for anyon types
- `FibonacciAnyons` - Fibonacci anyon implementation
- `IsingAnyons` - Ising anyon implementation

### Braids Module
::: tqc.braids

Braid group operations and representations.

Key Classes:
- `BraidWord` - Sequence of braid generators
- `BraidGenerator` - Single braiding operation
- `BraidDirection` - Direction enumeration (OVER/UNDER)

### Simulation Module
::: tqc.simulation

Efficient simulation of anyonic quantum systems.

Key Classes:
- `AnyonicSimulator` - Main simulation engine
- `AnyonicState` - Quantum state of anyonic system  
- `SimulationResult` - Results of simulation

### Optimization Module
::: tqc.optimization

Algorithms for optimizing braid sequences.

Key Classes:
- `BraidOptimizer` - Main optimization engine
- `OptimizationStrategy` - Abstract optimization strategy
- `SolovayKitaevApproximation` - SK algorithm implementation

## Utility Functions

### Factory Functions

```python
# Create compiler with anyon type name
compiler = tqc.create_compiler('fibonacci', optimization_level=2)

# Get supported anyon types
anyon_types = tqc.get_supported_anyons()
print(anyon_types)  # ['fibonacci', 'ising', 'su2_k3']
```

### Version Information

```python  
import tqc
print(tqc.__version__)  # Current TQC version
```

## Detailed API Documentation

For complete API documentation with all classes, methods, and parameters, see the individual module pages:

- [Compiler API](api/compiler.md)
- [Anyons API](api/anyons.md) 
- [Braids API](api/braids.md)
- [Simulation API](api/simulation.md)
- [Optimization API](api/optimization.md)

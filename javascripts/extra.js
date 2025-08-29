/* Extra JavaScript for TQC Documentation */

// Initialize Mermaid with custom configuration
document.addEventListener('DOMContentLoaded', function() {
  // Mermaid configuration
  if (typeof mermaid !== 'undefined') {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'base',
      themeVariables: {
        primaryColor: '#673ab7',
        primaryTextColor: '#ffffff',
        primaryBorderColor: '#9c27b0',
        lineColor: '#666666',
        secondaryColor: '#1976d2',
        tertiaryColor: '#f57c00',
        background: '#ffffff',
        mainBkg: '#ffffff',
        secondBkg: '#f5f5f5',
        tertiaryBkg: '#e8e8e8'
      },
      flowchart: {
        useMaxWidth: true,
        htmlLabels: true,
        curve: 'cardinal'
      },
      sequence: {
        diagramMarginX: 50,
        diagramMarginY: 10,
        actorMargin: 50,
        width: 150,
        height: 65,
        boxMargin: 10,
        boxTextMargin: 5,
        noteMargin: 10,
        messageMargin: 35,
        mirrorActors: true,
        bottomMarginAdj: 1,
        useMaxWidth: true,
        rightAngles: false,
        showSequenceNumbers: false
      },
      gantt: {
        leftPadding: 75,
        gridLineStartPadding: 35,
        fontSize: 11,
        fontFamily: '"Roboto", sans-serif',
        sectionFontSize: 24,
        numberSectionStyles: 4
      }
    });

    // Update Mermaid theme based on Material theme
    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'data-md-color-scheme') {
          const isDark = document.body.getAttribute('data-md-color-scheme') === 'slate';
          mermaid.initialize({
            theme: isDark ? 'dark' : 'base',
            themeVariables: isDark ? {
              primaryColor: '#9c27b0',
              primaryTextColor: '#ffffff',
              primaryBorderColor: '#673ab7',
              lineColor: '#999999',
              secondaryColor: '#1976d2',
              tertiaryColor: '#f57c00',
              background: '#1e1e1e',
              mainBkg: '#1e1e1e',
              secondBkg: '#2a2a2a',
              tertiaryBkg: '#333333'
            } : {
              primaryColor: '#673ab7',
              primaryTextColor: '#ffffff',
              primaryBorderColor: '#9c27b0',
              lineColor: '#666666',
              secondaryColor: '#1976d2',
              tertiaryColor: '#f57c00',
              background: '#ffffff',
              mainBkg: '#ffffff',
              secondBkg: '#f5f5f5',
              tertiaryBkg: '#e8e8e8'
            }
          });
          mermaid.init();
        }
      });
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['data-md-color-scheme']
    });
  }

  // Interactive code examples
  const codeBlocks = document.querySelectorAll('pre code');
  codeBlocks.forEach(function(block) {
    if (block.classList.contains('language-python')) {
      // Add run button for Python examples
      const runButton = document.createElement('button');
      runButton.textContent = '▶ Try it';
      runButton.className = 'md-button md-button--primary run-code-btn';
      runButton.style.marginTop = '0.5em';
      runButton.addEventListener('click', function() {
        // This would integrate with a code execution service
        console.log('Code execution requested:', block.textContent);
        showNotification('Code execution feature coming soon!', 'info');
      });
      block.parentNode.appendChild(runButton);
    }
  });

  // Quantum state visualization
  function animateQuantumStates() {
    const quantumElements = document.querySelectorAll('.quantum-state');
    quantumElements.forEach(function(element) {
      element.addEventListener('mouseenter', function() {
        this.style.animation = 'quantum-pulse 0.5s ease-in-out 3';
      });
    });
  }

  // Braid diagram interactions
  function initializeBraidInteractions() {
    const braidElements = document.querySelectorAll('.braid-crossing');
    braidElements.forEach(function(element) {
      element.addEventListener('click', function() {
        this.style.animation = 'braid-cross 1s ease-in-out';
        setTimeout(() => {
          this.style.animation = '';
        }, 1000);
      });
    });
  }

  // Performance metrics counter animation
  function animateMetrics() {
    const metricValues = document.querySelectorAll('.metric-value');
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const target = entry.target;
          const value = parseInt(target.textContent);
          if (!isNaN(value)) {
            animateValue(target, 0, value, 2000);
          }
        }
      });
    });

    metricValues.forEach(function(metric) {
      observer.observe(metric);
    });
  }

  function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16); // 60 FPS
    let current = start;
    
    const timer = setInterval(function() {
      current += increment;
      if (current >= end) {
        element.textContent = end;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, 16);
  }

  // Notification system
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `md-banner md-banner--${type}`;
    notification.innerHTML = `
      <div class="md-banner__inner md-grid md-typeset">
        <p>${message}</p>
        <button class="md-banner__button md-icon" onclick="this.parentElement.parentElement.remove()">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
        </button>
      </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(function() {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 5000);
  }

  // Search enhancement for quantum computing terms
  function enhanceSearch() {
    const searchInput = document.querySelector('input[data-md-component="search-query"]');
    if (searchInput) {
      const quantumTerms = {
        'anyon': 'anyonic quasiparticles, topological quantum computing',
        'braid': 'braiding operations, topological quantum gates',
        'fibonacci': 'Fibonacci anyons, universal quantum computation',
        'ising': 'Ising anyons, Majorana fermions',
        'topological': 'topologically protected quantum computation',
        'fault tolerant': 'error correction, quantum error mitigation'
      };

      searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        for (const [term, description] of Object.entries(quantumTerms)) {
          if (query.includes(term) && query.length > 2) {
            // Could add search suggestions here
            console.log(`Enhanced search for: ${term} - ${description}`);
          }
        }
      });
    }
  }

  // Initialize all interactive features
  animateQuantumStates();
  initializeBraidInteractions();
  animateMetrics();
  enhanceSearch();

  // Add copy-to-clipboard functionality
  const copyButtons = document.querySelectorAll('.md-clipboard');
  copyButtons.forEach(function(button) {
    button.addEventListener('click', function() {
      showNotification('Code copied to clipboard!', 'success');
    });
  });

  // Console welcome message
  console.log(`
╔══════════════════════════════════════════════════╗
║  🌟 Topological Quantum Compiler (TQC) Docs     ║
║                                                  ║
║  Welcome to the future of quantum computing!     ║
║  Explore fault-tolerant quantum algorithms       ║
║  through topological protection.                 ║
║                                                  ║
║  GitHub: https://github.com/krish567366/TQC     ║
╚══════════════════════════════════════════════════╝
  `);
});

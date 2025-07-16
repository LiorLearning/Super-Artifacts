# Sound Train Game - Accessibility Improvement Plan

## Phase 1: Critical Issues (Week 1)

### 1. Semantic Structure (WCAG 1.3.1, 1.3.2)
**Priority: HIGH**

#### Game Screen Headers
- [ ] Add semantic headings to each game screen
- [ ] Add landmarks (main, navigation) 
- [ ] Add screen descriptions for screen readers

```tsx
// Add to each screen component
<main role="main" aria-labelledby="screen-title">
  <h1 id="screen-title">Sound Train - Level {level}</h1>
  <h2>Identify words that start with the {letter} sound</h2>
  {/* existing content */}
</main>
```

#### Focus Management Improvements
- [ ] Add skip links for keyboard users
- [ ] Ensure focus moves logically between game elements
- [ ] Add focus trapping within active game area

### 2. Alt Text Improvements (WCAG 1.1.1)
**Priority: HIGH**

#### Specific Image Updates Needed:
```tsx
// In SecondScreen/Step0.tsx - Line 445
<img src={images.train} 
  alt="Progress indicator: train showing completion of {currentWord} out of {totalWords} words" 
  style={{...}} />

// In background.tsx - Lines 32, 36
<img src={light ? images.greenlight : images.redlight} 
  alt={light ? "Correct answer - green light showing success" : "Incorrect answer - red light, try again"} />

<img src={images.station} 
  alt={`Train station destination${highlightStation ? ' - currently highlighted for word delivery' : ''}`} />
```

#### Progress Elements
- [ ] Add aria-live regions for dynamic progress updates
- [ ] Ensure progress bar has proper labels

### 3. Color Contrast Audit (WCAG 1.4.3, 1.4.11)
**Priority: HIGH**

#### Automated Testing Required:
- [ ] Run axe-core or similar tool on all game screens
- [ ] Test text contrast ratios (minimum 4.5:1)
- [ ] Test UI element contrast (minimum 3:1)
- [ ] Test focus indicators meet contrast requirements

#### Likely Issues to Fix:
- [ ] Focus ring colors may need enhancement
- [ ] Button text on colored backgrounds
- [ ] Progress bar colors

## Phase 2: Enhanced Experience (Week 2)

### 4. Target Size Compliance (WCAG 2.5.8)
**Priority: MEDIUM**

#### Interactive Element Audit:
- [ ] Measure all clickable elements
- [ ] Ensure minimum 24x24 CSS pixels
- [ ] Add sufficient spacing between targets

```tsx
// Example fix for small targets
.interactive-icon {
  min-width: 24px;
  min-height: 24px;
  padding: 8px; /* Increases effective target size */
}
```

### 5. Focus Appearance (WCAG 2.4.12)
**Priority: MEDIUM**

#### Enhanced Focus Indicators:
```tsx
// Replace existing focus styles
.focus\:ring-4 {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
  border-radius: 4px;
}

// Ensure minimum 2px thickness and high contrast
```

### 6. Additional Keyboard Support
**Priority: MEDIUM**

#### Missing Keyboard Interactions:
- [ ] Add arrow key navigation for game elements
- [ ] Add escape key to pause/exit functionality
- [ ] Add keyboard shortcuts (documented)

```tsx
// Add to main game component
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    switch(e.key) {
      case 'Escape':
        handlePause();
        break;
      case 'ArrowRight':
        // Navigate to next element
        break;
      // ... more shortcuts
    }
  };
  
  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, []);
```

## Phase 3: Advanced Features (Week 3)

### 7. Reflow Testing (WCAG 1.4.10)
**Priority: LOW**

#### Responsive Design Verification:
- [ ] Test at 400% zoom level
- [ ] Ensure no horizontal scrolling
- [ ] Verify all content remains accessible

### 8. Animation Safety (WCAG 2.3.1)
**Priority: LOW**

#### Flash/Animation Audit:
- [ ] Verify no element flashes more than 3 times per second
- [ ] Add reduced motion preferences support

```tsx
// Add reduced motion support
const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

// Apply conditional animations
style={{
  animation: prefersReducedMotion ? 'none' : 'highlight 1.5s ease-in-out infinite'
}}
```

### 9. Error Prevention & Recovery (WCAG 3.3.4)
**Priority: LOW**

#### Enhanced Error Handling:
- [ ] Add confirmation for game reset
- [ ] Provide clear instructions for error states
- [ ] Add undo functionality where appropriate

## Implementation Tools & Testing

### Automated Testing Setup:
```bash
# Install accessibility testing tools
npm install --save-dev @axe-core/react axe-playwright
npm install --save-dev lighthouse
```

### Testing Checklist:
- [ ] Run axe-core automated tests
- [ ] Test with keyboard only navigation
- [ ] Test with screen reader (NVDA/JAWS/VoiceOver)
- [ ] Test at 400% zoom
- [ ] Test color contrast with tools
- [ ] Test with Windows High Contrast mode

### Success Metrics:
- [ ] Zero axe-core violations
- [ ] Complete keyboard operability  
- [ ] Screen reader compatibility
- [ ] WCAG 2.1 AA compliance
- [ ] Lighthouse accessibility score > 95

## Resources:
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [axe-core Testing](https://github.com/dequelabs/axe-core)
- [Accessible Games Guidelines](https://www.w3.org/WAI/WCAG2-Conformance) 
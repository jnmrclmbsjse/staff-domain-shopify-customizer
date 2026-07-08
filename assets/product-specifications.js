/*
 * <spec-tabs> — accessible tabbed panels for the Product specifications section.
 *
 * Vanilla custom element (no framework). Implements the WAI-ARIA Tabs pattern:
 *   - click a tab to show its panel
 *   - Left/Right (and Up/Down) arrows move between tabs, Home/End jump to first/last
 *   - roving tabindex so only the active tab is in the tab order
 *
 * connectedCallback runs whenever the element is (re)inserted, so it re-initialises
 * automatically when the Theme Editor reloads the section (shopify:section:load).
 */
class SpecTabs extends HTMLElement {
  connectedCallback() {
    this.tabs = Array.from(this.querySelectorAll('[role="tab"]'));
    this.panels = Array.from(this.querySelectorAll('[role="tabpanel"]'));

    // Nothing to wire up (e.g. only one tab rendered, or none).
    if (this.tabs.length === 0) return;

    this.tabs.forEach((tab) => {
      tab.addEventListener('click', () => this.activateTab(tab));
      tab.addEventListener('keydown', this.onKeydown.bind(this));
    });
  }

  activateTab(tab, { focus = true } = {}) {
    this.tabs.forEach((currentTab) => {
      const isSelected = currentTab === tab;
      currentTab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      currentTab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    const targetPanelId = tab.getAttribute('aria-controls');
    this.panels.forEach((panel) => {
      panel.toggleAttribute('hidden', panel.id !== targetPanelId);
    });

    if (focus) tab.focus();
  }

  onKeydown(event) {
    const currentIndex = this.tabs.indexOf(event.target);
    if (currentIndex === -1) return;

    let newIndex = null;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        newIndex = (currentIndex + 1) % this.tabs.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        newIndex = (currentIndex - 1 + this.tabs.length) % this.tabs.length;
        break;
      case 'Home':
        newIndex = 0;
        break;
      case 'End':
        newIndex = this.tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    this.activateTab(this.tabs[newIndex]);
  }
}

if (!customElements.get('spec-tabs')) {
  customElements.define('spec-tabs', SpecTabs);
}

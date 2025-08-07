/**
 * External Links Script
 * Makes all external links open in a new tab/window
 */

(function () {
  'use strict';

  /**
   * Check if a URL is external (different domain)
   * @param {string} url - The URL to check
   * @returns {boolean} - True if external, false if internal
   */
  function isExternalLink(url) {
    try {
      const link = new URL(url, window.location.href);
      return link.hostname !== window.location.hostname;
    } catch (e) {
      // If URL parsing fails, assume it's internal
      return false;
    }
  }

  /**
   * Process all links and make external ones open in new tab
   */
  function processExternalLinks() {
    // Get all anchor tags
    const links = document.querySelectorAll('a[href]');

    links.forEach(link => {
      const href = link.getAttribute('href');

      // Skip if no href or it's already set to open in new tab
      if (!href || link.target === '_blank') {
        return;
      }

      // Skip anchor links and javascript: links
      if (href.startsWith('#') || href.startsWith('javascript:')) {
        return;
      }

      // Check if it's an external link
      if (isExternalLink(href)) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer'; // Security best practice

        // Optional: Add visual indicator
        if (!link.querySelector('.external-link-icon')) {
          const icon = document.createElement('span');
          icon.className = 'external-link-icon';
          icon.innerHTML = ' ↗';
          icon.style.fontSize = '0.8em';
          icon.style.marginLeft = '2px';
          link.appendChild(icon);
        }
      }
    });
  }

  /**
   * Initialize the script when DOM is ready
   */
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', processExternalLinks);
    } else {
      processExternalLinks();
    }

    // Also process dynamically added links
    const observer = new MutationObserver(function (mutations) {
      let shouldProcess = false;

      mutations.forEach(function (mutation) {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach(function (node) {
            if (node.nodeType === Node.ELEMENT_NODE) {
              // Check if the added node is a link or contains links
              if (node.tagName === 'A' || node.querySelector('a[href]')) {
                shouldProcess = true;
              }
            }
          });
        }
      });

      if (shouldProcess) {
        processExternalLinks();
      }
    });

    // Start observing
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  // Start the script
  init();

  // Expose function globally if needed
  window.processExternalLinks = processExternalLinks;
})();

(function () {
  'use strict';

  /* Sticky header elevation on scroll */
  var header = document.querySelector('.site-header');
  function updateHeaderState() {
    if (!header) return;
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* Mobile Menu */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
    mobileMenu.hidden = !isOpen;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    var mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('click', function (event) {
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (!isOpen) return;
      if (!mobileMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    });
  }

  /* Interactive Hero Executive Mockup Tabs (Accessible ARIA Tabs) */
  var mockupTabs = Array.prototype.slice.call(
    document.querySelectorAll('.mockup-tabs [role="tab"]')
  );

  function activateMockupTab(selectedTab, shouldFocus) {
    mockupTabs.forEach(function (tab) {
      var isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.classList.toggle('is-active', isSelected);
      tab.tabIndex = isSelected ? 0 : -1;

      var panelId = tab.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      if (panel) {
        panel.hidden = !isSelected;
      }
    });

    if (shouldFocus && selectedTab) {
      selectedTab.focus();
    }
  }

  mockupTabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      activateMockupTab(tab, false);
    });

    tab.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        var nextIndex =
          event.key === 'ArrowRight'
            ? (index + 1) % mockupTabs.length
            : (index - 1 + mockupTabs.length) % mockupTabs.length;
        activateMockupTab(mockupTabs[nextIndex], true);
      }
    });
  });

  /* Accessible FAQ Accordion */
  var faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var panelId = trigger.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      var isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      faqTriggers.forEach(function (otherTrigger) {
        if (otherTrigger === trigger) return;
        otherTrigger.setAttribute('aria-expanded', 'false');
        var otherPanelId = otherTrigger.getAttribute('aria-controls');
        var otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
        if (otherPanel) otherPanel.hidden = true;
      });

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  /* Accessible Modals (Termos de Uso & Política de Privacidade) */
  var activeModal = null;
  var lastFocusedElement = null;

  function openModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;

    if (activeModal && activeModal !== modal) {
      closeModal(activeModal, false);
    }

    lastFocusedElement = document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    document.body.classList.add('modal-open');

    var closeButton = modal.querySelector('[data-modal-close]');
    if (closeButton) {
      closeButton.focus();
    }
  }

  function closeModal(modal, restoreFocus) {
    if (!modal) return;
    modal.hidden = true;
    if (activeModal === modal) {
      activeModal = null;
      document.body.classList.remove('modal-open');
    }
    if (restoreFocus !== false && lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  var modalOpenButtons = document.querySelectorAll('[data-modal-open]');
  modalOpenButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-modal-open');
      if (targetId) openModal(targetId);
    });
  });

  var modalOverlays = document.querySelectorAll('.modal-overlay');
  modalOverlays.forEach(function (overlay) {
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) {
        closeModal(overlay, true);
      }
    });

    var closeButtons = overlay.querySelectorAll('[data-modal-close]');
    closeButtons.forEach(function (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closeModal(overlay, true);
      });
    });
  });

  /* Global Escape key handler */
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;

    if (activeModal) {
      closeModal(activeModal, true);
      return;
    }

    if (menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
})();

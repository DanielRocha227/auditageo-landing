(function () {
  'use strict';

  const COMMERCIAL_WHATSAPP = "5518991917506";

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
      var nextIndex = null;
      if (event.key === 'ArrowRight') {
        nextIndex = (index + 1) % mockupTabs.length;
      } else if (event.key === 'ArrowLeft') {
        nextIndex = (index - 1 + mockupTabs.length) % mockupTabs.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = mockupTabs.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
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

  /* Accessible Modals (Diagnóstico Comercial, Termos de Uso & Política de Privacidade) */
  var activeModal = null;
  var lastFocusedElement = null;
  var backgroundLandmarks = Array.prototype.slice.call(
    document.querySelectorAll('header, main, footer')
  );
  var FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function setBackgroundInert(isInert) {
    backgroundLandmarks.forEach(function (el) {
      if (isInert) {
        el.setAttribute('inert', '');
      } else {
        el.removeAttribute('inert');
      }
    });
  }

  function getFocusableElements(container) {
    if (!container) return [];
    return Array.prototype.filter.call(
      container.querySelectorAll(FOCUSABLE_SELECTOR),
      function (el) {
        return !el.hidden && el.offsetParent !== null;
      }
    );
  }

  var perfilSelect = document.getElementById('diag-perfil');
  var diagFeedback = document.getElementById('diag-feedback');
  var diagForm = document.getElementById('form-diagnostico');

  function clearDiagnosticValidation() {
    if (diagFeedback) {
      diagFeedback.hidden = true;
      diagFeedback.textContent = '';
    }
    if (diagForm) {
      var invalidEls = diagForm.querySelectorAll('.is-invalid');
      invalidEls.forEach(function (el) {
        el.classList.remove('is-invalid');
      });
    }
  }

  function openModal(modalId, preselectedProfile) {
    var modal = document.getElementById(modalId);
    if (!modal) return;

    if (activeModal && activeModal !== modal) {
      closeModal(activeModal, false);
    }

    if (modalId === 'modal-diagnostico') {
      clearDiagnosticValidation();
      if (preselectedProfile && perfilSelect) {
        var matchingOption = Array.prototype.find.call(
          perfilSelect.options,
          function (opt) {
            return opt.value === preselectedProfile;
          }
        );
        if (matchingOption) {
          perfilSelect.value = preselectedProfile;
        }
      }
    }

    lastFocusedElement = document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    setBackgroundInert(true);
    document.body.classList.add('modal-open');

    var firstInput = modal.querySelector('input, select');
    var closeButton = modal.querySelector('[data-modal-close]');
    if (modalId === 'modal-diagnostico' && firstInput) {
      firstInput.focus();
    } else if (closeButton) {
      closeButton.focus();
    }
  }

  function closeModal(modal, restoreFocus) {
    if (!modal) return;
    modal.hidden = true;
    if (activeModal === modal) {
      activeModal = null;
      setBackgroundInert(false);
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
      var profile = btn.getAttribute('data-modal-profile');
      if (targetId) openModal(targetId, profile);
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

  /* Commercial Diagnostic Form -> WhatsApp */
  if (diagForm) {
    var nomeInput = document.getElementById('diag-nome');
    var marcaInput = document.getElementById('diag-marca');
    var objetivoInput = document.getElementById('diag-objetivo');

    [nomeInput, marcaInput, perfilSelect].forEach(function (field) {
      if (!field) return;
      field.addEventListener('input', function () {
        field.classList.remove('is-invalid');
        if (diagFeedback && !diagFeedback.hidden) {
          diagFeedback.hidden = true;
          diagFeedback.textContent = '';
        }
      });
    });

    function cleanField(val, maxLen) {
      return String(val || '')
        .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, '')
        .trim()
        .slice(0, maxLen);
    }

    diagForm.addEventListener('submit', function (event) {
      event.preventDefault();
      clearDiagnosticValidation();

      var nome = cleanField(nomeInput ? nomeInput.value : '', 80);
      var marca = cleanField(marcaInput ? marcaInput.value : '', 120);
      var perfil = cleanField(perfilSelect ? perfilSelect.value : '', 80);
      var objetivo = cleanField(objetivoInput ? objetivoInput.value : '', 200);

      if (!nome) {
        if (nomeInput) {
          nomeInput.classList.add('is-invalid');
          nomeInput.focus();
        }
        if (diagFeedback) {
          diagFeedback.textContent = 'Por favor, informe o seu nome para continuar.';
          diagFeedback.hidden = false;
        }
        return;
      }

      if (!marca) {
        if (marcaInput) {
          marcaInput.classList.add('is-invalid');
          marcaInput.focus();
        }
        if (diagFeedback) {
          diagFeedback.textContent = 'Por favor, informe a marca ou URL do site que deseja auditar.';
          diagFeedback.hidden = false;
        }
        return;
      }

      var lines = [
        'Olá! Gostaria de solicitar uma proposta de Diagnóstico GEO pelo AuditaGEO.',
        '',
        '• Nome: ' + nome,
        '• Marca / Site: ' + marca,
        '• Perfil: ' + perfil
      ];

      if (objetivo) {
        lines.push('• Principal objetivo: ' + objetivo);
      }

      var message = lines.join('\n');
      var whatsappUrl =
        'https://wa.me/' + COMMERCIAL_WHATSAPP + '?text=' + encodeURIComponent(message);

      var opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!opened && diagFeedback) {
        diagFeedback.textContent =
          'Seu navegador bloqueou a abertura automática. Libere pop-ups para este site ou ';
        var fallbackLink = document.createElement('a');
        fallbackLink.href = whatsappUrl;
        fallbackLink.target = '_blank';
        fallbackLink.rel = 'noopener noreferrer';
        fallbackLink.className = 'diag-fallback-link';
        fallbackLink.textContent = 'clique aqui para abrir o WhatsApp';
        diagFeedback.appendChild(fallbackLink);
        diagFeedback.appendChild(document.createTextNode('.'));
        diagFeedback.hidden = false;
      }
    });
  }

  /* Global Escape & Tab focus-trap handler */
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Tab' && activeModal) {
      var focusables = getFocusableElements(activeModal);
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }
      var firstFocusable = focusables[0];
      var lastFocusable = focusables[focusables.length - 1];
      if (event.shiftKey) {
        if (document.activeElement === firstFocusable || !activeModal.contains(document.activeElement)) {
          event.preventDefault();
          lastFocusable.focus();
        }
      } else if (document.activeElement === lastFocusable || !activeModal.contains(document.activeElement)) {
        event.preventDefault();
        firstFocusable.focus();
      }
      return;
    }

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

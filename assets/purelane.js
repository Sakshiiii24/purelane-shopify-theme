/**
 * Purelane Shopify Theme — Section Controller Framework
 * Scoped lifecycle management, IntersectionObserver, and Theme Editor safety.
 */

(function () {
  'use strict';

  // Master registry for active section instances
  window.PurelaneSections = window.PurelaneSections || new Map();

  let globalRevealObserver = null;

  /**
   * Scroll Reveal Observer (.purelane-rv -> .purelane-rv.in)
   */
  function initScrollReveal(scopeContainer) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = (scopeContainer || document).querySelectorAll('.purelane-rv:not(.in)');

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('in'));
      return;
    }

    if (!globalRevealObserver) {
      globalRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            globalRevealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '120px 0px 50px 0px', threshold: 0 });
    }

    elements.forEach(el => globalRevealObserver.observe(el));
  }

  /**
   * Base Section Controller Blueprint
   */
  class PurelaneSectionController {
    constructor(container) {
      this.container = container;
      this.id = container.getAttribute('data-section-id') || container.id;
      this.type = container.getAttribute('data-section-type');
      this.disposables = [];

      this.init();
    }

    init() {
      // Extended by child section controllers
    }

    registerDisposable(fn) {
      if (typeof fn === 'function') {
        this.disposables.push(fn);
      }
    }

    destroy() {
      // Execute all cleanup tasks (clear timers, remove listeners)
      this.disposables.forEach(cleanup => {
        try {
          cleanup();
        } catch (err) {
          console.warn('[Purelane] Error during section cleanup:', err);
        }
      });
      this.disposables = [];
    }
  }

  window.PurelaneSectionController = PurelaneSectionController;

  /**
   * Section Lifecycle Manager
   */
  function mountSection(container) {
    if (!container || !(container instanceof HTMLElement)) return;

    const sectionId = container.getAttribute('data-section-id') || container.id;
    const sectionType = container.getAttribute('data-section-type');

    if (!sectionId || !sectionType) return;

    // Destroy existing instance if already mounted
    if (window.PurelaneSections.has(sectionId)) {
      window.PurelaneSections.get(sectionId).destroy();
      window.PurelaneSections.delete(sectionId);
    }

    // Instantiation based on registered section controller
    const ControllerClass = window.PurelaneControllers && window.PurelaneControllers[sectionType];
    const instance = ControllerClass
      ? new ControllerClass(container)
      : new PurelaneSectionController(container);

    window.PurelaneSections.set(sectionId, instance);
  }

  function unmountSection(sectionId) {
    if (window.PurelaneSections.has(sectionId)) {
      window.PurelaneSections.get(sectionId).destroy();
      window.PurelaneSections.delete(sectionId);
    }
  }

  // Registry for custom section controllers
  window.PurelaneControllers = window.PurelaneControllers || {};

  /**
   * Purelane Hero Section Controller
   */
  class PurelaneHeroController extends PurelaneSectionController {
    init() {
      super.init();

      const container = this.container;
      const stage = container.querySelector('.purelane-hstage, .hstage');
      if (!stage) return;

      const slides = Array.from(stage.querySelectorAll('.purelane-hslide, .hslide'));
      const dots = Array.from(container.querySelectorAll('.purelane-hdots button, .hdots button'));
      if (slides.length <= 1) return;

      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const autoRotateAttr = container.getAttribute('data-autorotate');
      const autoRotate = autoRotateAttr === null || autoRotateAttr === 'true';
      const speed = parseInt(container.getAttribute('data-autorotate-speed'), 10) || 3800;

      let currentIndex = 0;
      let timer = null;

      const goToSlide = (n) => {
        currentIndex = (n + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle('on', i === currentIndex));
        dots.forEach((d, i) => {
          d.classList.toggle('on', i === currentIndex);
          d.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
        });
      };

      const play = () => {
        if (!timer && !isReduced && autoRotate) {
          timer = setInterval(() => {
            goToSlide(currentIndex + 1);
          }, speed);
        }
      };

      const stop = () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      };

      // Dot Navigation Click Listeners
      dots.forEach((dot, index) => {
        const handler = () => {
          stop();
          goToSlide(index);
          play();
        };
        dot.addEventListener('click', handler);
        this.registerDisposable(() => dot.removeEventListener('click', handler));
      });

      // Hover Listeners (Pause auto-rotate on hover)
      const mouseEnterHandler = () => stop();
      const mouseLeaveHandler = () => play();

      stage.addEventListener('mouseenter', mouseEnterHandler);
      stage.addEventListener('mouseleave', mouseLeaveHandler);
      this.registerDisposable(() => {
        stage.removeEventListener('mouseenter', mouseEnterHandler);
        stage.removeEventListener('mouseleave', mouseLeaveHandler);
      });

      // Intersection Observer (Pause when off-screen)
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              play();
            } else {
              stop();
            }
          });
        }, { threshold: 0.2 });

        observer.observe(stage);
        this.registerDisposable(() => observer.disconnect());
      } else {
        play();
      }

      // Cleanup timer on unmount
      this.registerDisposable(() => stop());
    }
  }

  window.PurelaneControllers['purelane-hero'] = PurelaneHeroController;

  /**
   * Purelane Combos Section Controller
   */
  class PurelaneCombosController extends PurelaneSectionController {
    init() {
      super.init();
      // Ensure horizontal scroll rail is accessible via keyboard arrow keys when focused
      const rail = this.container.querySelector('.purelane-comborail, .comborail');
      if (!rail) return;

      const keyHandler = (e) => {
        if (e.key === 'ArrowRight') {
          rail.scrollBy({ left: 280, behavior: 'smooth' });
        } else if (e.key === 'ArrowLeft') {
          rail.scrollBy({ left: -280, behavior: 'smooth' });
        }
      };

      rail.addEventListener('keydown', keyHandler);
      this.registerDisposable(() => rail.removeEventListener('keydown', keyHandler));
    }
  }

  window.PurelaneControllers['purelane-combos'] = PurelaneCombosController;

  /**
   * Purelane Bundles Section Controller & Interactive Picker
   */
  const TIER_CONFIGS = {
    starter: {
      key: 'starter',
      count: 2,
      price: 348,
      normal: 400,
      savings: 52,
      rate: 174,
      name: 'Starter Box (2 Pack)',
      tag: 'Starter'
    },
    popular: {
      key: 'popular',
      count: 3,
      price: 498,
      normal: 600,
      savings: 102,
      rate: 166,
      name: 'Most Popular Box (3 Pack)',
      tag: 'Most popular'
    },
    whole_home: {
      key: 'whole_home',
      count: 5,
      price: 800,
      normal: 1000,
      savings: 200,
      rate: 160,
      name: 'Whole Home Box (5 Pack)',
      tag: 'Whole home'
    }
  };

  class PurelaneBundlePickerController {
    constructor() {
      this.modal = document.getElementById('PurelaneBundlePicker');
      if (!this.modal) return;

      this.activeTier = 'popular';
      this.selectedProducts = []; // [{ id, variantId, handle, title, image, price }]

      this.tabs = Array.from(this.modal.querySelectorAll('.purelane-bp-tier-tab'));
      this.slotsContainer = document.getElementById('PurelaneBpSlots');
      this.countLabel = document.getElementById('PurelaneBpCountLabel');
      this.hotTip = document.getElementById('PurelaneBpHotTip');
      this.gridCards = Array.from(this.modal.querySelectorAll('.purelane-bp-card'));
      this.priceVal = document.getElementById('PurelaneBpPriceVal');
      this.oldVal = document.getElementById('PurelaneBpOldVal');
      this.savingsPill = document.getElementById('PurelaneBpSavingsPill');
      this.rateSub = document.getElementById('PurelaneBpRateSub');
      this.submitBtn = document.getElementById('PurelaneBpSubmitBtn');
      this.submitText = document.getElementById('PurelaneBpSubmitText');

      this.initEvents();
    }

    initEvents() {
      // Backdrop & Close Button
      this.modal.querySelectorAll('[data-bp-close]').forEach(btn => {
        btn.addEventListener('click', () => this.close());
      });

      // Escape Key to Close
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !this.modal.hasAttribute('hidden')) {
          this.close();
        }
      });

      // Tier Tabs
      this.tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const tierKey = tab.getAttribute('data-tier-key');
          this.setTier(tierKey);
        });
      });

      // Product Grid Card Clicks
      this.gridCards.forEach(card => {
        card.addEventListener('click', (e) => {
          if (card.classList.contains('is-sold-out')) return;
          const productId = card.getAttribute('data-product-id');
          this.toggleProduct(productId, card);
        });
      });

      // Submit Button Click
      if (this.submitBtn) {
        this.submitBtn.addEventListener('click', () => this.submitBundle());
      }

      // Global Triggers for "Build this box" (.purelane-bundle-trigger)
      document.addEventListener('click', (e) => {
        const bundleBtn = e.target.closest('.purelane-bundle-trigger');
        if (bundleBtn) {
          e.preventDefault();
          const tier = bundleBtn.getAttribute('data-bundle-tier') || 'popular';
          this.open({ tier });
          return;
        }

        const comboBtn = e.target.closest('.purelane-combo-trigger');
        if (comboBtn) {
          e.preventDefault();
          const tier = comboBtn.getAttribute('data-combo-tier') || 'popular';
          const handlesStr = comboBtn.getAttribute('data-combo-handles') || '';
          const handles = handlesStr.split(',').map(s => s.trim()).filter(Boolean);
          const comboTitle = comboBtn.getAttribute('data-combo-title') || '';
          this.open({ tier, preselectedHandles: handles, comboTitle });
        }
      });
    }

    open({ tier = 'popular', preselectedHandles = [], comboTitle = '' } = {}) {
      if (!this.modal) return;

      this.activeTier = TIER_CONFIGS[tier] ? tier : 'popular';
      const tierConfig = TIER_CONFIGS[this.activeTier];

      // Refresh cards list in case of DOM updates
      this.gridCards = Array.from(this.modal.querySelectorAll('.purelane-bp-card'));

      // Build initial selection
      this.selectedProducts = [];

      if (preselectedHandles && preselectedHandles.length > 0) {
        preselectedHandles.forEach(handle => {
          if (this.selectedProducts.length >= tierConfig.count) return;
          const card = this.gridCards.find(c => c.getAttribute('data-handle') === handle && !c.classList.contains('is-sold-out'));
          if (card) {
            this.selectedProducts.push(this.extractProductData(card));
          }
        });
      }

      this.modal.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';

      this.updateUI();
    }

    close() {
      if (!this.modal) return;
      this.modal.setAttribute('hidden', '');
      document.body.style.overflow = '';
    }

    setTier(tierKey) {
      if (!TIER_CONFIGS[tierKey]) return;
      this.activeTier = tierKey;
      const tierConfig = TIER_CONFIGS[this.activeTier];

      // Trim selection if exceeds new tier limit
      if (this.selectedProducts.length > tierConfig.count) {
        this.selectedProducts = this.selectedProducts.slice(0, tierConfig.count);
      }

      this.updateUI();
    }

    extractProductData(card) {
      return {
        id: card.getAttribute('data-product-id'),
        variantId: card.getAttribute('data-variant-id'),
        handle: card.getAttribute('data-handle'),
        title: card.getAttribute('data-title'),
        price: card.getAttribute('data-price'),
        image: card.getAttribute('data-image')
      };
    }

    toggleProduct(productId, card) {
      const tierConfig = TIER_CONFIGS[this.activeTier];
      const existingIdx = this.selectedProducts.findIndex(p => p.id === productId);

      if (existingIdx > -1) {
        // Deselect / Remove already selected product
        this.selectedProducts.splice(existingIdx, 1);
        this.updateUI();
      } else {
        // STRICT ENFORCEMENT: Never allow more than the active tier limit
        if (this.selectedProducts.length >= tierConfig.count) {
          return;
        }
        this.selectedProducts.push(this.extractProductData(card));
        this.updateUI();
      }
    }

    removeProduct(index) {
      if (index >= 0 && index < this.selectedProducts.length) {
        this.selectedProducts.splice(index, 1);
        this.updateUI();
      }
    }

    updateUI() {
      const tier = TIER_CONFIGS[this.activeTier];
      const selectedCount = this.selectedProducts.length;
      const isFull = selectedCount >= tier.count;

      // Update Tabs
      this.tabs.forEach(tab => {
        const isCurrent = tab.getAttribute('data-tier-key') === this.activeTier;
        tab.classList.toggle('is-active', isCurrent);
        tab.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });

      // Update Count & HotTip
      if (this.countLabel) {
        this.countLabel.textContent = `${selectedCount} of ${tier.count} selected`;
      }
      if (this.hotTip) {
        if (selectedCount === tier.count) {
          this.hotTip.textContent = `✓ All ${tier.count} products selected — Ready to add!`;
          this.hotTip.style.color = '#4A5B47';
        } else {
          const remaining = tier.count - selectedCount;
          this.hotTip.textContent = `Select ${remaining} more product${remaining > 1 ? 's' : ''} to complete your box`;
          this.hotTip.style.color = '#677563';
        }
      }

      // Update Slots Tray
      if (this.slotsContainer) {
        this.slotsContainer.innerHTML = '';
        for (let i = 0; i < tier.count; i++) {
          const prod = this.selectedProducts[i];
          const pill = document.createElement('div');
          if (prod) {
            pill.className = 'purelane-bp-slot-pill';
            pill.innerHTML = `
              ${prod.image ? `<img src="${prod.image}" alt="" class="purelane-bp-slot-img">` : ''}
              <span>${prod.title.length > 20 ? prod.title.substring(0, 18) + '...' : prod.title}</span>
              <button type="button" class="purelane-bp-slot-remove" data-remove-idx="${i}" aria-label="Remove ${prod.title}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            `;
            const removeBtn = pill.querySelector('.purelane-bp-slot-remove');
            removeBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              this.removeProduct(i);
            });
          } else {
            pill.className = 'purelane-bp-slot-pill is-empty';
            pill.innerHTML = `<span>+ Slot ${i + 1}</span>`;
          }
          this.slotsContainer.appendChild(pill);
        }
      }

      // Update Grid Cards
      this.gridCards.forEach(card => {
        const prodId = card.getAttribute('data-product-id');
        const isSoldOut = card.classList.contains('is-sold-out');
        const isSelected = this.selectedProducts.some(p => p.id === prodId);
        const selectBtn = card.querySelector('.purelane-bp-select-btn');

        card.classList.toggle('is-selected', isSelected);

        if (isSoldOut) {
          card.classList.add('is-disabled');
        } else if (isFull && !isSelected) {
          card.classList.add('is-disabled');
          if (selectBtn) {
            selectBtn.setAttribute('disabled', 'disabled');
            selectBtn.setAttribute('title', 'Bundle full — remove an item to swap');
          }
        } else {
          card.classList.remove('is-disabled');
          if (selectBtn) {
            selectBtn.removeAttribute('disabled');
            selectBtn.removeAttribute('title');
          }
        }
      });

      // Update Footer Pricing
      if (this.priceVal) this.priceVal.textContent = `₹${tier.price}`;
      if (this.oldVal) this.oldVal.textContent = `₹${tier.normal}`;
      if (this.savingsPill) this.savingsPill.textContent = `Save ₹${tier.savings}`;
      if (this.rateSub) this.rateSub.textContent = `Flat ₹${tier.rate} per product · Free shipping`;

      // Update Submit Button
      if (this.submitBtn && this.submitText) {
        if (selectedCount === tier.count) {
          this.submitBtn.removeAttribute('disabled');
          this.submitBtn.classList.remove('purelane-btn-disabled');
          this.submitText.textContent = `Add Bundle to Cart · ₹${tier.price}`;
        } else {
          this.submitBtn.setAttribute('disabled', 'disabled');
          this.submitBtn.classList.add('purelane-btn-disabled');
          const remaining = tier.count - selectedCount;
          this.submitText.textContent = `Select ${remaining} more product${remaining > 1 ? 's' : ''} to continue`;
        }
      }
    }

    async submitBundle() {
      const tier = TIER_CONFIGS[this.activeTier];
      if (this.selectedProducts.length !== tier.count) return;

      if (this.submitBtn) {
        this.submitBtn.classList.add('loading');
        this.submitBtn.setAttribute('disabled', 'disabled');
      }

      const bundleId = 'bundle_' + Date.now();
      const items = this.selectedProducts.map(prod => ({
        id: parseInt(prod.variantId, 10),
        quantity: 1,
        properties: {
          'Bundle': tier.name,
          'Bundle Tier': tier.tag,
          'Bundle Unit Price': `₹${tier.rate}`,
          '_bundle_id': bundleId,
          '_bundle_tier': this.activeTier,
          '_bundle_discount': String(tier.savings * 100),
          '_bundle_total': String(tier.price * 100)
        }
      }));

      // Get sections to render for Dawn Cart Drawer
      const cartDrawer = document.querySelector('cart-drawer');
      const sectionsToRender = cartDrawer && typeof cartDrawer.getSectionsToRender === 'function'
        ? cartDrawer.getSectionsToRender().map(s => s.id)
        : ['cart-drawer', 'cart-icon-bubble'];

      const cartAddUrl = (window.routes && window.routes.cart_add_url) || '/cart/add';

      try {
        const response = await fetch(`${cartAddUrl}.js`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            items,
            sections: sectionsToRender,
            sections_url: window.location.pathname
          })
        });

        const data = await response.json();

        if (response.ok) {
          this.close();

          if (cartDrawer) {
            // If data.sections is missing or empty, fetch the updated section HTML
            if (!data.sections || !data.sections['cart-drawer']) {
              const res = await fetch(`${window.location.pathname}?sections=cart-drawer,cart-icon-bubble`);
              const secData = await res.json();
              data.sections = secData;
            }
            cartDrawer.renderContents(data);
          } else {
            window.location.reload();
          }
        } else {
          console.error('[Purelane] Bundle Add to Cart Error:', data);
          alert(data.description || data.message || 'Could not add bundle to cart. Please try again.');
        }
      } catch (err) {
        console.error('[Purelane] Bundle submission network error:', err);
      } finally {
        if (this.submitBtn) {
          this.submitBtn.classList.remove('loading');
          this.updateUI();
        }
      }
    }
  }

  window.PurelaneBundlePickerController = PurelaneBundlePickerController;

  class PurelaneBundlesController extends PurelaneSectionController {
    init() {
      super.init();
    }
  }

  window.PurelaneControllers['purelane-bundles'] = PurelaneBundlesController;

  /**
   * Purelane Reviews Section Controller
   */
  class PurelaneReviewsController extends PurelaneSectionController {
    init() {
      super.init();

      const rail = this.container.querySelector('.purelane-revrail, .revrail');
      if (!rail) return;

      const keyHandler = (e) => {
        if (e.key === 'ArrowRight') {
          rail.scrollBy({ left: 300, behavior: 'smooth' });
        } else if (e.key === 'ArrowLeft') {
          rail.scrollBy({ left: -300, behavior: 'smooth' });
        }
      };

      rail.addEventListener('keydown', keyHandler);
      this.registerDisposable(() => rail.removeEventListener('keydown', keyHandler));
    }
  }

  window.PurelaneControllers['purelane-reviews'] = PurelaneReviewsController;

  /**
   * Atmospheric Water & Scene Depth Scroll Controller
   */
  function initAtmosphereController() {
    const scenes = document.querySelectorAll('.scene');
    const stage = document.getElementById('scenes');
    if (!stage || scenes.length === 0) return;

    let ticking = false;

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.pageYOffset || document.documentElement.scrollTop;
          const maxScroll = (document.documentElement.scrollHeight - window.innerHeight) || 1;
          const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

          let activeIndex = 0;
          let depth = 1;

          if (progress < 0.22) {
            activeIndex = 0;
            depth = 1;
          } else if (progress < 0.52) {
            activeIndex = 1;
            depth = 2;
          } else if (progress < 0.78) {
            activeIndex = 2;
            depth = 3;
          } else {
            activeIndex = 3;
            depth = 4;
          }

          scenes.forEach((s, i) => s.classList.toggle('on', i === activeIndex));
          stage.setAttribute('data-d', depth);
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /**
   * DOM Ready Initializer
   */
  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initAtmosphereController();
    window.PurelaneBundlePickerInstance = new PurelaneBundlePickerController();

    const isDesignMode = typeof window.Shopify !== 'undefined' && window.Shopify.designMode;
    const containers = Array.from(document.querySelectorAll('[data-section-type]')).filter(c =>
      c.getAttribute('data-section-type')?.startsWith('purelane-')
    );

    // If navigated directly to a hash anchor, immediately reveal that section
    const targetHash = window.location.hash;
    if (targetHash && targetHash.length > 1) {
      try {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.querySelectorAll('.purelane-rv:not(.in)').forEach(el => el.classList.add('in'));
        }
      } catch (_) {}
    }

    if (isDesignMode || !('IntersectionObserver' in window)) {
      containers.forEach(mountSection);
    } else {
      const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            mountSection(entry.target);
            sectionObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '300px 0px' });

      containers.forEach(container => {
        const type = container.getAttribute('data-section-type');
        const isTargetHash = targetHash && (container.id === targetHash.slice(1) || container.querySelector(targetHash));
        if (type === 'purelane-hero' || isTargetHash) {
          mountSection(container);
        } else {
          sectionObserver.observe(container);
        }
      });

      // Fallback: idle mounting for remaining sections
      const idleCallback = window.requestIdleCallback || ((cb) => setTimeout(cb, 2500));
      idleCallback(() => {
        containers.forEach(c => {
          const id = c.getAttribute('data-section-id') || c.id;
          if (!window.PurelaneSections.has(id)) {
            mountSection(c);
            try { sectionObserver.unobserve(c); } catch (_) {}
          }
        });
      });
    }
  });

  /**
   * Shopify Theme Editor Event Listeners
   */
  if (typeof window.Shopify !== 'undefined' && window.Shopify.designMode) {
    document.addEventListener('shopify:section:load', (event) => {
      const container = event.target.querySelector('[data-section-type]') || event.target;
      if (container && container.getAttribute('data-section-type')?.startsWith('purelane-')) {
        mountSection(container);
      }
    });

    document.addEventListener('shopify:section:unload', (event) => {
      const sectionId = event.detail.sectionId;
      if (sectionId) {
        unmountSection(sectionId);
      }
    });

    document.addEventListener('shopify:section:select', (event) => {
      const container = event.target.querySelector('[data-section-type]') || event.target;
      if (container && container.getAttribute('data-section-type')?.startsWith('purelane-')) {
        initScrollReveal(container);
      }
    });
  }
})();

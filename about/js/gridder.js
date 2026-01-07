/**
 * Modern ES6 vanilla JavaScript Gridder implementation
 * Core GridderExpander class only - supporting functions moved to gridder-init.js
 */

/**
 * Gridder Expander Class
 */
class GridderExpander {
  constructor(element, options = {}) {
    this.element = element;
    this.settings = {
      scroll: true,
      scrollOffset: 30,
      scrollTo: "listitem",
      animationSpeed: 500, // Default animation duration
      showNav: true,
      nextText: "Next",
      prevText: "Previous",
      closeText: "Close",
      init: () => {},
      open: () => {},
      close: () => {},
      ...options,
    };

    this.visible = false;
    this.currentBlock = null;

    this.init();
  }

  init() {
    this.settings.init(this.element);
    this.bindEvents();
  }

  bindEvents() {
    this.element.addEventListener("click", (e) => {
      const gridderItem = e.target.closest(".gridder-list");
      if (gridderItem) {
        e.preventDefault();
        this.openExpander(gridderItem);
      }
    });

    this.element.addEventListener("click", (e) => {
      if (e.target.matches(".gridder-nav.next")) {
        e.preventDefault();
        const nextElement =
          e.target.closest(".gridder-show").nextElementSibling;
        if (nextElement) nextElement.click();
      }

      if (e.target.matches(".gridder-nav.prev")) {
        e.preventDefault();
        const prevElement =
          e.target.closest(".gridder-show").previousElementSibling
            ?.previousElementSibling;
        if (prevElement) prevElement.click();
      }

      if (e.target.matches(".gridder-close")) {
        e.preventDefault();
        this.closeExpander();
      }
    });

    document.addEventListener("click", (e) => {
      if (e.target.matches(".js-load-more-solutions")) {
        this.closeExpander();
      }
    });
  }

  closeExpander() {
    const selectedItem = this.element.querySelector(".selectedItem");

    const originalItem = selectedItem;

    this.element.classList.remove("hasSelectedItem");
    this.visible = false;

    if (selectedItem) {
      selectedItem.classList.remove("selectedItem");
    }

    const gridderShow = this.element.querySelector(".gridder-show");
    if (gridderShow) {
      const expandedContent = gridderShow.querySelector(
        ".gridder-expanded-content",
      );

      if (expandedContent) {
        expandedContent.style.transition = `opacity ${this.settings.animationSpeed / 2}ms ease`;
        expandedContent.style.opacity = "0";

        expandedContent.addEventListener(
          "transitionend",
          () => {
            // Destroy Swiper instances after content has faded out
            this.destroySwiperInstances(gridderShow);

            gridderShow.style.transition = `opacity ${this.settings.animationSpeed / 2}ms ease`;
            gridderShow.style.opacity = "0";

            gridderShow.addEventListener(
              "transitionend",
              () => {
                gridderShow.remove();
                this.settings.close(this.element);

                // Scroll to original item after gridder is fully closed
                if (this.settings.scroll && originalItem) {
                  const rect = originalItem.getBoundingClientRect();
                  const scrollTop =
                    window.pageYOffset || document.documentElement.scrollTop;
                  const offset =
                    rect.top + scrollTop - this.settings.scrollOffset;

                  window.scrollTo({
                    top: offset,
                    behavior: "smooth",
                  });
                }
              },
              { once: true },
            );
          },
          { once: true },
        );
      } else {
        gridderShow.style.transition = `opacity ${this.settings.animationSpeed / 2}ms ease`;
        gridderShow.style.opacity = "0";

        gridderShow.addEventListener(
          "transitionend",
          () => {
            // Destroy Swiper instances after container has faded out
            this.destroySwiperInstances(gridderShow);
            gridderShow.remove();
            this.settings.close(this.element);

            // Scroll to original item after gridder is fully closed
            if (this.settings.scroll && originalItem) {
              const rect = originalItem.getBoundingClientRect();
              const scrollTop =
                window.pageYOffset || document.documentElement.scrollTop;
              const offset = rect.top + scrollTop - this.settings.scrollOffset;

              window.scrollTo({
                top: offset,
                behavior: "smooth",
              });
            }
          },
          { once: true },
        );
      }
    }

    document.querySelectorAll(".currentGridder").forEach((el) => {
      el.classList.remove("currentGridder");
    });
  }

  /**
   * Check if all content is fully loaded and ready
   * @param {HTMLElement} container - The container to check
   * @returns {Promise} Resolves when content is ready
   */
  waitForContentReady(container) {
    return new Promise((resolve) => {
      const promises = [];

      const swiperPromise = new Promise((swiperResolve) => {
        // Only target swipers that are inside the gridder container
        const swiperContainers = container.querySelectorAll(
          ".js-gridder-slider.swiper, .js-gridder .l-slider-nav.swiper",
        );

        if (swiperContainers.length === 0) {
          swiperResolve();
          return;
        }

        // Use MutationObserver to detect when Swiper adds its initialized classes
        const observer = new MutationObserver((mutations, obs) => {
          // Check if all swipers have been initialized
          const allReady = Array.from(swiperContainers).every((container) => {
            return container.classList.contains("swiper-initialized");
          });

          if (allReady) {
            obs.disconnect();
            swiperResolve();
          }
        });

        swiperContainers.forEach((swiperContainer) => {
          observer.observe(swiperContainer, {
            attributes: true,
            attributeFilter: ["class"],
          });
        });

        // Fallback Checking if swipers are already initialized
        const allReady = Array.from(swiperContainers).every((container) => {
          return container.classList.contains("swiper-initialized");
        });

        if (allReady) {
          observer.disconnect();
          swiperResolve();
        }
      });

      const imagesPromise = new Promise((imagesResolve) => {
        const expandedContent = container.querySelector(
          ".gridder-expanded-content",
        );
        const images = expandedContent
          ? Array.from(expandedContent.querySelectorAll("img"))
          : [];

        if (images.length === 0) {
          // No images to wait for
          imagesResolve();
          return;
        }

        // Count loaded images
        let loadedCount = 0;
        const checkAllLoaded = () => {
          loadedCount++;
          if (loadedCount >= images.length) {
            imagesResolve();
          }
        };

        // Check each image
        images.forEach((img) => {
          if (img.complete) {
            checkAllLoaded();
          } else {
            img.addEventListener("load", checkAllLoaded, { once: true });
            img.addEventListener("error", checkAllLoaded, { once: true });
          }
        });
      });

      promises.push(swiperPromise, imagesPromise);

      // Wait for all checks to complete
      Promise.all(promises).then(resolve);
    });
  }

  /**
   * Find and destroy any Swiper instances inside a container
   * @param {HTMLElement} container - The container to search within
   */
  destroySwiperInstances(container) {
    // Check if we have stored references to sliders
    if (this.element._gridderSliders) {
      const { nav, main } = this.element._gridderSliders;

      // Clean up nav slider
      if (nav && typeof nav.destroy === "function") {
        try {
          if (nav.initialized && !nav.destroyed) {
            nav.destroy(true, true);
          }
        } catch (err) {
          console.error("Error destroying nav slider:", err);
        }
      }

      // Clean up main slider
      if (main && typeof main.destroy === "function") {
        try {
          if (main.initialized && !main.destroyed) {
            main.destroy(true, true);
          }
        } catch (err) {
          console.error("Error destroying main slider:", err);
        }
      }

      // Clean up reference
      delete this.element._gridderSliders;
    }
  }

  openExpander(item) {
    document.querySelectorAll(".currentGridder").forEach((el) => {
      el.classList.remove("currentGridder");
    });
    this.element.classList.add("currentGridder");

    if (!item.classList.contains("selectedItem")) {
      this.element.querySelectorAll(".selectedItem").forEach((el) => {
        el.classList.remove("selectedItem");
      });
      item.classList.add("selectedItem");
    } else {
      this.closeExpander();
      return;
    }

    const existingShow = this.element.querySelector(".gridder-show");
    if (existingShow) {
      existingShow.remove();
    }

    if (!this.element.classList.contains("hasSelectedItem")) {
      this.element.classList.add("hasSelectedItem");
    }

    const loadingBlock = document.createElement("div");
    loadingBlock.className = "gridder-show loading";
    item.insertAdjacentElement("afterend", loadingBlock);
    this.currentBlock = loadingBlock;

    const contentSource = item.dataset.griddercontent;

    if (contentSource && contentSource.startsWith("#")) {
      const contentElement = document.querySelector(contentSource);
      const content = contentElement ? contentElement.innerHTML : "";
      this.processContent(item, content);
    } else if (contentSource) {
      fetch(contentSource)
        .then((response) => response.text())
        .then((content) => this.processContent(item, content))
        .catch((error) => {
          console.error("Error loading content:", error);
          this.processContent(item, "Error loading content");
        });
    }
  }

  processContent(item, content) {
    let htmlContent = '<div class="gridder-padding">';

    if (this.settings.showNav) {
      const prevItem = item.previousElementSibling;
      const nextItem = item.nextElementSibling?.nextElementSibling;

      htmlContent += '<div class="gridder-navigation">';
      htmlContent += `<a href="#" class="gridder-close">${this.settings.closeText}</a>`;
      htmlContent += `<a href="#" class="gridder-nav prev ${!prevItem ? "disabled" : ""}">${this.settings.prevText}</a>`;
      htmlContent += `<a href="#" class="gridder-nav next ${!nextItem ? "disabled" : ""}">${this.settings.nextText}</a>`;
      htmlContent += "</div>";
    }

    htmlContent +=
      '<div class="gridder-expanded-content" style="opacity:0;transition:opacity 0.4s ease;">';
    htmlContent += content;
    htmlContent += "</div>";
    htmlContent += "</div>";

    if (!this.visible) {
      this.currentBlock.style.display = "none";
      this.currentBlock.innerHTML = htmlContent;

      this.currentBlock.style.display = "block";
      this.currentBlock.style.height = "0";
      this.currentBlock.style.overflow = "hidden";

      const fullHeight = this.currentBlock.scrollHeight;
      this.currentBlock.style.height = fullHeight + "px";

      // After height animation completes
      setTimeout(() => {
        this.currentBlock.style.height = "auto";
        this.currentBlock.style.overflow = "visible";
        this.visible = true;

        this.settings.open(this.currentBlock);

        const expandedContent = this.currentBlock.querySelector(
          ".gridder-expanded-content",
        );
        if (expandedContent) {
          this.waitForContentReady(this.currentBlock).then(() => {
            expandedContent.style.opacity = "1";
          });
        }
      }, this.settings.animationSpeed);
    } else {
      const oldExpandedContent = this.currentBlock.querySelector(
        ".gridder-expanded-content",
      );
      if (oldExpandedContent) {
        oldExpandedContent.style.opacity = "0";
      }

      this.currentBlock.innerHTML = htmlContent;
      this.visible = true;

      this.settings.open(this.currentBlock);

      const expandedContent = this.currentBlock.querySelector(
        ".gridder-expanded-content",
      );
      if (expandedContent) {
        this.waitForContentReady(this.currentBlock).then(() => {
          expandedContent.style.opacity = "1";
        });
      }
    }

    if (this.settings.scroll) {
      const gridderShow = this.currentBlock;

      if (gridderShow) {
        const contentReady = new Promise((resolve) => {
          const contentReadyCheck = () => {
            const expandedContent = gridderShow.querySelector(
              ".gridder-expanded-content",
            );
            if (expandedContent && expandedContent.offsetHeight > 0) {
              resolve();
              return true;
            }
            return false;
          };

          if (contentReadyCheck()) return;

          const observer = new MutationObserver((mutations, obs) => {
            if (contentReadyCheck()) {
              obs.disconnect();
            }
          });

          observer.observe(gridderShow, {
            childList: true,
            subtree: true,
            attributes: true,
          });

          // Only target images within the expanded content area
          const expandedContent = gridderShow.querySelector(
            ".gridder-expanded-content",
          );
          const images = expandedContent
            ? expandedContent.querySelectorAll("img")
            : [];
          if (images.length) {
            images.forEach((img) => {
              if (!img.complete) {
                img.addEventListener("load", () => contentReadyCheck(), {
                  once: true,
                });
                img.addEventListener("error", () => contentReadyCheck(), {
                  once: true,
                });
              }
            });
          }
        });

        contentReady.then(() => {
          const showTop = gridderShow.getBoundingClientRect().top;
          const currentScroll =
            window.pageYOffset || document.documentElement.scrollTop;
          const offset = showTop + currentScroll - this.settings.scrollOffset;

          window.scrollTo({
            top: offset,
            behavior: "smooth",
          });
        });
      }
    }

    this.currentBlock.classList.remove("loading");
  }
}

// Export the GridderExpander class for global use
window.GridderExpander = GridderExpander;

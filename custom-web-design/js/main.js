/* <![CDATA[ */
var gform;
gform ||
  (document.addEventListener("gform_main_scripts_loaded", function () {
    gform.scriptsLoaded = !0;
  }),
  document.addEventListener("gform/theme/scripts_loaded", function () {
    gform.themeScriptsLoaded = !0;
  }),
  window.addEventListener("DOMContentLoaded", function () {
    gform.domLoaded = !0;
  }),
  (gform = {
    domLoaded: !1,
    scriptsLoaded: !1,
    themeScriptsLoaded: !1,
    isFormEditor: () => "function" == typeof InitializeEditor,
    callIfLoaded: function (o) {
      return !(
        !gform.domLoaded ||
        !gform.scriptsLoaded ||
        (!gform.themeScriptsLoaded && !gform.isFormEditor()) ||
        (gform.isFormEditor() &&
          console.warn(
            "The use of gform.initializeOnLoaded() is deprecated in the form editor context and will be removed in Gravity Forms 3.1.",
          ),
        o(),
        0)
      );
    },
    initializeOnLoaded: function (o) {
      gform.callIfLoaded(o) ||
        (document.addEventListener("gform_main_scripts_loaded", () => {
          ((gform.scriptsLoaded = !0), gform.callIfLoaded(o));
        }),
        document.addEventListener("gform/theme/scripts_loaded", () => {
          ((gform.themeScriptsLoaded = !0), gform.callIfLoaded(o));
        }),
        window.addEventListener("DOMContentLoaded", () => {
          ((gform.domLoaded = !0), gform.callIfLoaded(o));
        }));
    },
    hooks: { action: {}, filter: {} },
    addAction: function (o, r, e, t) {
      gform.addHook("action", o, r, e, t);
    },
    addFilter: function (o, r, e, t) {
      gform.addHook("filter", o, r, e, t);
    },
    doAction: function (o) {
      gform.doHook("action", o, arguments);
    },
    applyFilters: function (o) {
      return gform.doHook("filter", o, arguments);
    },
    removeAction: function (o, r) {
      gform.removeHook("action", o, r);
    },
    removeFilter: function (o, r, e) {
      gform.removeHook("filter", o, r, e);
    },
    addHook: function (o, r, e, t, n) {
      null == gform.hooks[o][r] && (gform.hooks[o][r] = []);
      var d = gform.hooks[o][r];
      (null == n && (n = r + "_" + d.length),
        gform.hooks[o][r].push({
          tag: n,
          callable: e,
          priority: (t = null == t ? 10 : t),
        }));
    },
    doHook: function (r, o, e) {
      var t;
      if (
        ((e = Array.prototype.slice.call(e, 1)),
        null != gform.hooks[r][o] &&
          ((o = gform.hooks[r][o]).sort(function (o, r) {
            return o.priority - r.priority;
          }),
          o.forEach(function (o) {
            ("function" != typeof (t = o.callable) && (t = window[t]),
              "action" == r ? t.apply(null, e) : (e[0] = t.apply(null, e)));
          })),
        "filter" == r)
      )
        return e[0];
    },
    removeHook: function (o, r, t, n) {
      var e;
      null != gform.hooks[o][r] &&
        ((e = (e = gform.hooks[o][r]).filter(function (o, r, e) {
          return !!(
            (null != n && n != o.tag) ||
            (null != t && t != o.priority)
          );
        })),
        (gform.hooks[o][r] = e));
    },
  }));
/* ]]> */

/* <![CDATA[ */
var ds = {
  ajax_url: "https://www.digitalsilk.com/wp-admin/admin-ajax.php",
  query:
    '{"page":0,"pagename":"custom-website-design","error":"","m":"","p":0,"post_parent":"","subpost":"","subpost_id":"","attachment":"","attachment_id":0,"name":"custom-website-design","page_id":0,"second":"","minute":"","hour":"","day":0,"monthnum":0,"year":0,"w":0,"category_name":"","tag":"","cat":"","tag_id":"","author":"","author_name":"","feed":"","tb":"","paged":0,"meta_key":"","meta_value":"","preview":"","s":"","sentence":"","title":"","fields":"all","menu_order":"","embed":"","category__in":[],"category__not_in":[],"category__and":[],"post__in":[],"post__not_in":[],"post_name__in":[],"tag__in":[],"tag__not_in":[],"tag__and":[],"tag_slug__in":[],"tag_slug__and":[],"post_parent__in":[],"post_parent__not_in":[],"author__in":[],"author__not_in":[],"search_columns":[],"ignore_sticky_posts":false,"suppress_filters":false,"cache_results":true,"update_post_term_cache":true,"update_menu_item_cache":false,"lazy_load_term_meta":true,"update_post_meta_cache":true,"post_type":"","posts_per_page":9,"nopaging":false,"comments_per_page":"50","no_found_rows":false,"order":"DESC"}',
};
//# sourceURL=jquery-core-js-extra
/* ]]> */

/* <![CDATA[ */
var svgSettings = { skipNested: "" };
//# sourceURL=bodhi_svg_inline-js-extra
/* ]]> */

/* <![CDATA[ */
cssTarget = { Bodhi: "img.style-svg", ForceInlineSVG: "style-svg" };
ForceInlineSVGActive = "false";
frontSanitizationEnabled = false;
//# sourceURL=bodhi_svg_inline-js-after
/* ]]> */

/* <![CDATA[ */
var objectL10n = {
  yopPollParams: {
    urlParams: {
      ajax: "https://www.digitalsilk.com/wp-admin/admin-ajax.php",
      wpLogin:
        "https://www.digitalsilk.com/wp-login.php?redirect_to=https%3A%2F%2Fwww.digitalsilk.com%2Fwp-admin%2Fadmin-ajax.php%3Faction%3Dyop_poll_record_wordpress_vote",
    },
    apiParams: {
      reCaptcha: { siteKey: "" },
      reCaptchaV2Invisible: { siteKey: "" },
      reCaptchaV3: { siteKey: "" },
      hCaptcha: { siteKey: "" },
      cloudflareTurnstile: { siteKey: "" },
    },
    captchaParams: {
      imgPath:
        "https://www.digitalsilk.com/wp-content/plugins/yop-poll/public/assets/img/",
      url: "https://www.digitalsilk.com/wp-content/plugins/yop-poll/app.php",
      accessibilityAlt: "Sound icon",
      accessibilityTitle:
        "Accessibility option: listen to a question and answer it!",
      accessibilityDescription:
        "Type below the \u003Cstrong\u003Eanswer\u003C/strong\u003E to what you hear. Numbers or words:",
      explanation:
        "Click or touch the \u003Cstrong\u003EANSWER\u003C/strong\u003E",
      refreshAlt: "Refresh/reload icon",
      refreshTitle: "Refresh/reload: get new images and accessibility option!",
    },
    voteParams: {
      invalidPoll: "Invalid Poll",
      noAnswersSelected: "No answer selected",
      minAnswersRequired: "At least {min_answers_allowed} answer(s) required",
      maxAnswersRequired: "A max of {max_answers_allowed} answer(s) accepted",
      noAnswerForOther: "No other answer entered",
      noValueForCustomField: "{custom_field_name} is required",
      tooManyCharsForCustomField: "Text for {custom_field_name} is too long",
      consentNotChecked: "You must agree to our terms and conditions",
      noCaptchaSelected: "Captcha is required",
      thankYou: "Thank you for your vote",
    },
    resultsParams: {
      singleVote: "vote",
      multipleVotes: "votes",
      singleAnswer: "answer",
      multipleAnswers: "answers",
    },
  },
};
//# sourceURL=yop-public-js-extra
/* ]]> */

var _hsq = _hsq || [];
_hsq.push(["setContentType", "standard-page"]);

document.addEventListener("DOMContentLoaded", function () {
  // Get all the parent containers
  const panels = document.querySelectorAll(".l-tbpanel__item24");

  panels.forEach((panel) => {
    const cardsContainer = panel.querySelector(".cs-cards-result");
    const items = cardsContainer.querySelectorAll(".l-dcbl");
    const toggleButton = panel.querySelector(".js-open-more-cs");
    const toggleButtonText = toggleButton.querySelector(".text");

    if (items.length > 4) {
      // Create a new outer container for the excess items
      const outerWrapper = document.createElement("div");
      outerWrapper.classList.add("hidden-items-wrapper");
      outerWrapper.style.maxHeight = "0"; // Initially hide it

      // Create an inner wrapper to measure its height
      const innerWrapper = document.createElement("div");
      innerWrapper.classList.add("inner-wrapper");

      // Move excess items into the inner wrapper
      for (let i = 4; i < items.length; i++) {
        innerWrapper.appendChild(items[i]);
      }

      // Append the inner wrapper to the outer wrapper
      outerWrapper.appendChild(innerWrapper);

      // Append the outer wrapper to the main container
      cardsContainer.appendChild(outerWrapper);

      // Add click event listener to the button
      toggleButton.addEventListener("click", function () {
        outerWrapper.classList.toggle("show");
        if (outerWrapper.classList.contains("show")) {
          outerWrapper.style.maxHeight = innerWrapper.scrollHeight + "px"; // Expand to the height of the inner wrapper
          toggleButtonText.textContent = "hide examples";
        } else {
          outerWrapper.style.maxHeight = "0"; // Collapse back
          toggleButtonText.textContent = "load more examples";
        }
      });
    } else {
      toggleButton.style.display = "none";
    }
  });
});

document.addEventListener("gform_post_render", function () {
  let disabled = document.querySelectorAll(".gf_readonly");
  disabled.forEach((element) => {
    element.querySelector("input").setAttribute("disabled", "disabled");
  });
  let mandatory = document.querySelectorAll(".mandatory");
  mandatory.forEach((element) => {
    element
      .querySelector("input[type=radio]")
      .setAttribute("onclick", "return false;");
  });
});

/* <![CDATA[ */

/* ]]&gt; */

/* <![CDATA[ */
document.getElementById("ak_js_1").setAttribute("value", new Date().getTime());
/* ]]&gt; */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  gformInitSpinner(
    7,
    "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
    true,
  );
  jQuery("#gform_ajax_frame_7").on("load", function () {
    var contents = jQuery(this).contents().find("*").html();
    var is_postback = contents.indexOf("GF_AJAX_POSTBACK") >= 0;
    if (!is_postback) {
      return;
    }
    var form_content = jQuery(this).contents().find("#gform_wrapper_7");
    var is_confirmation =
      jQuery(this).contents().find("#gform_confirmation_wrapper_7").length > 0;
    var is_redirect = contents.indexOf("gformRedirect(){") >= 0;
    var is_form = form_content.length > 0 && !is_redirect && !is_confirmation;
    var mt =
      parseInt(jQuery("html").css("margin-top"), 10) +
      parseInt(jQuery("body").css("margin-top"), 10) +
      100;
    if (is_form) {
      jQuery("#gform_wrapper_7").html(form_content.html());
      if (form_content.hasClass("gform_validation_error")) {
        jQuery("#gform_wrapper_7").addClass("gform_validation_error");
      } else {
        jQuery("#gform_wrapper_7").removeClass("gform_validation_error");
      }
      setTimeout(function () {
        /* delay the scroll by 50 milliseconds to fix a bug in chrome */ jQuery(
          document,
        ).scrollTop(jQuery("#gform_wrapper_7").offset().top - mt);
      }, 50);
      if (window["gformInitDatepicker"]) {
        gformInitDatepicker();
      }
      if (window["gformInitPriceFields"]) {
        gformInitPriceFields();
      }
      var current_page = jQuery("#gform_source_page_number_7").val();
      gformInitSpinner(
        7,
        "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
        true,
      );
      jQuery(document).trigger("gform_page_loaded", [7, current_page]);
      window["gf_submitting_7"] = false;
    } else if (!is_redirect) {
      var confirmation_content = jQuery(this)
        .contents()
        .find(".GF_AJAX_POSTBACK")
        .html();
      if (!confirmation_content) {
        confirmation_content = contents;
      }
      jQuery("#gform_wrapper_7").replaceWith(confirmation_content);
      jQuery(document).scrollTop(jQuery("#gf_7").offset().top - mt);
      jQuery(document).trigger("gform_confirmation_loaded", [7]);
      window["gf_submitting_7"] = false;
      wp.a11y.speak(jQuery("#gform_confirmation_message_7").text());
    } else {
      jQuery("#gform_7").append(contents);
      if (window["gformRedirect"]) {
        gformRedirect();
      }
    }
    jQuery(document).trigger("gform_pre_post_render", [
      {
        formId: "7",
        currentPage: "current_page",
        abort: function () {
          this.preventDefault();
        },
      },
    ]);
    if (event && event.defaultPrevented) {
      return;
    }
    const gformWrapperDiv = document.getElementById("gform_wrapper_7");
    if (gformWrapperDiv) {
      const visibilitySpan = document.createElement("span");
      visibilitySpan.id = "gform_visibility_test_7";
      gformWrapperDiv.insertAdjacentElement("afterend", visibilitySpan);
    }
    const visibilityTestDiv = document.getElementById(
      "gform_visibility_test_7",
    );
    let postRenderFired = false;
    function triggerPostRender() {
      if (postRenderFired) {
        return;
      }
      postRenderFired = true;
      gform.core.triggerPostRenderEvents(7, current_page);
      if (visibilityTestDiv) {
        visibilityTestDiv.parentNode.removeChild(visibilityTestDiv);
      }
    }
    function debounce(func, wait, immediate) {
      var timeout;
      return function () {
        var context = this,
          args = arguments;
        var later = function () {
          timeout = null;
          if (!immediate) func.apply(context, args);
        };
        var callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
      };
    }
    const debouncedTriggerPostRender = debounce(function () {
      triggerPostRender();
    }, 200);
    if (visibilityTestDiv && visibilityTestDiv.offsetParent === null) {
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (
            mutation.type === "attributes" &&
            visibilityTestDiv.offsetParent !== null
          ) {
            debouncedTriggerPostRender();
            observer.disconnect();
          }
        });
      });
      observer.observe(document.body, {
        attributes: true,
        childList: false,
        subtree: true,
        attributeFilter: ["style", "class"],
      });
    } else {
      triggerPostRender();
    }
  });
});
/* ]]&gt; */

document.addEventListener("DOMContentLoaded", function () {
  var headings = document.querySelectorAll(
    ".single-post__content-wrap h2, .single-post__content-wrap h3",
  );
  headings.forEach(function (heading) {
    var headingText = heading.innerText || heading.textContent;
    // Replace dots and colons with hyphens in the heading text
    var headingId = headingText
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "");
    headingId = headingId.replace(/-$/, "");
    var span = document.createElement("span");
    span.id = headingId;
    span.classList.add("scroll-off");
    heading.appendChild(span);
  });

  jQuery(".ez-toc-toggle").click(function (event) {
    event.preventDefault(); // Prevent the default action
    jQuery(".ez-toc-list").slideToggle("fast");
    jQuery("html, body").animate(
      {
        scrollTop: jQuery("#ez-toc-container").offset().top,
      },
      1000,
    ); // Adjust the duration as needed
  });
});

document.addEventListener("gform_post_render", function () {
  let disabled = document.querySelectorAll(".gf_readonly");
  disabled.forEach((element) => {
    element.querySelector("input").setAttribute("disabled", "disabled");
  });
  let mandatory = document.querySelectorAll(".mandatory");
  mandatory.forEach((element) => {
    element
      .querySelector("input[type=radio]")
      .setAttribute("onclick", "return false;");
  });
});

/* <![CDATA[ */
document.getElementById("ak_js_2").setAttribute("value", new Date().getTime());
/* ]]&gt; */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  gformInitSpinner(
    9,
    "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
    true,
  );
  jQuery("#gform_ajax_frame_9").on("load", function () {
    var contents = jQuery(this).contents().find("*").html();
    var is_postback = contents.indexOf("GF_AJAX_POSTBACK") >= 0;
    if (!is_postback) {
      return;
    }
    var form_content = jQuery(this).contents().find("#gform_wrapper_9");
    var is_confirmation =
      jQuery(this).contents().find("#gform_confirmation_wrapper_9").length > 0;
    var is_redirect = contents.indexOf("gformRedirect(){") >= 0;
    var is_form = form_content.length > 0 && !is_redirect && !is_confirmation;
    var mt =
      parseInt(jQuery("html").css("margin-top"), 10) +
      parseInt(jQuery("body").css("margin-top"), 10) +
      100;
    if (is_form) {
      jQuery("#gform_wrapper_9").html(form_content.html());
      if (form_content.hasClass("gform_validation_error")) {
        jQuery("#gform_wrapper_9").addClass("gform_validation_error");
      } else {
        jQuery("#gform_wrapper_9").removeClass("gform_validation_error");
      }
      setTimeout(function () {
        /* delay the scroll by 50 milliseconds to fix a bug in chrome */ jQuery(
          document,
        ).scrollTop(jQuery("#gform_wrapper_9").offset().top - mt);
      }, 50);
      if (window["gformInitDatepicker"]) {
        gformInitDatepicker();
      }
      if (window["gformInitPriceFields"]) {
        gformInitPriceFields();
      }
      var current_page = jQuery("#gform_source_page_number_9").val();
      gformInitSpinner(
        9,
        "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
        true,
      );
      jQuery(document).trigger("gform_page_loaded", [9, current_page]);
      window["gf_submitting_9"] = false;
    } else if (!is_redirect) {
      var confirmation_content = jQuery(this)
        .contents()
        .find(".GF_AJAX_POSTBACK")
        .html();
      if (!confirmation_content) {
        confirmation_content = contents;
      }
      jQuery("#gform_wrapper_9").replaceWith(confirmation_content);
      jQuery(document).scrollTop(jQuery("#gf_9").offset().top - mt);
      jQuery(document).trigger("gform_confirmation_loaded", [9]);
      window["gf_submitting_9"] = false;
      wp.a11y.speak(jQuery("#gform_confirmation_message_9").text());
    } else {
      jQuery("#gform_9").append(contents);
      if (window["gformRedirect"]) {
        gformRedirect();
      }
    }
    jQuery(document).trigger("gform_pre_post_render", [
      {
        formId: "9",
        currentPage: "current_page",
        abort: function () {
          this.preventDefault();
        },
      },
    ]);
    if (event && event.defaultPrevented) {
      return;
    }
    const gformWrapperDiv = document.getElementById("gform_wrapper_9");
    if (gformWrapperDiv) {
      const visibilitySpan = document.createElement("span");
      visibilitySpan.id = "gform_visibility_test_9";
      gformWrapperDiv.insertAdjacentElement("afterend", visibilitySpan);
    }
    const visibilityTestDiv = document.getElementById(
      "gform_visibility_test_9",
    );
    let postRenderFired = false;
    function triggerPostRender() {
      if (postRenderFired) {
        return;
      }
      postRenderFired = true;
      gform.core.triggerPostRenderEvents(9, current_page);
      if (visibilityTestDiv) {
        visibilityTestDiv.parentNode.removeChild(visibilityTestDiv);
      }
    }
    function debounce(func, wait, immediate) {
      var timeout;
      return function () {
        var context = this,
          args = arguments;
        var later = function () {
          timeout = null;
          if (!immediate) func.apply(context, args);
        };
        var callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
      };
    }
    const debouncedTriggerPostRender = debounce(function () {
      triggerPostRender();
    }, 200);
    if (visibilityTestDiv && visibilityTestDiv.offsetParent === null) {
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (
            mutation.type === "attributes" &&
            visibilityTestDiv.offsetParent !== null
          ) {
            debouncedTriggerPostRender();
            observer.disconnect();
          }
        });
      });
      observer.observe(document.body, {
        attributes: true,
        childList: false,
        subtree: true,
        attributeFilter: ["style", "class"],
      });
    } else {
      triggerPostRender();
    }
  });
});
/* ]]&gt; */

document.addEventListener("gform_post_render", function () {
  let disabled = document.querySelectorAll(".gf_readonly");
  disabled.forEach((element) => {
    element.querySelector("input").setAttribute("disabled", "disabled");
  });
  let mandatory = document.querySelectorAll(".mandatory");
  mandatory.forEach((element) => {
    element
      .querySelector("input[type=radio]")
      .setAttribute("onclick", "return false;");
  });
});

/* <![CDATA[ */
document.getElementById("ak_js_3").setAttribute("value", new Date().getTime());
/* ]]&gt; */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  gformInitSpinner(
    6,
    "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
    true,
  );
  jQuery("#gform_ajax_frame_6").on("load", function () {
    var contents = jQuery(this).contents().find("*").html();
    var is_postback = contents.indexOf("GF_AJAX_POSTBACK") >= 0;
    if (!is_postback) {
      return;
    }
    var form_content = jQuery(this).contents().find("#gform_wrapper_6");
    var is_confirmation =
      jQuery(this).contents().find("#gform_confirmation_wrapper_6").length > 0;
    var is_redirect = contents.indexOf("gformRedirect(){") >= 0;
    var is_form = form_content.length > 0 && !is_redirect && !is_confirmation;
    var mt =
      parseInt(jQuery("html").css("margin-top"), 10) +
      parseInt(jQuery("body").css("margin-top"), 10) +
      100;
    if (is_form) {
      jQuery("#gform_wrapper_6").html(form_content.html());
      if (form_content.hasClass("gform_validation_error")) {
        jQuery("#gform_wrapper_6").addClass("gform_validation_error");
      } else {
        jQuery("#gform_wrapper_6").removeClass("gform_validation_error");
      }
      setTimeout(function () {
        /* delay the scroll by 50 milliseconds to fix a bug in chrome */ jQuery(
          document,
        ).scrollTop(jQuery("#gform_wrapper_6").offset().top - mt);
      }, 50);
      if (window["gformInitDatepicker"]) {
        gformInitDatepicker();
      }
      if (window["gformInitPriceFields"]) {
        gformInitPriceFields();
      }
      var current_page = jQuery("#gform_source_page_number_6").val();
      gformInitSpinner(
        6,
        "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
        true,
      );
      jQuery(document).trigger("gform_page_loaded", [6, current_page]);
      window["gf_submitting_6"] = false;
    } else if (!is_redirect) {
      var confirmation_content = jQuery(this)
        .contents()
        .find(".GF_AJAX_POSTBACK")
        .html();
      if (!confirmation_content) {
        confirmation_content = contents;
      }
      jQuery("#gform_wrapper_6").replaceWith(confirmation_content);
      jQuery(document).scrollTop(jQuery("#gf_6").offset().top - mt);
      jQuery(document).trigger("gform_confirmation_loaded", [6]);
      window["gf_submitting_6"] = false;
      wp.a11y.speak(jQuery("#gform_confirmation_message_6").text());
    } else {
      jQuery("#gform_6").append(contents);
      if (window["gformRedirect"]) {
        gformRedirect();
      }
    }
    jQuery(document).trigger("gform_pre_post_render", [
      {
        formId: "6",
        currentPage: "current_page",
        abort: function () {
          this.preventDefault();
        },
      },
    ]);
    if (event && event.defaultPrevented) {
      return;
    }
    const gformWrapperDiv = document.getElementById("gform_wrapper_6");
    if (gformWrapperDiv) {
      const visibilitySpan = document.createElement("span");
      visibilitySpan.id = "gform_visibility_test_6";
      gformWrapperDiv.insertAdjacentElement("afterend", visibilitySpan);
    }
    const visibilityTestDiv = document.getElementById(
      "gform_visibility_test_6",
    );
    let postRenderFired = false;
    function triggerPostRender() {
      if (postRenderFired) {
        return;
      }
      postRenderFired = true;
      gform.core.triggerPostRenderEvents(6, current_page);
      if (visibilityTestDiv) {
        visibilityTestDiv.parentNode.removeChild(visibilityTestDiv);
      }
    }
    function debounce(func, wait, immediate) {
      var timeout;
      return function () {
        var context = this,
          args = arguments;
        var later = function () {
          timeout = null;
          if (!immediate) func.apply(context, args);
        };
        var callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
      };
    }
    const debouncedTriggerPostRender = debounce(function () {
      triggerPostRender();
    }, 200);
    if (visibilityTestDiv && visibilityTestDiv.offsetParent === null) {
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (
            mutation.type === "attributes" &&
            visibilityTestDiv.offsetParent !== null
          ) {
            debouncedTriggerPostRender();
            observer.disconnect();
          }
        });
      });
      observer.observe(document.body, {
        attributes: true,
        childList: false,
        subtree: true,
        attributeFilter: ["style", "class"],
      });
    } else {
      triggerPostRender();
    }
  });
});
/* ]]&gt; */

document.addEventListener("gform_post_render", function () {
  let disabled = document.querySelectorAll(".gf_readonly");
  disabled.forEach((element) => {
    element.querySelector("input").setAttribute("disabled", "disabled");
  });
  let mandatory = document.querySelectorAll(".mandatory");
  mandatory.forEach((element) => {
    element
      .querySelector("input[type=radio]")
      .setAttribute("onclick", "return false;");
  });
});

/* <![CDATA[ */
document.getElementById("ak_js_4").setAttribute("value", new Date().getTime());
/* ]]&gt; */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  gformInitSpinner(
    4,
    "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
    true,
  );
  jQuery("#gform_ajax_frame_4").on("load", function () {
    var contents = jQuery(this).contents().find("*").html();
    var is_postback = contents.indexOf("GF_AJAX_POSTBACK") >= 0;
    if (!is_postback) {
      return;
    }
    var form_content = jQuery(this).contents().find("#gform_wrapper_4");
    var is_confirmation =
      jQuery(this).contents().find("#gform_confirmation_wrapper_4").length > 0;
    var is_redirect = contents.indexOf("gformRedirect(){") >= 0;
    var is_form = form_content.length > 0 && !is_redirect && !is_confirmation;
    var mt =
      parseInt(jQuery("html").css("margin-top"), 10) +
      parseInt(jQuery("body").css("margin-top"), 10) +
      100;
    if (is_form) {
      jQuery("#gform_wrapper_4").html(form_content.html());
      if (form_content.hasClass("gform_validation_error")) {
        jQuery("#gform_wrapper_4").addClass("gform_validation_error");
      } else {
        jQuery("#gform_wrapper_4").removeClass("gform_validation_error");
      }
      setTimeout(function () {
        /* delay the scroll by 50 milliseconds to fix a bug in chrome */ jQuery(
          document,
        ).scrollTop(jQuery("#gform_wrapper_4").offset().top - mt);
      }, 50);
      if (window["gformInitDatepicker"]) {
        gformInitDatepicker();
      }
      if (window["gformInitPriceFields"]) {
        gformInitPriceFields();
      }
      var current_page = jQuery("#gform_source_page_number_4").val();
      gformInitSpinner(
        4,
        "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
        true,
      );
      jQuery(document).trigger("gform_page_loaded", [4, current_page]);
      window["gf_submitting_4"] = false;
    } else if (!is_redirect) {
      var confirmation_content = jQuery(this)
        .contents()
        .find(".GF_AJAX_POSTBACK")
        .html();
      if (!confirmation_content) {
        confirmation_content = contents;
      }
      jQuery("#gform_wrapper_4").replaceWith(confirmation_content);
      jQuery(document).scrollTop(jQuery("#gf_4").offset().top - mt);
      jQuery(document).trigger("gform_confirmation_loaded", [4]);
      window["gf_submitting_4"] = false;
      wp.a11y.speak(jQuery("#gform_confirmation_message_4").text());
    } else {
      jQuery("#gform_4").append(contents);
      if (window["gformRedirect"]) {
        gformRedirect();
      }
    }
    jQuery(document).trigger("gform_pre_post_render", [
      {
        formId: "4",
        currentPage: "current_page",
        abort: function () {
          this.preventDefault();
        },
      },
    ]);
    if (event && event.defaultPrevented) {
      return;
    }
    const gformWrapperDiv = document.getElementById("gform_wrapper_4");
    if (gformWrapperDiv) {
      const visibilitySpan = document.createElement("span");
      visibilitySpan.id = "gform_visibility_test_4";
      gformWrapperDiv.insertAdjacentElement("afterend", visibilitySpan);
    }
    const visibilityTestDiv = document.getElementById(
      "gform_visibility_test_4",
    );
    let postRenderFired = false;
    function triggerPostRender() {
      if (postRenderFired) {
        return;
      }
      postRenderFired = true;
      gform.core.triggerPostRenderEvents(4, current_page);
      if (visibilityTestDiv) {
        visibilityTestDiv.parentNode.removeChild(visibilityTestDiv);
      }
    }
    function debounce(func, wait, immediate) {
      var timeout;
      return function () {
        var context = this,
          args = arguments;
        var later = function () {
          timeout = null;
          if (!immediate) func.apply(context, args);
        };
        var callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
      };
    }
    const debouncedTriggerPostRender = debounce(function () {
      triggerPostRender();
    }, 200);
    if (visibilityTestDiv && visibilityTestDiv.offsetParent === null) {
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (
            mutation.type === "attributes" &&
            visibilityTestDiv.offsetParent !== null
          ) {
            debouncedTriggerPostRender();
            observer.disconnect();
          }
        });
      });
      observer.observe(document.body, {
        attributes: true,
        childList: false,
        subtree: true,
        attributeFilter: ["style", "class"],
      });
    } else {
      triggerPostRender();
    }
  });
});
/* ]]&gt; */

/* <![CDATA[ */
var leadin_wordpress = {
  userRole: "visitor",
  pageType: "page",
  leadinPluginVersion: "11.3.33",
};
var leadin_wordpress = {
  userRole: "visitor",
  pageType: "page",
  leadinPluginVersion: "11.3.33",
};
//# sourceURL=leadin-script-loader-js-js-extra
/* ]]> */

/* <![CDATA[ */
wp.i18n.setLocaleData({ "text direction\u0004ltr": ["ltr"] });
//# sourceURL=wp-i18n-js-after
/* ]]> */

/* <![CDATA[ */
var dsAjax = {
  admin_url: "https://www.digitalsilk.com/wp-admin/admin-ajax.php",
  page_id: "2928",
  category_id: null,
  tag_id: null,
  base_url: "https://www.digitalsilk.com",
  s: null,
  sc: null,
  home_popup: "5",
  thank_you_heading: "Thank You!",
  thank_you_text: "A download link has been sent to your inbox. ",
  is_front_page: "",
  whitepaper_form: "9",
  client_ip: "2405:201:d017:684f:69c4:c189:b5c4:fc7d",
  is_single: "",
  klaviyo_form: "29",
};
//# sourceURL=main-js-js-extra
/* ]]> */

/* <![CDATA[ */
var complianz = {
  prefix: "cmplz_",
  user_banner_id: "1",
  set_cookies: [],
  block_ajax_content: "0",
  banner_version: "42",
  version: "7.3.0",
  store_consent: "",
  do_not_track_enabled: "",
  consenttype: "optout",
  region: "",
  geoip: "1",
  dismiss_timeout: "",
  disable_cookiebanner: "",
  soft_cookiewall: "",
  dismiss_on_scroll: "",
  cookie_expiry: "365",
  url: "https://www.digitalsilk.com/wp-json/complianz/v1/",
  locale: "lang=en&locale=en_US",
  set_cookies_on_root: "0",
  cookie_domain: "",
  current_policy_id: "46",
  cookie_path: "/",
  categories: { statistics: "statistics", marketing: "marketing" },
  tcf_active: "",
  placeholdertext: "Click to accept {category} cookies and enable this content",
  css_file:
    "https://www.digitalsilk.com/wp-content/uploads/complianz/css/banner-{banner_id}-{type}.css?v=42",
  page_links: {
    eu: {
      "cookie-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
    },
    us: {
      "cookie-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement-children": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
    },
    uk: {
      "cookie-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement-children": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
    },
    ca: {
      "cookie-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement-children": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
    },
    au: {
      "cookie-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement-children": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
    },
    za: {
      "cookie-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement-children": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
    },
    br: {
      "cookie-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
      "privacy-statement-children": {
        title: "",
        url: "https://www.digitalsilk.com/digital-trends/data-driven-marketing-strategy/",
      },
    },
  },
  tm_categories: "1",
  forceEnableStats: "",
  preview: "",
  clean_cookies: "",
  aria_label: "Click to accept {category} cookies and enable this content",
};
//# sourceURL=cmplz-cookiebanner-js-extra
/* ]]> */

/* <![CDATA[ */
let cmplzBlockedContent = document.querySelector(
  ".cmplz-blocked-content-notice",
);
if (cmplzBlockedContent) {
  cmplzBlockedContent.addEventListener("click", function (event) {
    event.stopPropagation();
  });
}

//# sourceURL=cmplz-cookiebanner-js-after
/* ]]> */

/* <![CDATA[ */
var gform_i18n = {
  datepicker: {
    days: {
      monday: "Mo",
      tuesday: "Tu",
      wednesday: "We",
      thursday: "Th",
      friday: "Fr",
      saturday: "Sa",
      sunday: "Su",
    },
    months: {
      january: "January",
      february: "February",
      march: "March",
      april: "April",
      may: "May",
      june: "June",
      july: "July",
      august: "August",
      september: "September",
      october: "October",
      november: "November",
      december: "December",
    },
    firstDay: 1,
    iconText: "Select date",
  },
};
var gf_legacy_multi = [];
var gform_gravityforms = {
  strings: {
    invalid_file_extension:
      "This type of file is not allowed. Must be one of the following:",
    delete_file: "Delete this file",
    in_progress: "in progress",
    file_exceeds_limit: "File exceeds size limit",
    illegal_extension: "This type of file is not allowed.",
    max_reached: "Maximum number of files reached",
    unknown_error: "There was a problem while saving the file on the server",
    currently_uploading: "Please wait for the uploading to complete",
    cancel: "Cancel",
    cancel_upload: "Cancel this upload",
    cancelled: "Cancelled",
    error: "Error",
    message: "Message",
  },
  vars: {
    images_url:
      "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images",
  },
};
var gf_global = {
  gf_currency_config: {
    name: "U.S. Dollar",
    symbol_left: "$",
    symbol_right: "",
    symbol_padding: "",
    thousand_separator: ",",
    decimal_separator: ".",
    decimals: 2,
    code: "USD",
  },
  base_url: "https://www.digitalsilk.com/wp-content/plugins/gravityforms",
  number_formats: [],
  spinnerUrl:
    "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
  version_hash: "c15f62ddd7c9fd9c2ca4c12ffee5bb15",
  strings: {
    newRowAdded: "New row added.",
    rowRemoved: "Row removed",
    formSaved:
      "The form has been saved.  The content contains the link to return and complete the form.",
  },
};
var gf_global = {
  gf_currency_config: {
    name: "U.S. Dollar",
    symbol_left: "$",
    symbol_right: "",
    symbol_padding: "",
    thousand_separator: ",",
    decimal_separator: ".",
    decimals: 2,
    code: "USD",
  },
  base_url: "https://www.digitalsilk.com/wp-content/plugins/gravityforms",
  number_formats: [],
  spinnerUrl:
    "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
  version_hash: "c15f62ddd7c9fd9c2ca4c12ffee5bb15",
  strings: {
    newRowAdded: "New row added.",
    rowRemoved: "Row removed",
    formSaved:
      "The form has been saved.  The content contains the link to return and complete the form.",
  },
};
var gf_global = {
  gf_currency_config: {
    name: "U.S. Dollar",
    symbol_left: "$",
    symbol_right: "",
    symbol_padding: "",
    thousand_separator: ",",
    decimal_separator: ".",
    decimals: 2,
    code: "USD",
  },
  base_url: "https://www.digitalsilk.com/wp-content/plugins/gravityforms",
  number_formats: [],
  spinnerUrl:
    "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
  version_hash: "c15f62ddd7c9fd9c2ca4c12ffee5bb15",
  strings: {
    newRowAdded: "New row added.",
    rowRemoved: "Row removed",
    formSaved:
      "The form has been saved.  The content contains the link to return and complete the form.",
  },
};
var gf_global = {
  gf_currency_config: {
    name: "U.S. Dollar",
    symbol_left: "$",
    symbol_right: "",
    symbol_padding: "",
    thousand_separator: ",",
    decimal_separator: ".",
    decimals: 2,
    code: "USD",
  },
  base_url: "https://www.digitalsilk.com/wp-content/plugins/gravityforms",
  number_formats: [],
  spinnerUrl:
    "https://www.digitalsilk.com/wp-content/plugins/gravityforms/images/spinner.svg",
  version_hash: "c15f62ddd7c9fd9c2ca4c12ffee5bb15",
  strings: {
    newRowAdded: "New row added.",
    rowRemoved: "Row removed",
    formSaved:
      "The form has been saved.  The content contains the link to return and complete the form.",
  },
};
//# sourceURL=gform_gravityforms-js-extra
/* ]]> */

/* <![CDATA[ */
var gform_theme_config = {
  common: {
    form: {
      honeypot: { version_hash: "c15f62ddd7c9fd9c2ca4c12ffee5bb15" },
      ajax: {
        ajaxurl: "https://www.digitalsilk.com/wp-admin/admin-ajax.php",
        ajax_submission_nonce: "bd17320523",
        i18n: {
          step_announcement: "Step %1$s of %2$s, %3$s",
          unknown_error:
            "There was an unknown error processing your request. Please try again.",
        },
      },
    },
  },
  hmr_dev: "",
  public_path:
    "https://www.digitalsilk.com/wp-content/plugins/gravityforms/assets/js/dist/",
  config_nonce: "cae58f220b",
};
//# sourceURL=gform_gravityforms_theme-js-extra
/* ]]> */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  jQuery(document).on(
    "gform_post_render",
    function (event, formId, currentPage) {
      if (formId == 7) {
        if (typeof Placeholders != "undefined") {
          Placeholders.enable();
        }
      }
    },
  );
  jQuery(document).on(
    "gform_post_conditional_logic",
    function (event, formId, fields, isInit) {},
  );
});
/* ]]> */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  jQuery(document).trigger("gform_pre_post_render", [
    {
      formId: "7",
      currentPage: "1",
      abort: function () {
        this.preventDefault();
      },
    },
  ]);
  if (event && event.defaultPrevented) {
    return;
  }
  const gformWrapperDiv = document.getElementById("gform_wrapper_7");
  if (gformWrapperDiv) {
    const visibilitySpan = document.createElement("span");
    visibilitySpan.id = "gform_visibility_test_7";
    gformWrapperDiv.insertAdjacentElement("afterend", visibilitySpan);
  }
  const visibilityTestDiv = document.getElementById("gform_visibility_test_7");
  let postRenderFired = false;
  function triggerPostRender() {
    if (postRenderFired) {
      return;
    }
    postRenderFired = true;
    gform.core.triggerPostRenderEvents(7, 1);
    if (visibilityTestDiv) {
      visibilityTestDiv.parentNode.removeChild(visibilityTestDiv);
    }
  }
  function debounce(func, wait, immediate) {
    var timeout;
    return function () {
      var context = this,
        args = arguments;
      var later = function () {
        timeout = null;
        if (!immediate) func.apply(context, args);
      };
      var callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(context, args);
    };
  }
  const debouncedTriggerPostRender = debounce(function () {
    triggerPostRender();
  }, 200);
  if (visibilityTestDiv && visibilityTestDiv.offsetParent === null) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          visibilityTestDiv.offsetParent !== null
        ) {
          debouncedTriggerPostRender();
          observer.disconnect();
        }
      });
    });
    observer.observe(document.body, {
      attributes: true,
      childList: false,
      subtree: true,
      attributeFilter: ["style", "class"],
    });
  } else {
    triggerPostRender();
  }
});
/* ]]> */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  jQuery(document).on(
    "gform_post_render",
    function (event, formId, currentPage) {
      if (formId == 9) {
        if (typeof Placeholders != "undefined") {
          Placeholders.enable();
        }
      }
    },
  );
  jQuery(document).on(
    "gform_post_conditional_logic",
    function (event, formId, fields, isInit) {},
  );
});
/* ]]> */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  jQuery(document).trigger("gform_pre_post_render", [
    {
      formId: "9",
      currentPage: "1",
      abort: function () {
        this.preventDefault();
      },
    },
  ]);
  if (event && event.defaultPrevented) {
    return;
  }
  const gformWrapperDiv = document.getElementById("gform_wrapper_9");
  if (gformWrapperDiv) {
    const visibilitySpan = document.createElement("span");
    visibilitySpan.id = "gform_visibility_test_9";
    gformWrapperDiv.insertAdjacentElement("afterend", visibilitySpan);
  }
  const visibilityTestDiv = document.getElementById("gform_visibility_test_9");
  let postRenderFired = false;
  function triggerPostRender() {
    if (postRenderFired) {
      return;
    }
    postRenderFired = true;
    gform.core.triggerPostRenderEvents(9, 1);
    if (visibilityTestDiv) {
      visibilityTestDiv.parentNode.removeChild(visibilityTestDiv);
    }
  }
  function debounce(func, wait, immediate) {
    var timeout;
    return function () {
      var context = this,
        args = arguments;
      var later = function () {
        timeout = null;
        if (!immediate) func.apply(context, args);
      };
      var callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(context, args);
    };
  }
  const debouncedTriggerPostRender = debounce(function () {
    triggerPostRender();
  }, 200);
  if (visibilityTestDiv && visibilityTestDiv.offsetParent === null) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          visibilityTestDiv.offsetParent !== null
        ) {
          debouncedTriggerPostRender();
          observer.disconnect();
        }
      });
    });
    observer.observe(document.body, {
      attributes: true,
      childList: false,
      subtree: true,
      attributeFilter: ["style", "class"],
    });
  } else {
    triggerPostRender();
  }
});
/* ]]> */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  jQuery(document).on(
    "gform_post_render",
    function (event, formId, currentPage) {
      if (formId == 6) {
        if (typeof Placeholders != "undefined") {
          Placeholders.enable();
        }
      }
    },
  );
  jQuery(document).on(
    "gform_post_conditional_logic",
    function (event, formId, fields, isInit) {},
  );
});
/* ]]> */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  jQuery(document).trigger("gform_pre_post_render", [
    {
      formId: "6",
      currentPage: "1",
      abort: function () {
        this.preventDefault();
      },
    },
  ]);
  if (event && event.defaultPrevented) {
    return;
  }
  const gformWrapperDiv = document.getElementById("gform_wrapper_6");
  if (gformWrapperDiv) {
    const visibilitySpan = document.createElement("span");
    visibilitySpan.id = "gform_visibility_test_6";
    gformWrapperDiv.insertAdjacentElement("afterend", visibilitySpan);
  }
  const visibilityTestDiv = document.getElementById("gform_visibility_test_6");
  let postRenderFired = false;
  function triggerPostRender() {
    if (postRenderFired) {
      return;
    }
    postRenderFired = true;
    gform.core.triggerPostRenderEvents(6, 1);
    if (visibilityTestDiv) {
      visibilityTestDiv.parentNode.removeChild(visibilityTestDiv);
    }
  }
  function debounce(func, wait, immediate) {
    var timeout;
    return function () {
      var context = this,
        args = arguments;
      var later = function () {
        timeout = null;
        if (!immediate) func.apply(context, args);
      };
      var callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(context, args);
    };
  }
  const debouncedTriggerPostRender = debounce(function () {
    triggerPostRender();
  }, 200);
  if (visibilityTestDiv && visibilityTestDiv.offsetParent === null) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          visibilityTestDiv.offsetParent !== null
        ) {
          debouncedTriggerPostRender();
          observer.disconnect();
        }
      });
    });
    observer.observe(document.body, {
      attributes: true,
      childList: false,
      subtree: true,
      attributeFilter: ["style", "class"],
    });
  } else {
    triggerPostRender();
  }
});
/* ]]> */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  jQuery(document).on(
    "gform_post_render",
    function (event, formId, currentPage) {
      if (formId == 4) {
        if (typeof Placeholders != "undefined") {
          Placeholders.enable();
        }
      }
    },
  );
  jQuery(document).on(
    "gform_post_conditional_logic",
    function (event, formId, fields, isInit) {},
  );
});
/* ]]> */

/* <![CDATA[ */
gform.initializeOnLoaded(function () {
  jQuery(document).trigger("gform_pre_post_render", [
    {
      formId: "4",
      currentPage: "1",
      abort: function () {
        this.preventDefault();
      },
    },
  ]);
  if (event && event.defaultPrevented) {
    return;
  }
  const gformWrapperDiv = document.getElementById("gform_wrapper_4");
  if (gformWrapperDiv) {
    const visibilitySpan = document.createElement("span");
    visibilitySpan.id = "gform_visibility_test_4";
    gformWrapperDiv.insertAdjacentElement("afterend", visibilitySpan);
  }
  const visibilityTestDiv = document.getElementById("gform_visibility_test_4");
  let postRenderFired = false;
  function triggerPostRender() {
    if (postRenderFired) {
      return;
    }
    postRenderFired = true;
    gform.core.triggerPostRenderEvents(4, 1);
    if (visibilityTestDiv) {
      visibilityTestDiv.parentNode.removeChild(visibilityTestDiv);
    }
  }
  function debounce(func, wait, immediate) {
    var timeout;
    return function () {
      var context = this,
        args = arguments;
      var later = function () {
        timeout = null;
        if (!immediate) func.apply(context, args);
      };
      var callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(context, args);
    };
  }
  const debouncedTriggerPostRender = debounce(function () {
    triggerPostRender();
  }, 200);
  if (visibilityTestDiv && visibilityTestDiv.offsetParent === null) {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          visibilityTestDiv.offsetParent !== null
        ) {
          debouncedTriggerPostRender();
          observer.disconnect();
        }
      });
    });
    observer.observe(document.body, {
      attributes: true,
      childList: false,
      subtree: true,
      attributeFilter: ["style", "class"],
    });
  } else {
    triggerPostRender();
  }
});
/* ]]> */

var wto = wto || [];
wto.push(["setWTID", "wt-a6eb1414-b072-4f3a-ae8d-7f001656e5c3"]);
wto.push(["webTraxs"]);
(function () {
  var wt = document.createElement("script");
  wt.src = document.location.protocol + "//www.webtraxs.com/wt.php";
  wt.type = "text/javascript";
  wt.async = true;
  var s = document.getElementsByTagName("script")[0];
  s.parentNode.insertBefore(wt, s);
})();

(function (a, e, b, f, g, c, d) {
  a[b] =
    a[b] ||
    function () {
      (a[b].q = a[b].q || []).push(arguments);
    };
  c = e.createElement(f);
  c.async = 1;
  c.src = "https://www.clarity.ms/tag/" + g + "?ref\x3dgtm2";
  d = e.getElementsByTagName(f)[0];
  d.parentNode.insertBefore(c, d);
})(window, document, "clarity", "script", "gpzuli5u3b");

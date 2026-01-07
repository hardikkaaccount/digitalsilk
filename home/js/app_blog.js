!(function () {
  "use strict";
  var e = {
      669: function (e) {
        e.exports = jQuery;
      },
    },
    t = {};
  function o(n) {
    var a = t[n];
    if (void 0 !== a) return a.exports;
    var s = (t[n] = { exports: {} });
    return (e[n](s, s.exports, o), s.exports);
  }
  !(function () {
    var e = o(669),
      t = function (e, t) {
        if (e.className.match("(?:^|\\s)" + t + "(?!\\S)")) return !0;
      },
      n = function (e, t) {
        e.className.match("(?:^|\\s)" + t + "(?!\\S)") ||
          (e.className += " " + t);
      },
      a = function (e, t) {
        e.className = e.className.replace(
          new RegExp("(?:^|\\s)" + t + "(?!\\S)"),
          "",
        );
      },
      s = function (e, o, s, r, i) {
        var l,
          d,
          c,
          u,
          m,
          f,
          p,
          v = window.innerHeight || document.documentElement.clientHeight,
          g = e.length;
        for (f = 0; f < g; ++f)
          if (
            ((l = (m = document.querySelectorAll(o)).length),
            (d = e[f].getBoundingClientRect().top),
            (c = Math.round((d / v) * 100)),
            (u = Math.round(d)),
            ("percent" == i ? c : u) <= r)
          )
            if (t(e[f], o)) t(e[f], s) || n(e[f], s);
            else for (p = 0; p < l; ++p) t(m[p], s) || n(m[p], s);
          else if ((a(e[f], s), !t(e[f], o)))
            for (p = 0; p < l; ++p) a(m[p], s);
      };
    o(669);
    var r = o(669);
    var i = o(669);
    document.addEventListener("DOMContentLoaded", function () {
      var t;
      ("on" === localStorage.getItem("dark-mode") &&
        (e(".dark-mode").addClass("on"),
        e("body").addClass("dark-on"),
        e(".dark-mode").attr("aria-pressed", !0)),
        e(".dark-mode").click(function () {
          e(this).hasClass("on")
            ? (e(this).removeClass("on"),
              e("body").removeClass("dark-on"),
              e(this).attr("aria-pressed", !1),
              localStorage.setItem("dark-mode", "off"))
            : (e(this).addClass("on"),
              e("body").addClass("dark-on"),
              e(this).attr("aria-pressed", !0),
              localStorage.setItem("dark-mode", "on"));
        }),
        document.querySelector(".ez-toc-toggle") &&
          (window.addEventListener(
            "scroll",
            function () {
              s(
                document.querySelectorAll("#ez-toc-container + *"),
                ".m-rel-float",
                "rev-m",
                -1e3,
                "pixels",
              );
            },
            !1,
          ),
          window.addEventListener(
            "resize",
            function () {
              s(
                document.querySelectorAll("#ez-toc-container + *"),
                ".m-rel-float",
                "rev-m",
                -1e3,
                "pixels",
              );
            },
            !1,
          )),
        (function () {
          function e() {
            if (window.innerWidth < 1112) {
              var e = document.getElementById("ez-toc-container");
              if (!e) return;
              (e.classList.add("toc_close"),
                (document.querySelector(".ez-toc-list").style =
                  "display: none"),
                document
                  .querySelector(".ez-toc-toggle")
                  .addEventListener("click", function (e) {
                    if (!e.target.closest(".dark-mode")) {
                      var t = document.querySelector(".ez-toc-toggle");
                      if (e.target.matches(".ez-toc-link")) t && t.click();
                      else if (!e.target.closest("#ez-toc-container")) {
                        var o = document.querySelector(
                          ".toc_close .ez-toc-toggle",
                        );
                        o && o.click();
                      }
                    }
                  }));
            }
          }
          (e(), window.addEventListener("resize", e));
        })(),
        document.querySelector(".single-post") &&
          (t = document.querySelector(".m-rel-float .box-cta__wrap")) &&
          t.addEventListener("click", function (e) {
            (e.preventDefault(),
              (window.dataLayer = window.dataLayer || []),
              window.dataLayer.push({ event: "sidebarctaclick" }),
              setTimeout(function () {
                window.location.href = t.href;
              }, 100));
          }),
        document.querySelector(".js-ajax-block") &&
          (function (e) {
            e(".js-ajax-block").each(function (t) {
              var o, n;
              ((o = e(".js-ajax-block")[t]),
                (n = {
                  module: null,
                  action: null,
                  form: "",
                  moreBtn: e(),
                  results: null,
                  doing_ajax: null,
                  timeout: null,
                  query: { post_type: null, per_page: 9, page: 1 },
                  component_styles: {},
                  ajax_url: ds.ajax_url,
                  preloader:
                    '<div class="filter-loader loader"><div class="spinner"><div class="double-bounce1"></div><div class="double-bounce2"></div></div><div class="loader-bg"></div></div>',
                  init: function (t) {
                    var o = e(t);
                    o &&
                      ((n.module = o),
                      (n.action = o.data("action")),
                      (n.query.post_type = o.data("post-type")),
                      (n.query.posts_per_page = o.data("per-page")),
                      n.initElementsActions());
                  },
                  initElementsActions: function () {
                    var e = n.module.find('div[data-container="ajax-result"]');
                    if (e) {
                      n.results = e;
                      var t = n.module.find(".ajax-load-more");
                      t && ((n.moreBtn = t), n.morePosts());
                      var o = n.module.find('form[data-form="ajax"]');
                      o && ((n.form = o), n.changeForm());
                    }
                    var a = n.module.data("class");
                    a && (n.component_styles.class = a);
                    var s = n.module.data("styles");
                    s && (n.component_styles.styles = s);
                    var r = n.module.data("image");
                    r && (n.component_styles.image = r);
                  },
                  morePosts: function () {
                    n.moreBtn.on("click", function (e) {
                      (e.preventDefault(), n.sendAjax(n.query.page));
                    });
                  },
                  changeForm: function () {
                    var e = n.form.find('input[type="text"], textarea');
                    (e.unbind("keyup"),
                      e.not('[data-ajax="false"]').keyup(function () {
                        (null != n.timeout && clearTimeout(n.timeout),
                          (n.timeout = setTimeout(function () {
                            ((n.timeout = null),
                              n.sendAjax(),
                              t.parent().addClass("is-filter-active"));
                          }, 500)));
                      }));
                    var t = n.form.find('button[type="submit"]');
                    (t.unbind("click"),
                      t.not('[data-ajax="false"]').click(function (e) {
                        (e.preventDefault(),
                          n.sendAjax(),
                          t.parent().addClass("is-filter-active"));
                      }));
                    var o = n.form.find("select");
                    (o.unbind("change"),
                      o.not('[data-ajax="false"]').change(function () {
                        n.sendAjax();
                      }),
                      n.form.unbind("keydown"),
                      n.form.on("keydown", function (e) {
                        13 == e.keyCode && (e.preventDefault(), n.sendAjax());
                      }));
                  },
                  sendAjax: function () {
                    var t =
                      arguments.length > 0 && void 0 !== arguments[0]
                        ? arguments[0]
                        : 0;
                    null != n.doing_ajax &&
                      (n.doing_ajax.abort(),
                      (n.doing_ajax = null),
                      n.module.find(".loader").remove());
                    var o = {
                      action: n.action,
                      query: {
                        post_type: n.query.post_type,
                        posts_per_page: n.query.posts_per_page,
                        paged: t,
                      },
                      component: n.component_styles,
                      device: e(window).width() <= 768 ? "mobile" : "desktop",
                    };
                    (n.form.length > 0 && (o.form = n.form.serialize()),
                      (n.doing_ajax = e.ajax({
                        url: n.ajax_url,
                        type: "POST",
                        data: o,
                        beforeSend: function (e) {
                          n.module.append(n.preloader);
                        },
                        success: function (e) {
                          (e
                            ? (1 === e.page && n.results.html(""),
                              n.results.append(e.posts),
                              e.max_pages === e.page
                                ? n.moreBtn.hide()
                                : n.moreBtn.show(),
                              0 == e.total_posts_showing
                                ? n.module
                                    .find(".js-blog-counter-wrapper")
                                    .hide()
                                : n.module
                                    .find(".js-blog-counter-wrapper")
                                    .show(),
                              e.total_posts_showing &&
                                n.module
                                  .find(".js-blog-counter-showing")
                                  .text(e.total_posts_showing),
                              e.total_posts &&
                                n.module
                                  .find(".js-blog-counter-total")
                                  .text(e.total_posts),
                              (n.query.page = e.page),
                              n.module.find(".loader").remove())
                            : n.moreBtn.hide(),
                            (n.doing_ajax = null));
                        },
                      })));
                  },
                }),
                n.init(o));
            });
          })(r),
        document.querySelector(".poll_module") &&
          setTimeout(function () {
            var e = document.querySelectorAll(".poll_module");
            (document.querySelectorAll(".basic-vote-button"),
              e.forEach(function (e) {
                var t = e.querySelector(".basic-vote-button"),
                  o = e.querySelector(".basic-message");
                (t.addEventListener("click", function (t) {
                  e.classList.add("is-submitted");
                }),
                  o.classList.contains("basic-success") &&
                    e.classList.add("is-submitted"));
              }));
          }, 100),
        (function () {
          if (i(".dt-subscribe")) {
            var e = !1;
            (localStorage.getItem("subsSlide") && (e = !0),
              i(window).on("scroll", function () {
                i(window).scrollTop() >= 3e3 && !e
                  ? i(".dt-subscribe").addClass("active")
                  : e || i(".dt-subscribe").removeClass("active");
              }),
              i(".dt-subscribe-close").on("click", function () {
                (i(".dt-subscribe").removeClass("active"), (e = !0));
              }));
          }
        })());
    });
  })();
})();

(function(){
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky header shadow on scroll
  var header = document.getElementById("siteHeader");
  function onScroll(){
    if (window.scrollY > 12) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav drawer
  var toggle = document.getElementById("navToggle");
  var drawer = document.getElementById("mobileDrawer");
  function closeDrawer(){
    toggle.classList.remove("is-open");
    drawer.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  toggle.addEventListener("click", function(){
    var isOpen = drawer.classList.toggle("is-open");
    toggle.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });
  drawer.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click", closeDrawer);
  });

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(function(item){
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    btn.addEventListener("click", function(){
      var isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item.is-open").forEach(function(openItem){
        if (openItem !== item){
          openItem.classList.remove("is-open");
          openItem.querySelector(".faq-q").setAttribute("aria-expanded", "false");
          openItem.querySelector(".faq-a").style.maxHeight = null;
        }
      });
      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      panel.style.maxHeight = !isOpen ? panel.scrollHeight + "px" : null;
    });
  });

  // Reviews carousel
  var reviewsViewport = document.querySelector(".reviews-viewport");
  if (reviewsViewport){
    var prevArrow = document.querySelector('.reviews-arrow[data-dir="-1"]');
    var nextArrow = document.querySelector('.reviews-arrow[data-dir="1"]');

    function updateReviewArrows(){
      var max = reviewsViewport.scrollWidth - reviewsViewport.clientWidth - 1;
      if (prevArrow) prevArrow.disabled = reviewsViewport.scrollLeft <= 0;
      if (nextArrow) nextArrow.disabled = reviewsViewport.scrollLeft >= max;
    }
    if (prevArrow) prevArrow.addEventListener("click", function(){
      reviewsViewport.scrollBy({ left: -reviewsViewport.clientWidth, behavior: "smooth" });
    });
    if (nextArrow) nextArrow.addEventListener("click", function(){
      reviewsViewport.scrollBy({ left: reviewsViewport.clientWidth, behavior: "smooth" });
    });
    reviewsViewport.addEventListener("scroll", updateReviewArrows, { passive: true });
    window.addEventListener("resize", updateReviewArrows);
    updateReviewArrows();

    // Click-and-drag scrolling with the mouse
    var isDragging = false, dragStartX = 0, dragStartScroll = 0, dragMoved = false;
    reviewsViewport.addEventListener("pointerdown", function(e){
      if (e.pointerType !== "mouse") return;
      isDragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartScroll = reviewsViewport.scrollLeft;
      reviewsViewport.classList.add("is-dragging");
    });
    reviewsViewport.addEventListener("pointermove", function(e){
      if (!isDragging) return;
      var delta = e.clientX - dragStartX;
      if (Math.abs(delta) > 4) dragMoved = true;
      reviewsViewport.scrollLeft = dragStartScroll - delta;
    });
    function endReviewDrag(){
      isDragging = false;
      reviewsViewport.classList.remove("is-dragging");
    }
    reviewsViewport.addEventListener("pointerup", endReviewDrag);
    reviewsViewport.addEventListener("pointerleave", endReviewDrag);
    reviewsViewport.addEventListener("click", function(e){
      if (dragMoved){ e.preventDefault(); e.stopPropagation(); }
    }, true);
  }

  // Reveal on scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add("is-visible"); });
  }
})();

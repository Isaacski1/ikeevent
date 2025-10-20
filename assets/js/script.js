document.addEventListener("DOMContentLoaded", function() {
    const animationElements = document.querySelectorAll('[data-animation]');

    if ("IntersectionObserver" in window) {
        let observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const animation = element.getAttribute('data-animation');
                    const delay = element.getAttribute('data-delay');

                    if (delay) {
                        element.style.animationDelay = delay;
                    }
                    
                    element.classList.add('animated', animation, 'is-visible');

                    observer.unobserve(element);
                }
            });
        }, { threshold: 0.1 });

        animationElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        animationElements.forEach(element => {
            element.classList.add('is-visible');
        });
    }
});

  // Function to scroll to top
  var scrollToTopBtn = $(".scroll-to-top");
  $(window).on("scroll", function () {
    if (scrollToTopBtn.length) {
      if ($(window).scrollTop() > 500) {
        scrollToTopBtn.addClass("show");
      } else {
        scrollToTopBtn.removeClass("show");
      }
    }
  });

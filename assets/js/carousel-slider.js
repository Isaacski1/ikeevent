// Hero Carousel Slider Start
var owl = $('.hero-carousel');
owl.owlCarousel({
    items:1,
    loop:true,
    margin:0,
    dots:false,
    nav:true,
    autoplay:true,
    autoplayTimeout:5000,
    autoplayHoverPause:false,
    animateOut: 'fadeOut',
    animateIn: 'fadeIn'
});
$('.play').on('click',function(){
    owl.trigger('play.owl.autoplay',[5000])
})
$('.stop').on('click',function(){
    owl.trigger('stop.owl.autoplay')
})
// Hero Carousel Slider End


// Testimonial Carousel Slider Start
var testimonialOwl = $('.testimonial-carousel');
testimonialOwl.owlCarousel({
    items:1,
    loop:true,
    margin:0,
    dots:true,
    nav:true,
    autoplay:true,
    autoplayTimeout:5000,
    autoplayHoverPause:false,
    animateOut: 'fadeOut',
    animateIn: 'fadeIn'
});
$('.play').on('click',function(){
    testimonialOwl.trigger('play.owl.autoplay',[5000])
})
$('.stop').on('click',function(){
    testimonialOwl.trigger('stop.owl.autoplay')
})
// Hero Carousel Slider End

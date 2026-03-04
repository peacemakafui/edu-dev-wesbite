(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: true,
        loop: true,
    });


    class CommonHeader extends HTMLElement {
  
        connectedCallback(){
            this.innerHTML = `
            <!-- Topbar Start -->
    <div class="container-fluid bg-dark text-light p-0">
        <div class="row gx-0 d-none d-lg-flex">
            <div class="col-lg-7 px-5 text-start">
                <div class="h-100 d-inline-flex align-items-center">
                    <small class="far fa-clock text-primary me-2"></small>
                    <small>Mon - Fri : 08.00 AM - 05.00 PM</small>
                </div>
            </div>
            <div class="col-lg-5 px-5 text-end">
                <div class="h-100 d-inline-flex align-items-center me-4">
                    <small class="fa fa-envelope text-primary me-2"></small>
                    <a href="mailto:edudevgh@gmail.com" class="text-light"><small>edudevgh@gmail.com</small></a>
                </div>
                <div class="h-100 d-inline-flex align-items-center mx-n2">
                    <a class="btn btn-square btn-link rounded-0 border-0 border-end border-secondary" href="https://www.facebook.com/share/1EdVYG5xV5/" target="_blank" title="Facebook"><i class="fab fa-facebook-f"></i></a>
                    <a class="btn btn-square btn-link rounded-0 border-0 border-end border-secondary" href="https://x.com/EdudevGH?t=d9jMa7ub0nggIkfKpGVktA&s=09" target="_blank" title="X (Twitter)"><i class="fab fa-twitter"></i></a>
                    <a class="btn btn-square btn-link rounded-0 border-0 border-end border-secondary" href="https://www.linkedin.com/in/educationaldevelopmentcentre?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" title="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                    <a class="btn btn-square btn-link rounded-0 border-0 border-end border-secondary" href="https://www.instagram.com/educational_development_centre?igsh=MWQxZ2l4cm83ZjhrMw==" target="_blank" title="Instagram"><i class="fab fa-instagram"></i></a>
                    <a class="btn btn-square btn-link rounded-0" href="https://youtube.com/@edudevgh?si=0xeDfQCD0fqivxA9" target="_blank" title="YouTube"><i class="fab fa-youtube"></i></a>
                </div>
            </div>
        </div>
    </div>
    <!-- Topbar End -->


    <!-- Navbar Start -->
    <nav class="navbar navbar-expand-lg bg-white navbar-light sticky-top p-0">
        <a href="index.html" class="navbar-brand d-flex align-items-center border-end px-4 px-lg-5">
            <img src="img/backdrop.png" alt="EduDev Ghana Logo" style="height: 60px; margin-right: 10px;">
            <h2 class="m-0"><span class="text-primary">EduDev</span> Ghana</h2>
        </a>
        <button type="button" class="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarCollapse">
            <div class="navbar-nav ms-auto p-4 p-lg-0">
                <a href="index.html" class="nav-item nav-link">Home</a>
                <a href="about.html" class="nav-item nav-link">About</a>
                <a href="services.html" class="nav-item nav-link">Services</a>
                <div class="nav-item dropdown">
                    <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">Learning Hub</a>
                    <div class="dropdown-menu bg-light m-0">
                        <a href="faq.html" class="dropdown-item">FAQ</a>
                        <a href="resources.html" class="dropdown-item">Resources</a>
                        <a href="assessments.html" class="dropdown-item">Assessments</a>
                    </div>
                </div>
                <a href="gallery.html" class="nav-item nav-link">Gallery</a>
                <a href="contact.html" class="nav-item nav-link">Contact</a>
            </div>
            <a href="register.html" class="btn btn-primary py-4 px-lg-5 d-none d-lg-block">Register<i class="fa fa-arrow-right ms-3"></i></a>
        </div>
    </nav>
    <!-- Navbar End -->`
            }
        }
        customElements.define('common-header', CommonHeader)

    
    class CommonFooter extends HTMLElement {
  
            connectedCallback(){
                this.innerHTML = `
                <!-- Footer Start -->
    <div class="container-fluid bg-dark text-light footer my-2 mb-0 py-2 wow fadeIn" data-wow-delay="0.1s">
        <div class="container">
            <div class="row py-3">
                <div class="col-lg-4 col-md-6">
                    <h4 class="text-white mb-4">Get In Touch</h4>
                    <h2 class="text-primary mb-4"><i class="fa fa-graduation-cap text-white me-2"></i>EduDev Ghana</h2>
                    <p class="mb-2"><i class="fa fa-map-marker-alt me-3"></i>Accra, Ghana</p>
                    <p class="mb-2"><i class="fa fa-phone me-3"></i>0241589479</p>
                    <p class="mb-2"><i class="fa fa-envelope me-3"></i>edudevgh@gmail.com</p>
                    <p class="mb-2"><i class="fa fa-clock me-3"></i>Mon - Fri: 8:00 AM - 5:00 PM</p>
                    <a href="https://wa.me/233241589479" target="_blank" class="btn btn-success btn-sm mt-2">
                        <i class="fab fa-whatsapp me-2"></i>Chat on WhatsApp
                    </a>
                </div>
                <div class="col-lg-4  col-md-6">
                    <h4 class="text-light mb-4">Quick Links</h4>
                    <a class="btn btn-link" href="services.html">Cambridge Professional Development</a>
                    <a class="btn btn-link" href="services.html">IB Professional Training</a>
                    <a class="btn btn-link" href="faq.html">FAQ</a>
                    <a class="btn btn-link" href="resources.html">Resources</a>
                    <a class="btn btn-link" href="assessments.html">Assessments</a>
                    <a class="btn btn-link" href="contact.html">Contact Us</a>
                </div>
                <div class="col-lg-4 col-md-6">
                <h4 class="text-light mb-4">Follow Us</h4>
                    <div class="d-flex pt-2">
                        <a class="btn btn-square btn-outline-light me-1" href="https://www.facebook.com/share/1EdVYG5xV5/" target="_blank" title="Facebook"><i class="fab fa-facebook-f"></i></a>
                        <a class="btn btn-square btn-outline-light me-1" href="https://x.com/EdudevGH?t=d9jMa7ub0nggIkfKpGVktA&s=09" target="_blank" title="X (Twitter)"><i class="fab fa-twitter"></i></a>
                        <a class="btn btn-square btn-outline-light me-1" href="https://www.linkedin.com/in/educationaldevelopmentcentre?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" title="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                        <a class="btn btn-square btn-outline-light me-1" href="https://youtube.com/@edudevgh?si=0xeDfQCD0fqivxA9" target="_blank" title="YouTube"><i class="fab fa-youtube"></i></a>
                        <a class="btn btn-square btn-outline-light me-0" href="https://www.instagram.com/educational_development_centre?igsh=MWQxZ2l4cm83ZjhrMw==" target="_blank" title="Instagram"><i class="fab fa-instagram"></i></a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Footer End -->


    <!-- Copyright Start -->
    <div class="container-fluid copyright text-light py-4 wow fadeIn" data-wow-delay="0.1s">
        <div class="container">
            <div class="row">
                <div class="col-md-6 text-center text-md-start mb-3 mb-md-0">
                    &copy; <a href="index.html">EduDev Ghana</a>, All Rights Reserved.
                </div>
            </div>
        </div>
    </div>
    <!-- Copyright End -->`
                }
            }
            customElements.define('common-footer', CommonFooter)

    // WhatsApp Floating Button Component
    class WhatsAppButton extends HTMLElement {
        connectedCallback(){
            this.innerHTML = `
            <a href="https://wa.me/233241589479?text=Hello%20EduDev%20Ghana!%20I%20would%20like%20to%20inquire%20about%20your%20professional%20development%20programs." 
               class="whatsapp-float" 
               target="_blank" 
               title="Chat with us on WhatsApp">
                <i class="fab fa-whatsapp"></i>
            </a>`
        }
    }
    customElements.define('whatsapp-button', WhatsAppButton)


    class EnquiryForm extends HTMLElement {
                constructor() {
                    super();
                    this.submitButtonClass = 'btn-primary';
                    if (this.hasAttribute('dark-submit-button')) {
                        this.submitButtonClass = 'btn-dark'
                    }
                }
  
                connectedCallback(){
                    this.innerHTML = `
                    <form method="post" action="send-mail.php">
                        <div class="row g-3">
                            <div class="col-12">
                                <div class="form-floating">
                                    <input type="text" class="form-control border-0 bg-light" name="name" placeholder="Name" required>
                                    <label for="gname">Your Name</label>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="form-floating">
                                    <input type="email" class="form-control border-0 bg-light" name="email" placeholder="Email" required>
                                    <label for="gmail">Your Email</label>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="form-floating">
                                    <input type="text" class="form-control border-0 bg-light" name="phone" placeholder="Phone Number" required>
                                    <label for="cname">Phone Number</label>
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="form-floating">
                                    <textarea class="form-control border-0 bg-light" placeholder="Leave a message here" style="height: 150px" name="message" required></textarea>
                                    <label for="message">Message</label>
                                </div>
                            </div>
                            <div class="col-12">
                                <button class="btn ${this.submitButtonClass} w-100 py-3" type="submit" name="submit">Submit</button>
                            </div>
                        </div>
                    </form>`
                    }
                }
                customElements.define('enquiry-form', EnquiryForm)

    // Gallery Modal Functionality
    document.addEventListener('DOMContentLoaded', function() {
        const galleryImages = document.querySelectorAll('.gallery-img');
        const modalImage = document.getElementById('modalImage');
        
        galleryImages.forEach(function(img) {
            img.addEventListener('click', function() {
                const imgSrc = this.getAttribute('data-img-src');
                const imgAlt = this.getAttribute('alt');
                
                modalImage.src = imgSrc;
                modalImage.alt = imgAlt;
            });
        });
        
        // Optimize modal performance
        const galleryModal = document.getElementById('galleryModal');
        if (galleryModal) {
            galleryModal.addEventListener('hidden.bs.modal', function() {
                // Clear image src when modal is closed to save memory
                modalImage.src = '';
            });
        }
        
        // Lazy loading enhancement for older browsers
        if ('IntersectionObserver' in window) {
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            const imageObserver = new IntersectionObserver(function(entries, observer) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            });
            
            lazyImages.forEach(function(img) {
                imageObserver.observe(img);
            });
        }
    });
    
})(jQuery);


document.addEventListener('DOMContentLoaded', () => {
    
    /* Mobile Navigation Toggle */
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

}); // Close DOMContentLoaded

let autoPlayInterval;

window.initCarousel = function() {
    /* Hero Carousel Logic */
    const slides = document.querySelectorAll('.carousel-item');
    if (!slides.length) return;
    
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    const autoPlayDelay = 7000; // 7 seconds per slide

    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }

    function goToSlide(index) {
        if (index < 0) currentSlide = slideCount - 1;
        else if (index >= slideCount) currentSlide = 0;
        else currentSlide = index;

        slides.forEach(slide => slide.classList.remove('active'));
        slides[currentSlide].classList.add('active');
    }

    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    function startAutoPlay() {
        if (autoPlayInterval) clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => { nextSlide(); startAutoPlay(); });
        prevBtn.addEventListener('click', () => { prevSlide(); startAutoPlay(); });
    }

    if (slideCount > 0) startAutoPlay();
};
var P={};

P['home']=`
<!-- Hero Carousel -->
<section class="hero-carousel" id="hero-slider">
    <div class="carousel-inner" id="carousel-inner">
        <!-- Slide 1 -->
        <div class="carousel-item active">
            <div class="carousel-bg" style="background-image: url('images/1773429925168_image.png');"></div>
            <div class="carousel-overlay" style="position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(30,63,46,0.5);"></div>
            <div class="container carousel-content" style="position:relative;z-index:10;height:100%;display:flex;flex-direction:column;justify-content:center;color:white;max-width:800px;">
                <span class="tag tag-light" style="color:var(--clr-cream);font-size:1rem;margin-bottom:1rem;">Since 1975</span>
                <h1 style="color:white;font-size:clamp(3rem, 6vw, 4.5rem);margin-bottom:1.5rem;text-shadow:0 2px 10px rgba(0,0,0,0.3);">Mental Wellness for Our Community</h1>
                <p style="font-size:1.25rem;color:var(--clr-cream);margin-bottom:2rem;text-shadow:0 2px 5px rgba(0,0,0,0.5);max-width:600px;">Accessible, affordable mental health services for individuals, couples, families, youth and children in Woolwich Township.</p>
                <div class="header-actions" style="flex-direction:row;width:auto;gap:1.5rem;">
                    <button onclick="go('contact')" class="btn btn-primary" style="font-size:1.1rem;padding:0.8rem 2rem;border:none;">Get Started</button>
                    <button onclick="go('services')" class="btn btn-outline" style="color:white;border-color:white;font-size:1.1rem;padding:0.8rem 2rem;">Our Services</button>
                </div>
            </div>
        </div>
        <!-- Slide 2 -->
        <div class="carousel-item">
            <div class="carousel-bg" style="background-image: url('images/hero-banner.png');"></div>
            <div class="carousel-overlay" style="position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(30,63,46,0.6);"></div>
            <div class="container carousel-content" style="position:relative;z-index:10;height:100%;display:flex;flex-direction:column;justify-content:center;color:white;max-width:800px;">
                <span class="tag tag-light" style="color:var(--clr-cream);font-size:1rem;margin-bottom:1rem;">Community Event</span>
                <h1 style="color:white;font-size:clamp(3rem, 6vw, 4.5rem);margin-bottom:1.5rem;text-shadow:0 2px 10px rgba(0,0,0,0.3);">50th Anniversary Gala</h1>
                <p style="font-size:1.25rem;color:var(--clr-cream);margin-bottom:2rem;text-shadow:0 2px 5px rgba(0,0,0,0.5);max-width:600px;">Join us on March 27, 2026, to celebrate half a century of building healthy lives.</p>
                <div class="header-actions" style="flex-direction:row;width:auto;gap:1.5rem;">
                    <button onclick="go('gala')" class="btn btn-primary" style="font-size:1.1rem;padding:0.8rem 2rem;border:none;">Event Details</button>
                </div>
            </div>
        </div>
        <!-- Slide 3 -->
        <div class="carousel-item">
            <div class="carousel-bg" style="background-image: url('images/1773429875424_image.png');background-position:top;"></div>
            <div class="carousel-overlay" style="position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(30,63,46,0.5);"></div>
            <div class="container carousel-content" style="position:relative;z-index:10;height:100%;display:flex;flex-direction:column;justify-content:center;color:white;max-width:800px;">
                <span class="tag tag-light" style="color:var(--clr-cream);font-size:1rem;margin-bottom:1rem;">Support Us</span>
                <h1 style="color:white;font-size:clamp(3rem, 6vw, 4.5rem);margin-bottom:1.5rem;text-shadow:0 2px 10px rgba(0,0,0,0.3);">Make a Difference</h1>
                <p style="font-size:1.25rem;color:var(--clr-cream);margin-bottom:2rem;text-shadow:0 2px 5px rgba(0,0,0,0.5);max-width:600px;">Your donation helps subsidize counselling for community members who could not otherwise afford it.</p>
                <div class="header-actions" style="flex-direction:row;width:auto;gap:1.5rem;">
                    <button onclick="go('donate')" class="btn btn-primary" style="font-size:1.1rem;padding:0.8rem 2rem;border:none;">Donate Now</button>
                </div>
            </div>
        </div>
    </div>
    <div class="carousel-controls" style="position:absolute;bottom:2rem;right:2rem;display:flex;gap:1rem;z-index:20;">
        <button id="prev-slide" style="background:rgba(255,255,255,0.2);border:none;color:white;width:50px;height:50px;border-radius:50%;cursor:pointer;font-size:1.2rem;backdrop-filter:blur(5px);transition:background 0.3s;"><i class="fas fa-chevron-left"></i></button>
        <button id="next-slide" style="background:rgba(255,255,255,0.2);border:none;color:white;width:50px;height:50px;border-radius:50%;cursor:pointer;font-size:1.2rem;backdrop-filter:blur(5px);transition:background 0.3s;"><i class="fas fa-chevron-right"></i></button>
    </div>
</section>

<section class="section-padding">
    <div class="container">
        <div class="text-center" style="margin-bottom:4rem;">
            <span class="tag">Our Services</span>
            <h2>Areas of Support</h2>
        </div>
        <div class="grid-3">
            <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;cursor:pointer;" onclick="go('children')">
                <img src="images/1773429875424_image.png" alt="Children and Youth" style="width:100%;height:220px;object-fit:cover;">
                <div style="padding:2.5rem;display:flex;flex-direction:column;flex-grow:1;">
                    <h3 class="font-serif text-forest" style="margin-bottom:1rem;font-size:1.4rem;">Children & Youth</h3>
                    <p style="font-size:1rem;margin-bottom:1.5rem;">Supporting young people aged 4–18 through individual therapy, groups, and play-based approaches.</p>
                    <span style="margin-top:auto;color:var(--clr-sage);font-weight:600;">Learn more →</span>
                </div>
            </div>
            <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;cursor:pointer;" onclick="go('services')">
                <img src="images/1773429906203_image.png" alt="Adults and Seniors" style="width:100%;height:220px;object-fit:cover;object-position:top;">
                <div style="padding:2.5rem;display:flex;flex-direction:column;flex-grow:1;">
                    <h3 class="font-serif text-forest" style="margin-bottom:1rem;font-size:1.4rem;">Adults & Seniors</h3>
                    <p style="font-size:1rem;margin-bottom:1.5rem;">Individual, couple, and family counselling for life's challenges at every stage.</p>
                    <span style="margin-top:auto;color:var(--clr-sage);font-weight:600;">Learn more →</span>
                </div>
            </div>
            <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;cursor:pointer;" onclick="go('services')">
                <img src="images/1773429925168_image.png" alt="Couples and Families" style="width:100%;height:220px;object-fit:cover;">
                <div style="padding:2.5rem;display:flex;flex-direction:column;flex-grow:1;">
                    <h3 class="font-serif text-forest" style="margin-bottom:1rem;font-size:1.4rem;">Couples & Families</h3>
                    <p style="font-size:1rem;margin-bottom:1.5rem;">Relationship counselling and family therapy to build stronger connections and communication.</p>
                    <span style="margin-top:auto;color:var(--clr-sage);font-weight:600;">Learn more →</span>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="section-padding bg-cream">
    <div class="container grid-2" style="align-items:center;gap:6rem;">
        <div>
            <span class="tag">Why Choose Us</span>
            <h2 style="margin-bottom:1.5rem;">Accessible Care for Everyone</h2>
            <p style="font-size:1.1rem;margin-bottom:2.5rem;">We believe everyone deserves access to quality mental health support. Our sliding scale fees ensure no one is turned away due to financial barriers.</p>
            <button class="btn btn-primary" onclick="go('fees')" style="padding:0.8rem 2.5rem;font-size:1.1rem;border:none;">View Our Fees</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:1.5rem;">
            <div class="card-clean" style="padding:1.5rem 2rem;display:flex;align-items:center;gap:1.5rem;cursor:pointer;" onclick="go('services')">
                <div style="font-family:var(--font-serif);font-size:2.5rem;color:var(--clr-sage);font-weight:700;line-height:1;min-width:40px;text-align:center;">1</div>
                <div><h4 class="font-serif text-forest" style="margin-bottom:0.2rem;font-size:1.2rem;">Individual Counselling</h4><p style="margin:0;font-size:0.95rem;">One-on-one sessions with a trained therapist.</p></div>
            </div>
            <div class="card-clean" style="padding:1.5rem 2rem;display:flex;align-items:center;gap:1.5rem;cursor:pointer;" onclick="go('services')">
                <div style="font-family:var(--font-serif);font-size:2.5rem;color:var(--clr-sage);font-weight:700;line-height:1;min-width:40px;text-align:center;">2</div>
                <div><h4 class="font-serif text-forest" style="margin-bottom:0.2rem;font-size:1.2rem;">Couples & Family</h4><p style="margin:0;font-size:0.95rem;">Build stronger relationships and communication.</p></div>
            </div>
            <div class="card-clean" style="padding:1.5rem 2rem;display:flex;align-items:center;gap:1.5rem;cursor:pointer;" onclick="go('children')">
                <div style="font-family:var(--font-serif);font-size:2.5rem;color:var(--clr-sage);font-weight:700;line-height:1;min-width:40px;text-align:center;">3</div>
                <div><h4 class="font-serif text-forest" style="margin-bottom:0.2rem;font-size:1.2rem;">Children & Youth</h4><p style="margin:0;font-size:0.95rem;">Specialized support and play therapy.</p></div>
            </div>
        </div>
    </div>
</section>

<section class="section-padding">
    <div class="container">
        <div class="text-center" style="margin-bottom:4rem;">
            <span class="tag">Upcoming Events</span>
            <h2>Workshops & Groups</h2>
        </div>
        <div class="grid-3">
            <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;">
                <img src="images/1773432766109_image.png" alt="Emotion Explorers" style="width:100%;height:200px;object-fit:cover;">
                <div style="padding:2rem;display:flex;flex-direction:column;flex-grow:1;">
                    <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Children</span>
                    <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;font-size:1.3rem;">Emotion Explorers</h3>
                    <div style="font-size:0.95rem;color:var(--clr-text-body);margin-bottom:0.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Mar 25 – Apr 22, 2026</div>
                    <div style="font-size:0.95rem;color:var(--clr-text-body);margin-bottom:2rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-clock text-sage"></i> Wed 4:30–5:30pm</div>
                    <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                        <span style="font-weight:bold;color:var(--clr-forest);font-size:1.1rem;">$150</span>
                        <a class="btn btn-primary" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="padding:0.5rem 1.2rem;border:none;">Register</a>
                    </div>
                </div>
            </div>
            
            <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;">
                <img src="images/1773433623982_image.png" alt="Intergenerational Jamboree" style="width:100%;height:200px;object-fit:cover;">
                <div style="padding:2rem;display:flex;flex-direction:column;flex-grow:1;">
                    <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Families</span>
                    <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;font-size:1.3rem;">Intergenerational Jamboree</h3>
                    <div style="font-size:0.95rem;color:var(--clr-text-body);margin-bottom:2rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Apr 10 – May 8, 2026</div>
                    <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                        <span style="font-weight:bold;color:var(--clr-forest);font-size:1.1rem;">$150/pair</span>
                        <a class="btn btn-primary" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="padding:0.5rem 1.2rem;border:none;">Register</a>
                    </div>
                </div>
            </div>
            
            <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;opacity:0.8;">
                <img src="images/1773432802305_image.png" alt="50th Anniversary Gala" style="width:100%;height:200px;object-fit:cover;filter:grayscale(30%);">
                <div style="padding:2rem;display:flex;flex-direction:column;flex-grow:1;">
                    <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Gala</span>
                    <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;font-size:1.3rem;">50th Anniversary Gala</h3>
                    <div style="font-size:0.95rem;color:var(--clr-text-body);margin-bottom:0.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Friday, March 27, 2026</div>
                    <div style="font-size:0.95rem;color:var(--clr-text-body);margin-bottom:2rem;display:flex;align-items:center;gap:0.5rem;"><i class="fas fa-map-marker-alt text-sage"></i> Lion's Hall, Elmira</div>
                    <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                        <span style="font-weight:bold;color:var(--clr-forest);font-size:1.1rem;">5:30pm</span>
                        <span class="btn btn-secondary" style="padding:0.5rem 1.2rem;border:none;cursor:not-allowed;">Sold Out</span>
                    </div>
                </div>
            </div>
        </div>
        <div class="text-center" style="margin-top:3rem;">
            <button class="btn btn-secondary" onclick="go('events')" style="padding:0.8rem 2.5rem;font-size:1.1rem;border:none;">View All Events →</button>
        </div>
    </div>
</section>

<section class="section-padding bg-sage text-white">
    <div class="container grid-2" style="align-items:center;gap:6rem;">
        <div>
            <h2 class="text-white" style="margin-bottom:1.5rem;">Make a Difference</h2>
            <p style="color:var(--clr-cream);font-size:1.1rem;margin-bottom:2.5rem;line-height:1.6;">Your donation helps subsidize counselling for community members who could not otherwise afford it. 41% of our sessions are subsidized in part or fully by general donations.</p>
            <div style="display:flex;flex-direction:column;gap:1.2rem;margin-bottom:3rem;">
                <div style="font-size:1.1rem;display:flex;align-items:center;gap:1rem;"><i class="fas fa-laptop" style="width:30px;font-size:1.4rem;"></i> <span><strong style="color:var(--clr-white);">Online:</strong> <a href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="color:var(--clr-forest);font-weight:600;text-decoration:none;">woolwichcounselling.org/donate</a></span></div>
                <div style="font-size:1.1rem;display:flex;align-items:center;gap:1rem;"><i class="fas fa-envelope-open-text" style="width:30px;font-size:1.4rem;"></i> <span><strong style="color:var(--clr-white);">E-Transfer:</strong> <a href="mailto:finance@woolwichcounselling.org" style="color:var(--clr-white);text-decoration:none;">finance@woolwichcounselling.org</a></span></div>
            </div>
        </div>
        <div class="text-center card-clean" style="padding:4rem 2rem;background:var(--clr-forest);">
            <i class="fas fa-heart text-sage" style="font-size:3rem;margin-bottom:1.5rem;"></i>
            <h3 class="text-white font-serif" style="margin-bottom:2rem;">Support Our Work</h3>
            <a class="btn btn-primary" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="padding:1rem 2.5rem;font-size:1.1rem;width:100%;border:none;">Donate Now</a>
        </div>
    </div>
</section>
`;
P['about']=`
<div class="page-hero">
    <div class="container">
        <h1>About Woolwich Counselling Centre</h1>
        <p>For 50 years, we've been a trusted source of mental health support for the Woolwich community.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2">
        <div class="flex-col">
            <span class="tag">Our Story</span>
            <h2>50 Years of Building Healthy Lives</h2>
            <p>Woolwich Counselling Centre is a non-profit charitable organization that has been serving the mental health needs of our community since 1975. We provide affordable, accessible counselling services to individuals, couples, families, children and youth.</p>
            <p>We are committed to a sliding scale fee structure, ensuring that no one is turned away due to financial circumstances. Our team of highly qualified therapists offers a warm, welcoming environment where every person is valued.</p>
            <p>Located in Elmira, Ontario, with satellite offices in St. Jacobs and Breslau, we serve the Woolwich Township and surrounding Waterloo Region communities.</p>
            <div class="mt-sm"><button class="btn btn-primary" onclick="go('contact')">Book a Consultation</button></div>
        </div>
        <div class="flex-col gap-1">
            <img src="images/1773431179565_image.png" alt="Woolwich Counselling Centre building" class="img-fluid" onerror="this.style.display='none'">
            <div class="grid-2" style="gap:1rem;">
                <div class="card-soft text-center" style="padding:1.5rem;">
                    <div class="font-serif text-sage" style="font-size:2.5rem;font-weight:700;line-height:1;">50+</div>
                    <div style="font-size:0.85rem;font-weight:600;margin-top:0.5rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--clr-forest);">Years of Service</div>
                </div>
                <div class="card-soft text-center" style="padding:1.5rem;">
                    <div class="font-serif text-sage" style="font-size:2.5rem;font-weight:700;line-height:1;">3</div>
                    <div style="font-size:0.85rem;font-weight:600;margin-top:0.5rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--clr-forest);">Locations</div>
                </div>
            </div>
        </div>
    </div>
</section>
<section class="section-padding bg-cream">
    <div class="container">
        <div class="text-center" style="margin-bottom:3rem;">
            <span class="tag">Our Locations</span>
            <h2>Where to Find Us</h2>
        </div>
        <div class="grid-3">
            <div class="card-clean">
                <div style="font-size:2rem;margin-bottom:1rem;"><i class="fas fa-map-marker-alt text-sage"></i></div>
                <h3>Elmira (Main)</h3>
                <p>65 Memorial Ave, Elmira, ON N3B 2R9<br>519-669-8651</p>
            </div>
            <div class="card-clean">
                <div style="font-size:2rem;margin-bottom:1rem;"><i class="fas fa-map-marker-alt text-sage"></i></div>
                <h3>Breslau</h3>
                <p>10 Dolman St, Breslau, ON N0B 1M0<br><span style="font-size:0.85rem;">(Inside Achieve Balance)</span></p>
            </div>
            <div class="card-clean">
                <div style="font-size:2rem;margin-bottom:1rem;"><i class="fas fa-map-marker-alt text-sage"></i></div>
                <h3>St. Jacobs</h3>
                <p>1440 King St N, Unit 5, St. Jacobs, ON N0B 2N0<br><span style="font-size:0.85rem;">(Inside Hallow Wellness)</span></p>
            </div>
        </div>
    </div>
</section>
`;

P['staff']=`
<div class="page-hero">
    <div class="container">
        <h1>Our Staff</h1>
        <p>Meet our dedicated team of mental health professionals serving the Woolwich community.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container">
        <div class="text-center" style="margin-bottom:3rem;">
            <span class="tag">Administration</span>
            <h2>Leadership & Admin Team</h2>
        </div>
        <div class="grid-4" style="margin-bottom:4rem;">
            <div class="staff-card"><img src="images/1773430044144_image.png" alt="Amanda Wood-Atkinson" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>A. Wood-Atkinson</h3><p>Executive Director</p></div>
            <div class="staff-card"><img src="images/1773430050709_image.png" alt="Beth Mason" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Beth Mason</h3><p>Program Director</p></div>
            <div class="staff-card"><img src="images/1773430056626_image.png" alt="Amy Roth" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Amy Roth</h3><p>Administration</p></div>
            <div class="staff-card"><img src="images/1773430062463_image.png" alt="Vanessa Belanger" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Vanessa Belanger</h3><p>Administration</p></div>
            <div class="staff-card"><img src="images/1773430070076_image.png" alt="Christine Birch" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Christine Birch</h3><p>Administration</p></div>
            <div class="staff-card"><img src="images/1773430092511_image.png" alt="Shweta S." onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Shweta S.</h3><p>Administration</p></div>
        </div>

        <div class="text-center" style="margin-bottom:3rem;margin-top:5rem;">
            <span class="tag">Clinical Team</span>
            <h2>Therapists & Counsellors</h2>
        </div>
        <div class="grid-4">
            <div class="staff-card"><img src="images/1773430106629_image.png" alt="Janessa Bauman" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Janessa Bauman</h3><p>Therapist</p></div>
            <div class="staff-card"><img src="images/1773430119132_image.png" alt="Nadine Bengert" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Nadine Bengert</h3><p>Therapist</p></div>
            <div class="staff-card"><img src="images/1773430126275_image.png" alt="Kim Blackmore" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Kim Blackmore</h3><p>Therapist</p></div>
            <div class="staff-card"><img src="images/1773430140912_image.png" alt="Samantha Hicks" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Samantha Hicks</h3><p>Therapist</p></div>
            <div class="staff-card"><img src="images/1773430153426_image.png" alt="Melissa Jessop" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Melissa Jessop</h3><p>Music Therapist</p></div>
            <div class="staff-card"><img src="images/1773430160294_image.png" alt="Katie Lawson" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Katie Lawson</h3><p>Therapist</p></div>
            <div class="staff-card"><img src="images/1773430171301_image.png" alt="Sue Martell" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Sue Martell</h3><p>Therapist</p></div>
            <div class="staff-card"><img src="images/1773430179425_image.png" alt="Di-Anne Martin" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Di-Anne Martin</h3><p>Therapist</p></div>
            <div class="staff-card"><img src="images/1773430287409_image.png" alt="Scott McAllister" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Scott McAllister</h3><p>Therapist</p></div>
            <div class="staff-card"><img src="images/1773430297327_image.png" alt="Maddison Mehring" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Maddison Mehring</h3><p>Therapist</p></div>
            <div class="staff-card"><img src="images/1773430305427_image.png" alt="Kate Suffling" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Kate Suffling</h3><p>OT / ADHD Specialist</p></div>
            <div class="staff-card"><img src="images/1773430314442_image.png" alt="Jessie Quinn" onerror="this.outerHTML='<div class=\\'staff-photo-placeholder\\' style=\\'width:140px;height:140px;border-radius:50%;background:var(--clr-light-blue);margin:0 auto 1.5rem;\\'></div>'"><h3>Jessie Quinn</h3><p>ADHD / Neurodiversity</p></div>
        </div>
    </div>
</section>
`;

P['vision']=`
<div class="page-hero">
    <div class="container">
        <h1>Vision &amp; Mission</h1>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2">
        <div class="card-sage">
            <span class="tag tag-light" style="color:var(--clr-light-blue);">Our Vision</span>
            <h2 class="font-serif text-white" style="font-size:2rem;margin-bottom:1rem;">Healthy people. Healthy communities.</h2>
            <p>We envision a community where everyone has access to the mental health support they need to live healthy, fulfilling lives.</p>
        </div>
        <div class="card-soft">
            <span class="tag">Our Mission</span>
            <h2 class="font-serif text-forest" style="font-size:2rem;margin-bottom:1rem;">Building Healthy Lives</h2>
            <p style="color:var(--clr-text-main);">Woolwich Counselling Centre provides accessible, professional counselling and mental health services that strengthen individuals, families and our community.</p>
        </div>
    </div>
</section>
<section class="section-padding bg-cream">
    <div class="container">
        <div class="text-center" style="margin-bottom:3rem;">
            <span class="tag">Our Values</span>
            <h2>What We Stand For</h2>
        </div>
        <div class="grid-3">
            <div class="card-clean">
                <div style="font-size:2rem;margin-bottom:1rem;"><i class="fas fa-heart text-sage"></i></div>
                <h3>Accessibility</h3>
                <p>Quality mental health care should be available to everyone, regardless of financial circumstance.</p>
            </div>
            <div class="card-clean">
                <div style="font-size:2rem;margin-bottom:1rem;"><i class="fas fa-hands-helping text-sage"></i></div>
                <h3>Community</h3>
                <p>We are deeply rooted in and committed to the Woolwich community we serve.</p>
            </div>
            <div class="card-clean">
                <div style="font-size:2rem;margin-bottom:1rem;"><i class="fas fa-seedling text-sage"></i></div>
                <h3>Growth</h3>
                <p>We believe in the capacity of every person to heal, grow, and thrive.</p>
            </div>
            <div class="card-clean">
                <div style="font-size:2rem;margin-bottom:1rem;"><i class="fas fa-star text-sage"></i></div>
                <h3>Excellence</h3>
                <p>We are committed to providing high-quality, evidence-based therapeutic services.</p>
            </div>
            <div class="card-clean">
                <div style="font-size:2rem;margin-bottom:1rem;"><i class="fas fa-lock text-sage"></i></div>
                <h3>Confidentiality</h3>
                <p>We uphold the highest standards of privacy and confidentiality for all clients.</p>
            </div>
            <div class="card-clean">
                <div style="font-size:2rem;margin-bottom:1rem;"><i class="fas fa-rainbow text-sage"></i></div>
                <h3>Inclusivity</h3>
                <p>We welcome and affirm all people, regardless of background, identity, or circumstance.</p>
            </div>
        </div>
    </div>
</section>
`;
P['board']=`
<div class="page-hero">
    <div class="container">
        <h1>Our Board of Directors</h1>
        <p>Our volunteer Board of Directors provides strategic oversight and governance.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2" style="margin-bottom:4rem;">
        <div class="flex-col">
            <span class="tag">Leadership</span>
            <h2>Dedicated Volunteers</h2>
            <p>Our Board of Directors is composed of committed community volunteers who generously donate their time and expertise to ensure Woolwich Counselling Centre continues to serve our community effectively and with integrity.</p>
            <p class="mt-sm" style="margin-top:1.5rem;">To contact the Board Chair: <a href="mailto:boardchair@woolwichcounselling.org" style="color:var(--clr-sage);font-weight:600">boardchair@woolwichcounselling.org</a></p>
        </div>
        <div>
            <img src="images/1773431179565_image.png" alt="Woolwich Counselling Centre" class="img-fluid img-tall" onerror="this.style.display='none'">
        </div>
    </div>
    <div class="container">
        <div class="grid-4">
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Tammy Mayer</h3><p class="tag" style="margin:0;">Chair</p></div>
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Jonathan Brubacher</h3><p class="tag" style="margin:0;">Vice-Chair</p></div>
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Vern Lunz</h3><p class="tag" style="margin:0;">Treasurer</p></div>
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Sydney Austin</h3><p class="tag" style="margin:0;">Secretary</p></div>
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Taposhi Batabyal</h3><p class="tag" style="margin:0;">Director</p></div>
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Sheila Forler Bauman</h3><p class="tag" style="margin:0;">Director</p></div>
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Rob Horne</h3><p class="tag" style="margin:0;">Director</p></div>
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Diane Martin</h3><p class="tag" style="margin:0;">Director</p></div>
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Quentin Martin</h3><p class="tag" style="margin:0;">Director</p></div>
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Brian Shantz</h3><p class="tag" style="margin:0;">Director</p></div>
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Sheri Stover</h3><p class="tag" style="margin:0;">Director</p></div>
            <div class="card-clean text-center"><h3 style="font-size:1.1rem;margin-bottom:0.2rem;">Matt VanderMeer</h3><p class="tag" style="margin:0;">Director</p></div>
        </div>
    </div>
</section>
`;

P['careers']=`
<div class="page-hero">
    <div class="container">
        <h1>Careers</h1>
        <p>Make a meaningful difference in your community by joining the Woolwich Counselling Centre team.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2">
        <div class="flex-col">
            <span class="tag">Why Work With Us</span>
            <h2>Perks & Benefits</h2>
            <p style="margin-bottom:1.5rem;">We offer a supportive work environment and a competitive total compensation package for our team members.</p>
            <img src="images/1773431228195_image.png" alt="Careers benefits" class="img-fluid" style="margin-bottom:2rem;" onerror="this.style.display='none'">
            <div class="grid-2" style="gap:1rem;">
                <div class="card-clean text-center" style="padding:1.5rem;"><div style="font-size:2rem;margin-bottom:0.5rem;"><i class="fas fa-coins text-sage"></i></div><h4 style="font-size:1rem;">Competitive Salary</h4></div>
                <div class="card-clean text-center" style="padding:1.5rem;"><div style="font-size:2rem;margin-bottom:0.5rem;"><i class="fas fa-book text-sage"></i></div><h4 style="font-size:1rem;">Pro Development</h4></div>
                <div class="card-clean text-center" style="padding:1.5rem;"><div style="font-size:2rem;margin-bottom:0.5rem;"><i class="fas fa-university text-sage"></i></div><h4 style="font-size:1rem;">RRSP Contribution</h4></div>
                <div class="card-clean text-center" style="padding:1.5rem;"><div style="font-size:2rem;margin-bottom:0.5rem;"><i class="fas fa-hospital text-sage"></i></div><h4 style="font-size:1rem;">Health Account</h4></div>
                <div class="card-clean text-center" style="padding:1.5rem;"><div style="font-size:2rem;margin-bottom:0.5rem;"><i class="fas fa-clock text-sage"></i></div><h4 style="font-size:1rem;">Paid Time Off</h4></div>
                <div class="card-clean text-center" style="padding:1.5rem;"><div style="font-size:2rem;margin-bottom:0.5rem;"><i class="fas fa-glass-cheers text-sage"></i></div><h4 style="font-size:1rem;">Staff Events</h4></div>
            </div>
        </div>
        <div class="flex-col">
            <span class="tag">Current Openings</span>
            <h2>Join Our Team</h2>
            <div class="card-soft text-center h-100 flex-col items-center justify-center">
                <div style="font-size:3.5rem;margin-bottom:1rem;"><i class="fas fa-seedling text-sage"></i></div>
                <h3 class="font-serif">No Current Openings</h3>
                <p>We don't have any posted positions right now, but we're always interested in connecting with talented therapists and mental health professionals.</p>
                <div style="margin:2rem 0;">
                    <p style="font-weight:600;">Send your resume and cover letter to:</p>
                    <a href="mailto:info@woolwichcounselling.org" style="color:var(--clr-sage);font-weight:600;font-size:1.1rem;">info@woolwichcounselling.org</a>
                </div>
                <p style="font-size:0.85rem;color:var(--clr-text-light);">We are an equal opportunity employer and welcome applications from all qualified candidates.</p>
            </div>
        </div>
    </div>
</section>
`;

P['edi']=`
<div class="page-hero">
    <div class="container">
        <h1>Equity, Diversity & Inclusion</h1>
        <p>Our commitment to creating a welcoming space for all.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container" style="max-width:800px;margin:0 auto;">
        <span class="tag">EDI Statement</span>
        <h2 style="margin-bottom:2rem;">We Welcome Everyone</h2>
        <p class="font-sans" style="font-size:1.1rem;line-height:1.8;margin-bottom:1.5rem;">Woolwich Counselling Centre is committed to equity, diversity, and inclusion in all aspects of our work. We believe that everyone deserves access to quality mental health care, and we strive to create a welcoming, affirming environment for all people.</p>
        <p class="font-sans" style="font-size:1.1rem;line-height:1.8;margin-bottom:1.5rem;">We acknowledge and respect the diversity of our community, including but not limited to race, ethnicity, national origin, religion, gender identity, sexual orientation, age, ability, and socioeconomic status.</p>
        <p class="font-sans" style="font-size:1.1rem;line-height:1.8;margin-bottom:3rem;">We are dedicated to continuously learning and improving our practices to better serve all members of our community equitably.</p>
        
        <div class="grid-3">
            <div class="card-clean text-center">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-balance-scale text-sage"></i></div>
                <h3>Equity</h3>
                <p>Fair treatment and access for all.</p>
            </div>
            <div class="card-clean text-center">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-globe text-sage"></i></div>
                <h3>Diversity</h3>
                <p>Celebrating our differences.</p>
            </div>
            <div class="card-clean text-center">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-people-arrows text-sage"></i></div>
                <h3>Inclusion</h3>
                <p>Everyone belongs here.</p>
            </div>
        </div>
    </div>
</section>
`;

P['land']=`
<div class="page-hero">
    <div class="container">
        <h1>Land Acknowledgement</h1>
    </div>
</div>
<section class="section-padding">
    <div class="container" style="max-width:800px;margin:0 auto;">
        <div class="card-soft" style="border-left:6px solid var(--clr-sage);margin-bottom:3rem;">
            <p class="font-serif" style="font-size:1.25rem;line-height:1.8;color:var(--clr-text-dark);font-style:italic;">"Woolwich Counselling Centre is situated on the Haldimand Tract, the land promised to the Haudenosaunee of the Six Nations of the Grand River. We acknowledge that this land is the traditional territory of the Neutral, Anishinaabe, and Haudenosaunee peoples. We commit to ongoing learning and action in the spirit of Truth and Reconciliation."</p>
        </div>
        <p style="font-size:1.1rem;line-height:1.8;">We are grateful to be able to do our work on this land and are committed to building relationships with Indigenous communities and supporting the journey of reconciliation.</p>
    </div>
</section>
`;

P['history']=`
<div class="page-hero">
    <div class="container">
        <h1>Our History</h1>
        <p>From humble beginnings to 50 years of community service.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2">
        <div class="flex-col">
            <span class="tag">Our Story</span>
            <h2 style="margin-bottom:1.5rem;">50 Years of Serving Woolwich</h2>
            <p style="margin-bottom:1rem;">Woolwich Counselling Centre was founded in 1975 with a simple but powerful mission: to provide accessible mental health support to the residents of Woolwich Township. What began as a small counselling service has grown into a full-service mental health agency serving thousands of individuals, couples, and families each year.</p>
            <p style="margin-bottom:1rem;">Over five decades, we have expanded our programs to include children and youth services, music therapy, ADHD support, group workshops, and employee assistance programs — always guided by our commitment to serving those who might not otherwise have access to mental health care.</p>
            <p style="margin-bottom:2rem;">In 2025, we celebrated our 50th anniversary — a milestone that reflects the dedication of our staff, volunteers, board members, donors, and most importantly, the trust placed in us by the thousands of community members we have had the privilege of serving.</p>
            <div>
                <a href="https://woolwichcounselling.org/wp-content/uploads/2022/06/Annual-report-2021_Final.pdf" target="_blank" class="btn btn-secondary">Read Our Annual Reports</a>
            </div>
        </div>
        <div class="flex-col gap-1">
            <img src="images/1773431179565_image.png" alt="Woolwich Counselling Centre" class="img-fluid" style="margin-bottom:1rem;" onerror="this.style.display='none'">
            <div class="grid-3" style="gap:1rem;">
                <div class="card-soft text-center" style="padding:1.5rem;">
                    <div class="font-serif text-sage" style="font-size:2rem;font-weight:700;">1975</div>
                    <div style="font-weight:600;font-size:0.8rem;text-transform:uppercase;">Founded</div>
                </div>
                <div class="card-soft text-center" style="padding:1.5rem;">
                    <div class="font-serif text-sage" style="font-size:2rem;font-weight:700;">50+</div>
                    <div style="font-weight:600;font-size:0.8rem;text-transform:uppercase;">Years</div>
                </div>
                <div class="card-soft text-center" style="padding:1.5rem;">
                    <div class="font-serif text-sage" style="font-size:2rem;font-weight:700;">3</div>
                    <div style="font-weight:600;font-size:0.8rem;text-transform:uppercase;">Locations</div>
                </div>
            </div>
        </div>
    </div>
</section>
`;

P['annual']=`
<div class="page-hero">
    <div class="container">
        <h1>Annual Reports</h1>
        <p>Woolwich Counselling Centre is a registered charity (No. 11930 2099 RR0001). We value transparency and accountability.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container">
        <div class="card-soft" style="max-width:800px;margin:0 auto 4rem;text-align:center;">
            <p>These documents provide an overview of our annual operating funds. Reports are also submitted to the Canada Revenue Agency and are <a href="https://apps.cra-arc.gc.ca/ebci/hacc/srch/pub/dsplyRprtngPrd?q.srchNmFltr=woolwich+counselling&q.stts=0007&selectedCharityBn=119302099RR0001&dsrdPg=1" target="_blank" style="color:var(--clr-sage);font-weight:600;text-decoration:underline;">accessible to the public</a>. Full reports are available upon request — email <a href="mailto:info@woolwichcounselling.org" style="color:var(--clr-sage);font-weight:600;text-decoration:underline;">info@woolwichcounselling.org</a>.</p>
        </div>
        <div class="grid-4">
            <a class="card-clean text-center" href="https://woolwichcounselling.org/wp-content/uploads/2022/06/Annual-report-2021_Final.pdf" target="_blank" style="text-decoration:none;color:inherit;display:block;">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-file-alt text-sage"></i></div>
                <h3 class="font-serif text-forest" style="font-size:2rem;margin-bottom:0.5rem;">2021</h3>
                <p class="tag" style="margin:0;">Annual Report</p>
            </a>
            <a class="card-clean text-center" href="https://woolwichcounselling.org/wp-content/uploads/2023/06/AGM-annual-report_Final_2022.pdf" target="_blank" style="text-decoration:none;color:inherit;display:block;">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-file-alt text-sage"></i></div>
                <h3 class="font-serif text-forest" style="font-size:2rem;margin-bottom:0.5rem;">2022</h3>
                <p class="tag" style="margin:0;">Annual Report</p>
            </a>
            <a class="card-clean text-center" href="https://woolwichcounselling.org/wp-content/uploads/2024/05/Annual-Report-2023_FINAL.pdf" target="_blank" style="text-decoration:none;color:inherit;display:block;">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-file-alt text-sage"></i></div>
                <h3 class="font-serif text-forest" style="font-size:2rem;margin-bottom:0.5rem;">2023</h3>
                <p class="tag" style="margin:0;">Annual Report</p>
            </a>
            <a class="card-clean text-center" href="https://woolwichcounselling.org/wp-content/uploads/2025/05/Annual-Report-2024.pdf" target="_blank" style="text-decoration:none;color:inherit;display:block;">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-file-alt text-sage"></i></div>
                <h3 class="font-serif text-forest" style="font-size:2rem;margin-bottom:0.5rem;">2024</h3>
                <p class="tag" style="margin:0;">Annual Report</p>
            </a>
        </div>
    </div>
</section>
`;

P['donors']=`
<div class="page-hero">
    <div class="container">
        <h1>Donors, Funders & Partners</h1>
        <p>We are deeply grateful to the generous individuals and organizations who make our work possible.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container">
        <div class="text-center" style="margin-bottom:3rem;">
            <span class="tag">Community Partners</span>
            <h2>Thank You to Our Partners</h2>
        </div>
        <div class="grid-2" style="max-width:900px;margin:0 auto 4rem;align-items:center;">
            <img src="images/1773431261698_image.png" alt="Community Partners" class="img-fluid" onerror="this.style.display='none'">
            <img src="images/1773431270608_image.png" alt="Community Partners 2" class="img-fluid" onerror="this.style.display='none'">
        </div>
        <div class="card-sage text-center" style="max-width:800px;margin:0 auto;">
            <div style="font-size:3rem;margin-bottom:1rem;"><i class="fas fa-heart text-sage"></i></div>
            <p style="font-size:1.15rem;line-height:1.7;margin-bottom:2rem;">We also gratefully acknowledge the generous support of our individual donors whose contributions make a real difference in the lives of community members.</p>
            <a class="btn btn-white" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="color:var(--clr-forest);">Donate Today →</a>
        </div>
    </div>
</section>
`;

P['services']=`
<div class="page-hero">
    <div class="container">
        <h1>Services & Programs</h1>
        <p>We provide a wide range of professional counselling and mental health services for all ages.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container">
        <div class="grid-2" style="margin-bottom:4rem;">
            <img src="images/1773431390762_image.png" alt="Our welcoming reception area" class="img-fluid" onerror="this.style.display='none'">
            <img src="images/1773431397912_image.png" alt="Serving the Woolwich community" class="img-fluid" onerror="this.style.display='none'">
        </div>
        <div class="grid-3" style="margin-bottom:4rem;">
            <div class="card-clean" onclick="go('children')" style="cursor:pointer;">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-child text-sage"></i></div>
                <h3 class="font-serif text-forest" style="margin-bottom:0.8rem;">Children & Youth</h3>
                <p style="margin-bottom:1.5rem;">Individual therapy, group programs, and play-based approaches for ages 4–18.</p>
                <span class="tag" style="margin:0;">Learn more →</span>
            </div>
            <div class="card-clean" onclick="go('contact')" style="cursor:pointer;">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-user text-sage"></i></div>
                <h3 class="font-serif text-forest" style="margin-bottom:0.8rem;">Individual Counselling</h3>
                <p style="margin-bottom:1.5rem;">One-on-one sessions to address anxiety, depression, grief, trauma, and more.</p>
                <span class="tag" style="margin:0;">Book session →</span>
            </div>
            <div class="card-clean" onclick="go('contact')" style="cursor:pointer;">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-user-friends text-sage"></i></div>
                <h3 class="font-serif text-forest" style="margin-bottom:0.8rem;">Couples & Family</h3>
                <p style="margin-bottom:1.5rem;">Relationship counselling to improve communication and navigate challenges.</p>
                <span class="tag" style="margin:0;">Book session →</span>
            </div>
            <div class="card-clean" onclick="go('adhd')" style="cursor:pointer;">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-brain text-sage"></i></div>
                <h3 class="font-serif text-forest" style="margin-bottom:0.8rem;">ADHD Services</h3>
                <p style="margin-bottom:1.5rem;">Assessment, coaching, and support for children and adults with ADHD.</p>
                <span class="tag" style="margin:0;">Learn more →</span>
            </div>
            <div class="card-clean" onclick="go('music')" style="cursor:pointer;">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-music text-sage"></i></div>
                <h3 class="font-serif text-forest" style="margin-bottom:0.8rem;">Music Therapy</h3>
                <p style="margin-bottom:1.5rem;">Evidence-based music therapy for mental health, emotional regulation, and wellbeing.</p>
                <span class="tag" style="margin:0;">Learn more →</span>
            </div>
            <div class="card-clean" onclick="go('businesses')" style="cursor:pointer;">
                <div style="font-size:2.5rem;margin-bottom:1rem;"><i class="fas fa-building text-sage"></i></div>
                <h3 class="font-serif text-forest" style="margin-bottom:0.8rem;">Employee Assistance</h3>
                <p style="margin-bottom:1.5rem;">EAP programs and workplace wellness workshops to support your team.</p>
                <span class="tag" style="margin:0;">Learn more →</span>
            </div>
        </div>
        <div class="card-soft">
            <h3 class="font-serif text-forest" style="font-size:1.5rem;margin-bottom:1.5rem;text-align:center;">Issues We Help With</h3>
            <div class="grid-4" style="gap:1rem;">
                ${["Anxiety & Stress","Depression","Grief & Loss","Trauma & PTSD","Relationship Issues","Family Conflict","Life Transitions","Anger Management","Self-Esteem","Addiction","Eating Disorders","Career Concerns","Parenting Challenges","Workplace Stress","Isolation"].map(i=>`<div style="background:var(--clr-white);border-radius:10px;padding:12px 16px;font-size:0.9rem;font-weight:500;display:flex;align-items:center;gap:8px;box-shadow:var(--shadow-sm);"><span style="color:var(--clr-sage);font-weight:bold;">✓</span>${i}</div>`).join('')}
            </div>
        </div>
        <div class="text-center" style="margin-top:4rem;">
            <button class="btn btn-primary" onclick="go('contact')">Book a Consultation →</button>
            <span style="margin:0 1.5rem;color:var(--clr-text-light);">or</span>
            <button class="btn btn-secondary" onclick="go('fees')">View Our Fees</button>
        </div>
    </div>
</section>
`;

P['children']=`
<div class="page-hero">
    <div class="container">
        <h1>Children & Youth Counselling</h1>
        <p>Specialized mental health support for children ages 4–18 and their families.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2" style="margin-bottom:5rem;">
        <div class="flex-col">
            <span class="tag">Our Approach</span>
            <h2>Supporting Young People</h2>
            <p>We offer a warm, welcoming environment where children and youth can feel safe to share their experiences and begin to heal. Our therapists are specially trained to work with young people using evidence-based, developmentally appropriate approaches.</p>
            <p style="margin-top:1rem;">Services are available for children ages 4–18 and include individual therapy, group programs, and family counselling. We also offer parenting support to help families navigate challenges together.</p>
            <div class="mt-sm" style="margin-top:2rem;"><button class="btn btn-primary" onclick="go('contact')">Refer a Child or Youth</button></div>
        </div>
        <div>
            <img src="images/1773431481677_image.png" alt="Children and Youth" class="img-fluid img-tall" onerror="this.style.display='none'">
        </div>
    </div>
    <div class="container">
        <div class="text-center" style="margin-bottom:3rem;">
            <span class="tag">What We Help With</span>
            <h2>Support for Young People</h2>
        </div>
        <div class="grid-4" style="margin-bottom:4rem;">
            ${["Anxiety & Worry","Depression & Mood","Grief & Loss","Trauma","Behavioral Challenges","ADHD & Focus","Social Skills","Family Changes","School Challenges","Self-Esteem","Friendship Issues","Identity"].map(i=>`<div class="card-clean text-center" style="padding:1.5rem;"><div style="color:var(--clr-sage);font-weight:bold;font-size:1.5rem;margin-bottom:0.5rem;">✓</div><div style="font-weight:600;font-size:0.95rem;">${i}</div></div>`).join('')}
        </div>
        <div class="card-soft text-center" style="max-width:800px;margin:0 auto;padding:4rem 2rem;">
            <h3 class="font-serif text-forest" style="font-size:1.8rem;margin-bottom:1rem;">Group Programs for Children & Youth</h3>
            <p style="font-size:1.05rem;margin-bottom:2rem;max-width:600px;margin-left:auto;margin-right:auto;">We offer a variety of therapeutic groups and workshops throughout the year, including Emotion Explorers, Empowering the Girl in Me, Glad to Be Me, No Need to Fret, and more.</p>
            <button class="btn btn-primary" onclick="go('events')">View Upcoming Groups →</button>
        </div>
    </div>
</section>
`;

P['adhd']=`
<div class="page-hero">
    <div class="container">
        <h1>ADHD Services</h1>
        <p>Assessment, coaching and support for children and adults with ADHD and related challenges.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2" style="align-items:stretch;margin-bottom:4rem;">
        <div class="flex-col">
            <span class="tag">Our Specialists</span>
            <h2>Expert ADHD Support</h2>
            <p style="margin-bottom:1rem;">Our ADHD specialists offer comprehensive support for children, youth, and adults navigating ADHD and neurodiversity. We take a strengths-based approach, helping clients understand and work with their unique brain.</p>
            <p style="margin-bottom:2rem;">Services include assessment, individual coaching, group workshops, and support for parents of children with ADHD.</p>
            <div class="grid-2" style="gap:2rem;">
                <div class="text-center">
                    <img src="images/1773430305427_image.png" alt="Kate Suffling" class="img-fluid" style="height:200px;margin-bottom:1rem;" onerror="this.style.display='none'">
                    <h3 style="font-size:1.1rem;margin:0;">Kate Suffling</h3>
                    <p class="tag" style="margin:0;">OT / ADHD Specialist</p>
                </div>
                <div class="text-center">
                    <img src="images/1773430314442_image.png" alt="Jessie Quinn" class="img-fluid" style="height:200px;margin-bottom:1rem;" onerror="this.style.display='none'">
                    <h3 style="font-size:1.1rem;margin:0;">Jessie Quinn</h3>
                    <p class="tag" style="margin:0;">ADHD / Neurodiversity</p>
                </div>
            </div>
        </div>
        <div class="flex-col h-100">
            <div class="card-soft flex-col h-100" style="padding:3rem;">
                <h3 class="font-serif text-forest" style="font-size:1.5rem;margin-bottom:1.5rem;">Services Include</h3>
                <ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:1rem;margin-bottom:2.5rem;flex-grow:1;">
                    ${["ADHD Assessment","Executive Function Coaching","Individual Therapy","Parent Support & Coaching","Parenting Children with ADHD Group","Psychoeducation","School Consultation","Workplace Support"].map(i=>`<li style="position:relative;padding-left:1.5rem;font-weight:500;"><span style="position:absolute;left:0;color:var(--clr-sage);font-weight:bold;">✓</span>${i}</li>`).join('')}
                </ul>
                <button class="btn btn-primary w-100" onclick="go('contact')" style="width:100%;">Book a Consultation</button>
            </div>
        </div>
    </div>
    <div class="container">
        <div class="card-sage text-center" style="max-width:800px;margin:0 auto;padding:4rem 2rem;">
            <h3 class="font-serif text-white" style="font-size:1.8rem;margin-bottom:1rem;">Parenting Children with ADHD Workshop</h3>
            <p style="font-size:1.05rem;opacity:0.9;margin-bottom:2rem;">Apr 14 – May 12, 2026 · $150 · Register now</p>
            <a class="btn btn-white" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="color:var(--clr-forest);">Register →</a>
        </div>
    </div>
</section>
`;
P['music']=`
<div class="page-hero">
    <div class="container">
        <h1>Music Therapy</h1>
        <p>Evidence-based music therapy for mental health, emotional wellbeing, and healing.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2" style="align-items:center;margin-bottom:4rem;">
        <div class="flex-col">
            <span class="tag">Our Therapist</span>
            <h2>Melissa Jessop, MTA</h2>
            <p style="margin-bottom:1rem;">Melissa is a certified Music Therapist Accredited (MTA) with extensive experience using music as a therapeutic tool. She provides music therapy services for individuals of all ages, including children, adults, and seniors.</p>
            <p style="margin-bottom:2rem;">Music therapy uses the power of music — playing, singing, listening, and creating — to help clients achieve therapeutic goals. It is effective for anxiety, depression, trauma, emotional regulation, and more.</p>
            <div><button class="btn btn-primary" onclick="go('contact')">Book Music Therapy</button></div>
        </div>
        <div>
            <img src="images/1773430153426_image.png" alt="Melissa Jessop, Music Therapist" class="img-fluid img-tall" onerror="this.style.display='none'">
        </div>
    </div>
    <div class="container">
        <div class="card-soft" style="margin-bottom:4rem;padding:3rem 2rem;">
            <h3 class="font-serif text-forest" style="font-size:1.5rem;margin-bottom:2rem;text-align:center;">What Music Therapy Can Help With</h3>
            <div class="grid-4" style="gap:1rem;">
                ${["Anxiety & Stress","Depression","Grief & Loss","Emotional Regulation","Trauma","Social Skills","Self-Expression","Autism Spectrum","Seniors & Aging","Palliative Care","Chronic Pain","Cognitive Support"].map(i=>`<div style="background:var(--clr-white);border-radius:10px;padding:12px 16px;font-size:0.9rem;font-weight:500;display:flex;align-items:center;gap:8px;box-shadow:var(--shadow-sm);"><span style="color:var(--clr-sage);font-weight:bold;font-size:1.2rem;">♪</span>${i}</div>`).join('')}
            </div>
        </div>
        <div class="card-sage text-center" style="max-width:800px;margin:0 auto;padding:4rem 2rem;">
            <h3 class="font-serif text-white" style="font-size:1.8rem;margin-bottom:1rem;">Tunes & Togetherness</h3>
            <p style="font-size:1.05rem;opacity:0.9;margin-bottom:2rem;">Music therapy group for adults 60+ · Jun 2–30, 2026 · $150</p>
            <a class="btn btn-white" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="color:var(--clr-forest);">Register →</a>
        </div>
    </div>
</section>
`;

P['businesses']=`
<div class="page-hero">
    <div class="container">
        <h1>Services for Businesses</h1>
        <p>Supporting employee mental health and organizational wellbeing.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2" style="align-items:stretch;">
        <div class="flex-col">
            <span class="tag">Employee Assistance</span>
            <h2>Invest in Your Team</h2>
            <p style="margin-bottom:1rem;">Woolwich Counselling Centre offers Employee Assistance Programs (EAP) and workplace wellness services to help businesses support the mental health of their employees. A mentally healthy workforce is a productive, engaged workforce.</p>
            <p style="margin-bottom:2rem;">We work with businesses of all sizes in the Waterloo Region to provide confidential, professional support that makes a real difference.</p>
            <div style="display:flex;gap:1rem;flex-wrap:wrap;">
                <button class="btn btn-primary" onclick="go('contact')">Contact Us</button>
                <a class="btn btn-secondary" href="mailto:info@woolwichcounselling.org">info@woolwichcounselling.org</a>
            </div>
        </div>
        <div class="flex-col h-100">
            <div class="card-soft flex-col h-100" style="padding:3rem;">
                <h3 class="font-serif text-forest" style="font-size:1.5rem;margin-bottom:1.5rem;">Services Include</h3>
                <ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:1rem;margin-bottom:0;">
                    ${["Employee Assistance Programs (EAP)","Short-Term Counselling","Critical Incident Debriefing","Mental Health Workshops","Management Consultation","Lunch & Learn Sessions","Stress Management Programs","Workplace Conflict Resolution"].map(i=>`<li style="position:relative;padding-left:1.5rem;font-weight:500;"><span style="position:absolute;left:0;color:var(--clr-sage);font-weight:bold;">✓</span>${i}</li>`).join('')}
                </ul>
            </div>
        </div>
    </div>
</section>
`;

P['fees']=`
<div class="page-hero">
    <div class="container">
        <h1>Fees & Funding</h1>
        <p>We believe quality mental health care should be accessible to everyone. Our sliding scale ensures no one is turned away.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container">
        <div class="grid-2" style="margin-bottom:4rem;gap:2rem;">
            <div class="card-soft" style="padding:3rem;">
                <h3 class="font-serif text-forest" style="font-size:1.8rem;margin-bottom:1rem;">Sliding Scale Fees</h3>
                <p style="margin-bottom:1.5rem;">Our fees are based on a sliding scale according to your household income and family size. No one is turned away due to inability to pay.</p>
                <ul style="list-style-type:disc;padding-left:1.5rem;margin-bottom:2rem;line-height:1.7;">
                    <li>Individual sessions from $20–$140</li>
                    <li>Couple/family sessions from $30–$175</li>
                    <li>Children/youth sessions from $20–$140</li>
                    <li>Group programs — varies by program</li>
                </ul>
                <div class="tag" style="display:inline-block;margin:0;">Subsidized rates available</div>
            </div>
            <div class="card-soft" style="padding:3rem;">
                <h3 class="font-serif text-forest" style="font-size:1.8rem;margin-bottom:1rem;">Free & Subsidized Services</h3>
                <p style="margin-bottom:1.5rem;">The following services are offered at no cost or subsidized rates:</p>
                <ul style="list-style-type:disc;padding-left:1.5rem;margin-bottom:0;line-height:1.7;">
                    <li>Workshops open to the community</li>
                    <li>Crisis support referrals</li>
                    <li>Caregiver Support Group (free)</li>
                    <li>Building Better Boundaries (free)</li>
                    <li>Let's Talk Mental Health ($10)</li>
                    <li>Glad to Be Me ($10)</li>
                    <li>Self-Compassion 101 ($10)</li>
                </ul>
            </div>
        </div>
        
        <div class="text-center" style="margin-bottom:3rem;">
            <span class="tag">Funding Sources</span>
            <h2>How We're Funded</h2>
        </div>
        <div class="grid-3" style="margin-bottom:4rem;">
            <div class="card-clean text-center" style="padding:2rem;">
                <div style="font-size:3rem;margin-bottom:1rem;">🏛️</div>
                <h4 class="font-serif text-forest" style="font-size:1.2rem;margin-bottom:0.5rem;">Government Funding</h4>
                <p style="font-size:0.95rem;">Ontario Ministry of Children, Community and Social Services.</p>
            </div>
            <div class="card-clean text-center" style="padding:2rem;">
                <div style="font-size:3rem;margin-bottom:1rem;"><i class="fas fa-heart text-sage"></i></div>
                <h4 class="font-serif text-forest" style="font-size:1.2rem;margin-bottom:0.5rem;">Donations</h4>
                <p style="font-size:0.95rem;">Generous community donors help subsidize care for those in need.</p>
            </div>
            <div class="card-clean text-center" style="padding:2rem;">
                <div style="font-size:3rem;margin-bottom:1rem;"><i class="fas fa-hands-helping text-sage"></i></div>
                <h4 class="font-serif text-forest" style="font-size:1.2rem;margin-bottom:0.5rem;">Community Partners</h4>
                <p style="font-size:0.95rem;">Local businesses and organizations support our mission.</p>
            </div>
        </div>
        
        <div class="card-soft text-center" style="max-width:800px;margin:0 auto;padding:4rem 2rem;">
            <h3 class="font-serif text-forest" style="font-size:1.5rem;margin-bottom:1rem;">Not Sure What to Expect?</h3>
            <p style="font-size:1.05rem;margin-bottom:2rem;max-width:600px;margin-left:auto;margin-right:auto;">Contact us to discuss your situation confidentially. Our intake staff will work with you to find an affordable option.</p>
            <button class="btn btn-primary" onclick="go('contact')">Contact Us</button>
        </div>
    </div>
</section>
`;

P['donate']=`
<div class="page-hero">
    <div class="container">
        <h1>Donate</h1>
        <p>Your donation helps make mental health care accessible for everyone in our community.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2" style="align-items:start;">
        <div class="flex-col">
            <span class="tag">Your Impact</span>
            <h2>Every Dollar Counts</h2>
            <p style="margin-bottom:1.5rem;">41% of our counselling sessions are subsidized in part or fully by general donations. Your generosity directly enables community members to access mental health care they could not otherwise afford.</p>
            <img src="images/1773433888094_image.png" alt="Donation impact infographic" class="img-fluid" style="border-radius:1rem;margin-bottom:2rem;" onerror="this.style.display='none'">
            <div class="card-soft" style="padding:2rem;">
                <h4 class="font-serif text-forest" style="font-size:1.2rem;margin-bottom:1rem;">Ways to Give</h4>
                <div style="display:flex;flex-direction:column;gap:1rem;">
                    <div><strong>Online:</strong> <a href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="color:var(--clr-sage);font-weight:600;">Donate Securely →</a></div>
                    <div><strong>E-Transfer:</strong> <a href="mailto:finance@woolwichcounselling.org" style="color:var(--clr-sage);">finance@woolwichcounselling.org</a> (include your name & email for tax receipt)</div>
                    <div><strong>Cheque:</strong> Woolwich Counselling Centre, 65 Memorial Ave, Elmira ON N3B 2R9</div>
                    <div><strong>Phone:</strong> <a href="tel:5196698651" style="color:var(--clr-sage);">519-669-8651</a></div>
                </div>
            </div>
            <p style="font-size:0.85rem;color:var(--clr-text-light);margin-top:1rem;">Registered Charity No. 11930 2099 RR0001. Tax receipts issued for all donations.</p>
        </div>
        <div class="flex-col">
            <div class="card-sage text-center" style="padding:4rem 3rem;margin-bottom:2rem;">
                <div style="font-size:3rem;margin-bottom:1rem;"><i class="fas fa-heart text-sage"></i></div>
                <h3 class="font-serif text-white" style="font-size:1.8rem;margin-bottom:1rem;">Donate Now</h3>
                <p style="font-size:1.05rem;opacity:0.9;margin-bottom:2rem;">Secure online donation through our trusted partner.</p>
                <a class="btn btn-white w-100" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="color:var(--clr-forest);">Make a Donation →</a>
            </div>
            <div class="card-soft" style="padding:2rem;">
                <h4 class="font-serif text-forest" style="font-size:1.2rem;margin-bottom:1.5rem;">2024 Impact</h4>
                <div class="grid-2" style="gap:1rem;">
                    <div class="text-center"><div style="font-family:'Lora',serif;font-size:1.8rem;color:var(--clr-sage);font-weight:600;">3,840</div><div style="font-size:0.85rem;color:var(--clr-text-light);">Subsidized Sessions</div></div>
                    <div class="text-center"><div style="font-family:'Lora',serif;font-size:1.8rem;color:var(--clr-sage);font-weight:600;">41%</div><div style="font-size:0.85rem;color:var(--clr-text-light);">Subsidized in Full</div></div>
                    <div class="text-center"><div style="font-family:'Lora',serif;font-size:1.8rem;color:var(--clr-sage);font-weight:600;">117</div><div style="font-size:0.85rem;color:var(--clr-text-light);">Workshops</div></div>
                    <div class="text-center"><div style="font-family:'Lora',serif;font-size:1.8rem;color:var(--clr-sage);font-weight:600;">10%</div><div style="font-size:0.85rem;color:var(--clr-text-light);">Year-Over-Year Growth</div></div>
                </div>
            </div>
        </div>
    </div>
</section>
`;

P['gala']=`
<div class="page-hero">
    <div class="container">
        <h1>50th Anniversary Gala</h1>
        <p>Celebrating 50 years of building healthy lives in the Woolwich community.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container">
        <img src="images/hero-banner.png" alt="50th Anniversary Gala" class="img-fluid" style="border-radius:1rem;margin-bottom:4rem;max-height:450px;width:100%;object-fit:cover;" onerror="this.style.display='none'">
        <div class="grid-2" style="gap:4rem;">
            <div class="flex-col">
                <span class="tag">Event Details</span>
                <h2>An Evening to Remember</h2>
                <div style="display:flex;flex-direction:column;gap:1.5rem;margin-bottom:2rem;">
                    <div style="display:flex;align-items:center;gap:1rem;">
                        <div style="font-size:2rem;width:40px;text-align:center;"><i class="far fa-calendar-alt text-sage"></i></div>
                        <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Date</h4><p style="margin:0;">Friday, March 27, 2026</p></div>
                    </div>
                    <div style="display:flex;align-items:center;gap:1rem;">
                        <div style="font-size:2rem;width:40px;text-align:center;"><i class="far fa-clock text-sage"></i></div>
                        <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Time</h4><p style="margin:0;">5:30 PM – 10:00 PM</p></div>
                    </div>
                    <div style="display:flex;align-items:center;gap:1rem;">
                        <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-map-marker-alt text-sage"></i></div>
                        <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Location</h4><p style="margin:0;">Lion's Hall, 40 South St W, Elmira, ON</p></div>
                    </div>
                </div>
                <div class="card-soft" style="padding:2rem;">
                    <strong style="display:block;margin-bottom:0.5rem;font-size:1.1rem;">Featuring</strong>
                    <ul style="list-style:none;padding:0;display:flex;flex-direction:column;gap:0.5rem;margin:0;">
                        <li>🎸 Musical keynote by Séan McCann (Great Big Sea)</li>
                        <li>🍽️ Social Hour & Dinner</li>
                        <li>🏷️ Silent Auction</li>
                    </ul>
                </div>
            </div>
            <div>
                <div class="card-sage text-center" style="padding:4rem 3rem;">
                    <div style="font-size:3rem;margin-bottom:1rem;">🎟️</div>
                    <h3 class="font-serif text-white" style="font-size:1.8rem;margin-bottom:1rem;">Tickets — Sold Out</h3>
                    <p style="font-size:1.05rem;opacity:0.9;margin-bottom:2rem;">We are thrilled that this event has sold out! Thank you for your incredible support of our 50th anniversary celebration.</p>
                    <div style="background:rgba(255,255,255,0.15);border-radius:0.5rem;padding:1rem;font-size:0.9rem;">
                        For event inquiries, contact:<br>
                        <a href="mailto:info@woolwichcounselling.org" style="color:var(--clr-white);font-weight:600;text-decoration:underline;">info@woolwichcounselling.org</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
`;

P['events']=`
<div class="page-hero">
    <div class="container">
        <h1>Workshops & Groups</h1>
        <p>Join one of our community workshops or therapeutic groups. Registration required for most programs.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-3" style="gap:2rem;">
        
        <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;">
            <img src="images/1773432766109_image.png" alt="Emotion Explorers" style="width:100%;height:200px;object-fit:cover;" onerror="this.style.background='var(--clr-sky)'">
            <div style="padding:1.5rem;display:flex;flex-direction:column;flex-grow:1;">
                <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Children · Ages 5–8</span>
                <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;">Emotion Explorers</h3>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:0.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Mar 25 – Apr 22, 2026</div>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:1.5rem;display:flex;align-items:center;gap:0.5rem;">🕓 Wednesdays 4:30–5:30pm</div>
                <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-weight:bold;color:var(--clr-forest);">$150</span>
                    <a class="btn btn-primary" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="padding:0.4rem 1rem;">Register</a>
                </div>
            </div>
        </div>
        
        <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;">
            <img src="images/1773432795358_image.png" alt="Empowering the Girl in Me" style="width:100%;height:200px;object-fit:cover;" onerror="this.style.background='var(--clr-sky)'">
            <div style="padding:1.5rem;display:flex;flex-direction:column;flex-grow:1;">
                <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Youth · Ages 10–12</span>
                <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;">Empowering the Girl in Me</h3>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:0.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Mar 25 – Apr 22, 2026</div>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:1.5rem;display:flex;align-items:center;gap:0.5rem;">🕓 Wednesdays 6:30–7:30pm</div>
                <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-weight:bold;color:var(--clr-forest);">$150</span>
                    <a class="btn btn-primary" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="padding:0.4rem 1rem;">Register</a>
                </div>
            </div>
        </div>
        
        <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;opacity:0.8;">
            <img src="images/1773432802305_image.png" alt="50th Anniversary Gala" style="width:100%;height:200px;object-fit:cover;filter:grayscale(30%);" onerror="this.style.background='var(--clr-sky)'">
            <div style="padding:1.5rem;display:flex;flex-direction:column;flex-grow:1;">
                <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Gala · All Welcome</span>
                <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;">50th Anniversary Gala</h3>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:0.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Friday, March 27, 2026</div>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:1.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-clock text-sage"></i> Lion's Hall, Elmira</div>
                <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-weight:bold;color:var(--clr-forest);">Featuring Séan McCann</span>
                    <span class="btn btn-secondary" style="padding:0.4rem 1rem;cursor:not-allowed;">Sold Out</span>
                </div>
            </div>
        </div>

        <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;">
            <img src="images/1773432839107_image.png" alt="Self-Compassion 101" style="width:100%;height:200px;object-fit:cover;" onerror="this.style.background='var(--clr-sky)'">
            <div style="padding:1.5rem;display:flex;flex-direction:column;flex-grow:1;">
                <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Adults · Workshop</span>
                <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;">Self-Compassion 101</h3>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:1.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Thursday, April 9, 2026</div>
                <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-weight:bold;color:var(--clr-forest);">$10</span>
                    <a class="btn btn-primary" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="padding:0.4rem 1rem;">Register</a>
                </div>
            </div>
        </div>

        <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;">
            <img src="images/1773432850140_image.png" alt="Caregiver Support Group" style="width:100%;height:200px;object-fit:cover;" onerror="this.style.background='var(--clr-sky)'">
            <div style="padding:1.5rem;display:flex;flex-direction:column;flex-grow:1;">
                <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Adults · Free</span>
                <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;">Caregiver Support Group</h3>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:0.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Thursdays, Apr 2 – Aug 6</div>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:1.5rem;display:flex;align-items:center;gap:0.5rem;">Contact Janessa Bauman</div>
                <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-weight:bold;color:var(--clr-forest);">Free</span>
                    <a class="btn btn-secondary" href="mailto:info@woolwichcounselling.org" style="padding:0.4rem 1rem;">Inquire</a>
                </div>
            </div>
        </div>

        <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;">
            <img src="images/1773433623982_image.png" alt="Intergenerational Jamboree" style="width:100%;height:200px;object-fit:cover;" onerror="this.style.background='var(--clr-sky)'">
            <div style="padding:1.5rem;display:flex;flex-direction:column;flex-grow:1;">
                <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Families · Ages 3+</span>
                <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;">Intergenerational Jamboree</h3>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:1.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Apr 10 – May 8, 2026</div>
                <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-weight:bold;color:var(--clr-forest);">$150/pair</span>
                    <a class="btn btn-primary" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="padding:0.4rem 1rem;">Register</a>
                </div>
            </div>
        </div>

        <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;">
            <img src="images/1773432980772_image.png" alt="Parenting Children with ADHD" style="width:100%;height:200px;object-fit:cover;" onerror="this.style.background='var(--clr-sky)'">
            <div style="padding:1.5rem;display:flex;flex-direction:column;flex-grow:1;">
                <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Parents · Workshop</span>
                <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;">Parenting Children with ADHD</h3>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:1.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Apr 14 – May 12, 2026</div>
                <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-weight:bold;color:var(--clr-forest);">$150</span>
                    <a class="btn btn-primary" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="padding:0.4rem 1rem;">Register</a>
                </div>
            </div>
        </div>

        <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;">
            <img src="images/1773432999590_image.png" alt="Calm and Content" style="width:100%;height:200px;object-fit:cover;" onerror="this.style.background='var(--clr-sky)'">
            <div style="padding:1.5rem;display:flex;flex-direction:column;flex-grow:1;">
                <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Adults · Group</span>
                <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;">Calm & Content</h3>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:1.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Apr 20 – May 11, 2026</div>
                <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-weight:bold;color:var(--clr-forest);">$150</span>
                    <a class="btn btn-primary" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="padding:0.4rem 1rem;">Register</a>
                </div>
            </div>
        </div>

        <div class="card-clean" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%;">
            <img src="images/1773433021419_image.png" alt="No Need to Fret" style="width:100%;height:200px;object-fit:cover;" onerror="this.style.background='var(--clr-sky)'">
            <div style="padding:1.5rem;display:flex;flex-direction:column;flex-grow:1;">
                <span class="tag" style="margin-bottom:0.8rem;align-self:flex-start;">Children · Ages 7–10</span>
                <h3 class="font-serif text-forest" style="margin-bottom:1rem;line-height:1.2;">No Need to Fret</h3>
                <div style="font-size:0.9rem;color:var(--clr-text-body);margin-bottom:1.5rem;display:flex;align-items:center;gap:0.5rem;"><i class="far fa-calendar-alt text-sage"></i> Apr 29 – May 27, 2026</div>
                <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-weight:bold;color:var(--clr-forest);">$150</span>
                    <a class="btn btn-primary" href="https://app.simplyk.io/en/donation-form/d536cdf3-c0a0-4ce9-a784-9fd78eeb7c00" target="_blank" style="padding:0.4rem 1rem;">Register</a>
                </div>
            </div>
        </div>

    </div>
</section>
`;
P['resources']=`
<div class="page-hero">
    <div class="container">
        <h1>Mental Health Resources</h1>
        <p>Helpful resources and links for mental health support.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2" style="align-items:start;gap:4rem;">
        <div class="flex-col">
            <span class="tag">Crisis Support</span>
            <h2>If You Need Help Now</h2>
            <div class="card-sage" style="padding:3rem 2rem;margin-bottom:2rem;text-align:center;">
                <h3 class="font-serif text-white" style="font-size:1.5rem;margin-bottom:1rem;">24/7 Crisis Line</h3>
                <p style="font-size:1.05rem;opacity:0.9;margin-bottom:1rem;">Waterloo Region Crisis Line — available 24 hours a day, 7 days a week.</p>
                <a href="tel:18444373247" style="color:var(--clr-white);font-size:1.8rem;font-weight:bold;text-decoration:none;">1-844-437-3247</a>
            </div>
            <div style="display:flex;flex-direction:column;gap:1.5rem;">
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-phone text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Kids Help Phone</h4><p style="margin:0;">1-800-668-6868 · Text HELLO to 686868</p></div>
                </div>
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-phone text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Distress Centre Waterloo</h4><p style="margin:0;">519-745-1166</p></div>
                </div>
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-phone text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Hope 24/7</h4><p style="margin:0;">1-844-437-3247</p></div>
                </div>
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-life-ring text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Emergency</h4><p style="margin:0;">Call 911</p></div>
                </div>
            </div>
        </div>
        <div class="flex-col">
            <span class="tag">Online Resources</span>
            <h2>Helpful Links</h2>
            <div style="display:flex;flex-direction:column;gap:1.5rem;">
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-globe text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Here 24/7</h4><p style="margin:0;"><a href="https://here247.ca" target="_blank" style="color:var(--clr-sage);font-weight:600;">here247.ca</a> — Mental health and addictions services</p></div>
                </div>
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-globe text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">CMHA Waterloo Wellington</h4><p style="margin:0;"><a href="https://cmhaww.ca" target="_blank" style="color:var(--clr-sage);font-weight:600;">cmhaww.ca</a></p></div>
                </div>
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-globe text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Family Compass WR</h4><p style="margin:0;"><a href="https://www.familycompasswr.ca" target="_blank" style="color:var(--clr-sage);font-weight:600;">familycompasswr.ca</a></p></div>
                </div>
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-globe text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Counselling Waterloo Region</h4><p style="margin:0;"><a href="https://counsellingwr.ca" target="_blank" style="color:var(--clr-sage);font-weight:600;">counsellingwr.ca</a></p></div>
                </div>
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-globe text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Family Service Ontario</h4><p style="margin:0;"><a href="https://familyserviceontario.org" target="_blank" style="color:var(--clr-sage);font-weight:600;">familyserviceontario.org</a></p></div>
                </div>
            </div>
        </div>
    </div>
</section>
`;

P['contact']=`
<div class="page-hero">
    <div class="container">
        <h1>Contact Us</h1>
        <p>We're here to help. Reach out to book an appointment or ask any questions.</p>
    </div>
</div>
<section class="section-padding">
    <div class="container grid-2" style="align-items:start;gap:4rem;">
        <div class="flex-col">
            <span class="tag">Our Locations</span>
            <h2 style="margin-bottom:2rem;">Find Us</h2>
            <div style="display:flex;flex-direction:column;gap:1.5rem;margin-bottom:3rem;">
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-home text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Elmira (Main Office)</h4><p style="margin:0;">65 Memorial Ave, Elmira, ON N3B 2R9</p></div>
                </div>
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-map-marker-alt text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">Breslau</h4><p style="margin:0;">10 Dolman St, Breslau, ON N0B 1M0<br><span style="font-size:0.85rem;color:var(--clr-text-light);">Inside Achieve Balance</span></p></div>
                </div>
                <div style="display:flex;align-items:center;gap:1rem;">
                    <div style="font-size:2rem;width:40px;text-align:center;"><i class="fas fa-map-marker-alt text-sage"></i></div>
                    <div><h4 class="font-serif text-forest" style="margin:0;font-size:1.1rem;">St. Jacobs</h4><p style="margin:0;">1440 King St N, Unit 5, St. Jacobs, ON N0B 2N0<br><span style="font-size:0.85rem;color:var(--clr-text-light);">Inside Hallow Wellness</span></p></div>
                </div>
            </div>
            
            <h2 style="margin-bottom:1.5rem;">Contact Information</h2>
            <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:3rem;font-size:1.05rem;">
                <div><i class="fas fa-phone text-sage"></i> <a href="tel:5196698651" style="color:var(--clr-sage);font-weight:600;">519-669-8651</a></div>
                <div><i class="fas fa-fax text-sage"></i> 519-669-0980 (Fax)</div>
                <div><i class="fas fa-envelope text-sage"></i> <a href="mailto:info@woolwichcounselling.org" style="color:var(--clr-sage);">info@woolwichcounselling.org</a></div>
                <div><i class="fas fa-comment-dots text-sage"></i> <a href="mailto:feedback@woolwichcounselling.org" style="color:var(--clr-sage);">feedback@woolwichcounselling.org</a></div>
            </div>
            
            <h2 style="margin-bottom:1.5rem;">Hours</h2>
            <table style="width:100%;border-collapse:collapse;margin-bottom:3rem;">
                <tr style="border-bottom:1px solid #ddd;"><td style="padding:0.8rem 0;font-weight:500;">Monday – Thursday</td><td style="padding:0.8rem 0;text-align:right;">9:00 am – 8:00 pm</td></tr>
                <tr style="border-bottom:1px solid #ddd;"><td style="padding:0.8rem 0;font-weight:500;">Friday</td><td style="padding:0.8rem 0;text-align:right;">9:30 am – 3:30 pm</td></tr>
                <tr><td style="padding:0.8rem 0;font-weight:500;">Saturday – Sunday</td><td style="padding:0.8rem 0;text-align:right;">Closed</td></tr>
            </table>
            
            <div class="grid-1" style="gap:1.5rem;">
                <div class="card-soft" style="padding:1.5rem;">
                    <h4 class="font-serif text-forest" style="margin-bottom:0.5rem;">Elmira (Main)</h4>
                    <p style="margin-bottom:1rem;font-size:0.9rem;">65 Memorial Ave, Elmira, ON</p>
                    <div style="border-radius:0.5rem;overflow:hidden;height:200px;"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2894.5!2d-80.5614!3d43.5998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882c6df8d5e7a0c3%3A0x1!2s65+Memorial+Ave%2C+Elmira%2C+ON!5e0!3m2!1sen!2sca!4v1" width="100%" height="100%" style="border:0;" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe></div>
                </div>
                <div class="card-soft" style="padding:1.5rem;">
                    <h4 class="font-serif text-forest" style="margin-bottom:0.5rem;">Breslau</h4>
                    <p style="margin-bottom:1rem;font-size:0.9rem;">10 Dolman St, Breslau, ON</p>
                    <div style="border-radius:0.5rem;overflow:hidden;height:200px;"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2896.0!2d-80.3998!3d43.4558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882c7b6a1e3!2s10+Dolman+St%2C+Breslau%2C+ON!5e0!3m2!1sen!2sca!4v1" width="100%" height="100%" style="border:0;" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe></div>
                </div>
                <div class="card-soft" style="padding:1.5rem;">
                    <h4 class="font-serif text-forest" style="margin-bottom:0.5rem;">St. Jacobs</h4>
                    <p style="margin-bottom:1rem;font-size:0.9rem;">1440 King St N, St. Jacobs, ON</p>
                    <div style="border-radius:0.5rem;overflow:hidden;height:200px;"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2893.0!2d-80.5562!3d43.5234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882c6e!2s1440+King+St+N%2C+St+Jacobs%2C+ON!5e0!3m2!1sen!2sca!4v1" width="100%" height="100%" style="border:0;" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe></div>
                </div>
            </div>
        </div>
        
        <div class="flex-col">
            <div class="card-soft" style="padding:3rem;">
                <h3 class="font-serif text-forest" style="font-size:1.8rem;margin-bottom:1rem;">Request an Appointment</h3>
                <p style="margin-bottom:2rem;color:var(--clr-text-light);">Complete this form and we'll be in touch within 1–2 business days.</p>
                <div style="display:flex;flex-direction:column;gap:1.5rem;">
                    <div class="grid-2" style="gap:1rem;">
                        <div>
                            <label style="display:block;margin-bottom:0.5rem;font-weight:500;">First Name *</label>
                            <input type="text" placeholder="First name" style="width:100%;padding:0.8rem;border:1px solid #ccc;border-radius:0.5rem;font-family:inherit;">
                        </div>
                        <div>
                            <label style="display:block;margin-bottom:0.5rem;font-weight:500;">Last Name *</label>
                            <input type="text" placeholder="Last name" style="width:100%;padding:0.8rem;border:1px solid #ccc;border-radius:0.5rem;font-family:inherit;">
                        </div>
                    </div>
                    <div>
                        <label style="display:block;margin-bottom:0.5rem;font-weight:500;">Email *</label>
                        <input type="email" placeholder="your@email.com" style="width:100%;padding:0.8rem;border:1px solid #ccc;border-radius:0.5rem;font-family:inherit;">
                    </div>
                    <div>
                        <label style="display:block;margin-bottom:0.5rem;font-weight:500;">Phone</label>
                        <input type="tel" placeholder="519-555-0100" style="width:100%;padding:0.8rem;border:1px solid #ccc;border-radius:0.5rem;font-family:inherit;">
                    </div>
                    <div>
                        <label style="display:block;margin-bottom:0.5rem;font-weight:500;">Message</label>
                        <textarea placeholder="Tell us how we can help..." style="width:100%;padding:0.8rem;border:1px solid #ccc;border-radius:0.5rem;font-family:inherit;min-height:120px;"></textarea>
                    </div>
                    <div style="display:flex;gap:0.8rem;align-items:flex-start;">
                        <input type="checkbox" id="consent" style="margin-top:0.3rem;">
                        <label for="consent" style="font-size:0.9rem;color:var(--clr-text-body);cursor:pointer;">By checking this box, you give your consent for us to contact you via the provided email address as part of providing services to you.</label>
                    </div>
                    <div>
                        <label style="display:block;margin-bottom:0.5rem;font-weight:500;">Seeking counselling for *</label>
                        <select style="width:100%;padding:0.8rem;border:1px solid #ccc;border-radius:0.5rem;font-family:inherit;background-color:#fff;">
                            <option>Self</option>
                            <option>Couple</option>
                            <option>Family</option>
                            <option>Child(ren) — Ages 4–12</option>
                            <option>Youth — Ages 12–18</option>
                            <option>My Client or Referral</option>
                            <option>Businesses / EAPs / Workshops</option>
                        </select>
                    </div>
                    <div>
                        <label style="display:block;margin-bottom:0.5rem;font-weight:500;">How did you hear about us?</label>
                        <input type="text" placeholder="Referral, Google, social media..." style="width:100%;padding:0.8rem;border:1px solid #ccc;border-radius:0.5rem;font-family:inherit;">
                    </div>
                    <button class="btn btn-primary" style="width:100%;border:none;margin-top:1rem;">Submit Request</button>
                    <p style="font-size:0.85rem;color:var(--clr-text-light);text-align:center;margin-top:1rem;"><i class="fas fa-lock text-sage"></i> All information submitted is kept strictly confidential.</p>
                </div>
            </div>
        </div>
    </div>
</section>
`;

function go(p) {
    const el = document.getElementById('page');
    if (!P[p]) return;
    
    // Close mobile menu if it is open
    const nav = document.querySelector('.nav');
    const mobileToggleIcon = document.querySelector('.mobile-menu-toggle i');
    if (nav && nav.classList.contains('active')) {
        nav.classList.remove('active');
        if (mobileToggleIcon) {
            mobileToggleIcon.classList.remove('fa-times');
            mobileToggleIcon.classList.add('fa-bars');
        }
    }

    // Trigger fade-in effect
    el.classList.remove('page-animate');
    void el.offsetWidth; // trigger reflow
    el.classList.add('page-animate');
    
    // Swap content
    el.innerHTML = P[p];
    
    // Auto-init carousel on home page loads
    if (p === 'home') {
        setTimeout(window.initCarousel, 10);
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize home page
go('home');



